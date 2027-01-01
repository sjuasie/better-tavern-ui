import{$t as e,At as t,Cn as n,Dn as r,It as i,Jt as a,Mt as o,On as s,Qt as c,Xt as l,Yt as u,Zt as d,_n as f,an as p,cn as m,en as h,fn as g,in as _,ln as v,mn as y,nn as ee,on as b,qt as x,rn as S,sn as C,tn as w,y as te}from"../index.js";var T=`st-wi-group-modal`,ne=`st-wi-transfer-modal`,E=`st-wi-apply-order-modal`,re=`st-wi-del-modal`,ie=100,ae=420,oe=8,se=360,ce=150,le=768,ue=48,de=5,et=8,tt=5500,nt=40,rt=80,D=100,it=[{value:0,short:`定义前`,label:`角色定义之前`},{value:1,short:`定义后`,label:`角色定义之后`},{value:5,short:`示例前`,label:`示例消息之前`},{value:6,short:`示例后`,label:`示例消息之后`},{value:2,short:`作者前`,label:`作者注释之前`},{value:3,short:`作者后`,label:`作者注释之后`},{value:4,short:`@D`,label:`@D 指定聊天深度`},{value:7,short:`Outlet`,label:`Outlet 出口`}],at=[{value:0,short:`系统`,label:`System (系统)`},{value:1,short:`用户`,label:`User (用户)`},{value:2,short:`角色`,label:`Assistant (角色)`}],ot=[{value:0,label:`与任意`},{value:1,label:`不含全部`},{value:2,label:`不含任意`},{value:3,label:`与全部`}],st=[{value:`null`,label:`跟随全局`},{value:`true`,label:`是`},{value:`false`,label:`否`}],ct=[{id:`name_asc`,label:`名称 A → Z`},{id:`name_desc`,label:`名称 Z → A`},{id:`active`,label:`已开启优先`},{id:`bound`,label:`绑定角色优先`}],lt=[{id:`priority`,label:`按优先级`},{id:`custom`,label:`自定义（拖拽）`},{id:`title_asc`,label:`标题 A → Z`},{id:`title_desc`,label:`标题 Z → A`},{id:`length_asc`,label:`Token ↗`},{id:`length_desc`,label:`Token ↘`},{id:`depth_asc`,label:`深度 ↗`},{id:`depth_desc`,label:`深度 ↘`},{id:`order_asc`,label:`顺序 ↗`},{id:`order_desc`,label:`顺序 ↘`},{id:`uid_asc`,label:`UID ↗`},{id:`uid_desc`,label:`UID ↘`},{id:`prob_asc`,label:`触发概率 ↗`},{id:`prob_desc`,label:`触发概率 ↘`}],ut=[{id:`all`,label:`全部分类`},{id:`pos_0`,label:`角色定义前`},{id:`pos_1`,label:`角色定义后`},{id:`depth_0`,label:`深度 0 (@D0)`},{id:`pos_4`,label:`@D 全部深度`},{id:`an`,label:`作者注释前/后`},{id:`em`,label:`示例消息前/后`},{id:`pos_7`,label:`Outlet 出口`}],O=null;async function k(){return O||(O=await s(()=>import(`/scripts/world-info.js`),[],import.meta.url)),O}var A={host:null,els:null,layer:`hub`,mobEdPane:`entries`,unbindSwipe:null,books:[],lastVisibleBooks:[],globalActive:new Set,selfGlobalUpdateDepth:0,lastClosedGlobalBooks:[],hubFilter:`all`,hubGroupId:null,hubGroupColorOpen:!1,groupGuideDismissed:!1,bookQuery:``,bookView:t().wiBookView===`list`?`list`:`grid`,hideBound:!!t().wiHideBound,bookSort:t().wiBookSort||`name_asc`,bookSelectMode:!1,selectedBooks:new Set,lastSelectedBook:null,draggingBooks:[],suppressBookClickUntil:0,groupSelectMode:!1,selectedGroupIds:new Set,lastSelectedGroupId:null,groupBatchColorOpen:!1,draggingGroupIds:[],suppressGroupClickUntil:0,groupModalEl:null,groupModalOpen:!1,groupModalMode:`assign-groups`,groupModalBooks:[],groupModalTargetGroupId:null,groupModalPickSet:new Set,groupModalPickHideBound:!1,groupModalQuery:``,groupModalSearchTimer:0,groupModalPickerBooks:[],groupModalRenderedCount:0,groupModalChanges:new Map,transferModalEl:null,transferModalOpen:!1,transferMode:`copy`,transferUids:[],transferQuery:``,transferSearchTimer:0,transferCandidateBooks:[],transferRenderedCount:0,transferTargetBook:``,transferBusy:!1,applyOrderModalEl:null,applyOrderModalOpen:!1,applyOrderStart:100,applyOrderStep:1,applyOrderAsc:!1,delModalEl:null,delModalOpen:!1,delModalBusy:!1,delModalBooks:[],selectedBook:``,bookData:null,loadingBook:!1,savingSelfBook:``,entryQuery:``,entryFilter:`all`,posFilter:`all`,collapsedGroups:new Set,selectedUid:null,contentExpanded:!1,tokenCalcSeq:0,tokenCalcTimer:0,saveStatus:`saved`,saveTimer:0,entrySelectMode:!1,selectedEntryUids:new Set,lastSelectedEntryUid:null,entryBatchPosOpen:!1,entryDragCleanup:null,suppressEntryClickUntil:0,entryMeasureRaf:0,entryMeasuredContentH:0,entryListKeyCleanup:null,popMenu:null,popOutsideHandler:null,editorResizeObserver:null,bookSearchTimer:0,entrySearchTimer:0,unsubSyncStore:null,unsubPrefs:null,escHandler:null,winDragEndHandler:null,onOpenLegacy:null,onClose:null,onOpenBatchImport:null,onBindEmbeddedWorlds:null,onOpenCharDetail:null},j={active:!1,books:[],boundMap:null,bookGroupsMap:null,special:null,view:`grid`,metaLines:2,cols:1,totalRows:0,rowStride:108,layoutKey:``,renderSeq:0,lastRenderedSeq:-1,lastStartIdx:0,lastEndIdx:0,scrollDir:1,lastScrollTop:0,lastScrollAt:0,isFastScrolling:!1,fastScrollIdleTimer:0,strideCache:new Map,tpl:null,resizeObs:null,relayoutRaf:0},M={active:!1,grouped:!1,sortId:`priority`,isCustomSort:!1,flatItems:[],flatRendered:0,groups:[],groupCursor:0,itemCursor:0,tpl:null};function N(...e){console.log(`%c[BetterTavern UI / 世界书]`,`color:#4f8cff`,...e)}function P(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function dt(e){let t=document.createElement(`div`);return t.className=`st-drag-ghost`,t.textContent=e,document.body.appendChild(t),window.setTimeout(()=>t.remove(),0),t}function en(e,{selector:t,ignoreSelector:n=`button, input, a, label, select`,onTrigger:r}){let i=0,a=null,o=0,s=0,c=null,l=0,u=()=>{i&&(window.clearTimeout(i),i=0),a=null,c=null};e.addEventListener(`pointerdown`,e=>{if(e.pointerType===`mouse`&&e.button!==0||n&&e.target.closest(n))return;let d=e.target.closest(t);d&&(u(),a=e.pointerId,o=e.clientX,s=e.clientY,c=d,i=window.setTimeout(()=>{let e=c;if(u(),e&&e.isConnected){l=Date.now();try{navigator.vibrate?.(16)}catch{}r(e)}},ae))}),e.addEventListener(`pointermove`,e=>{i&&e.pointerId===a&&Math.hypot(e.clientX-o,e.clientY-s)>oe&&u()},{passive:!0}),e.addEventListener(`pointerup`,u),e.addEventListener(`pointercancel`,u),e.addEventListener(`dragstart`,u),e.addEventListener(`contextmenu`,e=>{Date.now()-l<700&&e.preventDefault()})}async function tn(e,t=`确定`){let n=f();return typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE?!!await n.callGenericPopup(y(e),n.POPUP_TYPE.CONFIRM,``,{okButton:t,cancelButton:`取消`}):window.confirm(e)}async function nn(e,t=``,n=`确定`){let r=f();if(typeof r?.callGenericPopup==`function`&&r.POPUP_TYPE){let i=await r.callGenericPopup(y(e),r.POPUP_TYPE.INPUT,t,{okButton:n,cancelButton:`取消`});return typeof i==`string`?i.trim():``}return String(window.prompt(e,t)??``).trim()}function rn(e){let t=String(e?.comment??``).trim();if(t)return t;let n=Array.isArray(e?.key)?e.key.filter(Boolean):[];return n.length?n.join(` / `):`条目 #${e?.uid??0}`}function an(e){let t=Number(e?.position??0);if(t===4)return`@D${F(e?.depth,4)}·${function(e){return at.find(t=>t.value===Number(e??0))?.short??`系统`}(e?.role)}`;if(t===7){let t=String(e?.outletName??``).trim();return t?`Outlet·${t.slice(0,12)}`:`Outlet`}return it.find(e=>e.value===t)?.short??`定义前`}function F(e,t){if(e==null||e===``)return t;let n=Number(e);return Number.isFinite(n)?n:t}function on(e){return F(e?.displayIndex,F(e?.uid,0))}function sn(e){let t=-1;for(let n of Object.values(e??{})){if(!n||typeof n!=`object`)continue;let e=on(n);e>t&&(t=e)}return t}function cn(e){return e?.constant?`constant`:e?.vectorized?`vectorized`:`normal`}function ln(e){let t=cn(e);return t===`constant`?{id:`constant`,lampClass:`is-blue`,label:`蓝灯 · 常驻`}:t===`vectorized`?{id:`vectorized`,lampClass:`is-purple`,label:`紫灯 · 向量化`}:{id:`normal`,lampClass:`is-green`,label:`绿灯 · 关键词`}}function I(e,t,n,r){if(!e?.originalData||!Array.isArray(e.originalData.entries))return;let i=(n,r)=>{if(typeof O?.setWIOriginalDataValue==`function`){O.setWIOriginalDataValue(e,t,n,r);return}let i=e.originalData.entries.find(e=>e&&e.uid==t);if(!i)return;let a=String(n).split(`.`),o=i;for(let e=0;e<a.length-1;e++)o[a[e]]&&typeof o[a[e]]==`object`||(o[a[e]]={}),o=o[a[e]];o[a[a.length-1]]=r};if(n===`disable`){i(`enabled`,!r);return}if(n===`position`){i(`position`,Number(r)===0?`before_char`:`after_char`),i(`extensions.position`,Number(r));return}let a={displayIndex:`extensions.display_index`,order:`insertion_order`,comment:`comment`,content:`content`,constant:`constant`,vectorized:`extensions.vectorized`,role:`extensions.role`,depth:`extensions.depth`,probability:`extensions.probability`,key:`keys`,keysecondary:`secondary_keys`,selective:`selective`,selectiveLogic:`selectiveLogic`,group:`extensions.group`,groupOverride:`extensions.group_override`,groupWeight:`extensions.group_weight`,outletName:`extensions.outlet_name`,sticky:`extensions.sticky`,cooldown:`extensions.cooldown`,delay:`extensions.delay`,scanDepth:`extensions.scan_depth`,caseSensitive:`extensions.case_sensitive`,matchWholeWords:`extensions.match_whole_words`,useGroupScoring:`extensions.use_group_scoring`,excludeRecursion:`extensions.exclude_recursion`,preventRecursion:`extensions.prevent_recursion`,delayUntilRecursion:`extensions.delay_until_recursion`,ignoreBudget:`extensions.ignore_budget`}[n]??O?.originalWIDataKeyMap?.[n];a&&i(a,r)}function un(e,t){if(!e?.originalData||!Array.isArray(e.originalData.entries))return;if(typeof O?.deleteWIOriginalDataValue==`function`){O.deleteWIOriginalDataValue(e,t);return}let n=e.originalData.entries.findIndex(e=>e&&e.uid==t);n>=0&&e.originalData.entries.splice(n,1)}function dn(e,t,n){t&&(n===`constant`?(t.constant=!0,t.vectorized=!1):n===`vectorized`?(t.constant=!1,t.vectorized=!0):(t.constant=!1,t.vectorized=!1),I(e,t.uid,`constant`,t.constant),I(e,t.uid,`vectorized`,t.vectorized))}function er(e){let t=Number(e?.position??0);return t===0?{key:`pos_0`,label:`角色定义前`,rank:10}:t===1?{key:`pos_1`,label:`角色定义后`,rank:20}:t===5?{key:`pos_5`,label:`示例消息前`,rank:30}:t===6?{key:`pos_6`,label:`示例消息后`,rank:35}:t===2?{key:`pos_2`,label:`作者注释前`,rank:40}:t===3?{key:`pos_3`,label:`作者注释后`,rank:45}:t===4?{key:`pos_4`,label:`@D 指定深度`,rank:500}:t===7?{key:`pos_7`,label:`Outlet 出口`,rank:900}:{key:`pos_${t}`,label:`位置 ${t}`,rank:950}}function tr(e,t){if(!t||t===`all`)return!0;let n=Number(e?.position??0);return t===`pos_0`?n===0:t===`pos_1`?n===1:t===`pos_4`?n===4:t===`pos_7`?n===7:t===`depth_0`?n===4&&F(e?.depth,4)===0:t===`an`?n===2||n===3:t!==`em`||n===5||n===6}function nr(e,t=`priority`){let n=[...e],i=(e,t)=>F(t.order,100)-F(e.order,100),a=(e,t)=>F(e.order,100)-F(t.order,100),o=(e,t)=>F(e.uid,0)-F(t.uid,0),s=(e,t)=>i(e,t)||o(e,t),c=(e,t)=>r.compare(String(e.comment??``),String(t.comment??``)),l=(e,t)=>String(e.content??``).length-String(t.content??``).length,u=(e,t)=>F(e.depth,4)-F(t.depth,4),d=(e,t)=>F(e.probability,100)-F(t.probability,100),f=(e,t)=>on(e)-on(t),p=e=>e.disable?2:+!e.constant;switch(t){case`custom`:n.sort((e,t)=>f(e,t)||s(e,t));break;case`title_asc`:n.sort((e,t)=>c(e,t)||s(e,t));break;case`title_desc`:n.sort((e,t)=>-c(e,t)||s(e,t));break;case`length_asc`:n.sort((e,t)=>l(e,t)||s(e,t));break;case`length_desc`:n.sort((e,t)=>-l(e,t)||s(e,t));break;case`depth_asc`:n.sort((e,t)=>u(e,t)||s(e,t));break;case`depth_desc`:n.sort((e,t)=>-u(e,t)||s(e,t));break;case`order_asc`:n.sort((e,t)=>a(e,t)||o(e,t));break;case`order_desc`:n.sort((e,t)=>-a(e,t)||o(e,t));break;case`uid_asc`:n.sort(o);break;case`uid_desc`:n.sort((e,t)=>-o(e,t));break;case`prob_asc`:n.sort((e,t)=>d(e,t)||s(e,t));break;case`prob_desc`:n.sort((e,t)=>-d(e,t)||s(e,t));break;default:n.sort((e,t)=>p(e)-p(t)||s(e,t))}return n}function rr(e=t().wiSort,n=!!t().wiGroupByPos){let r=nr(L(),e);if(!n)return r;let i=new Map;for(let e of r){let t=er(e);i.has(t.key)||i.set(t.key,{...t,items:[]}),i.get(t.key).items.push(e)}let a=[...i.values()].sort((e,t)=>e.rank-t.rank),o=[];for(let e of a)for(let t of e.items)o.push(t);return o}function L(){let e=A.bookData?.entries;return!e||typeof e!=`object`?[]:Object.values(e)}var ir=null;function ar(){ir=null}function R(){let e=f()?.characters??[],t=Array.isArray(O?.world_info?.charLore)?O.world_info.charLore:[];if(ir&&ir.charsRef===e&&ir.charsLen===e.length&&ir.charLoreRef===t&&ir.charLoreLen===t.length)return ir.map;let n=new Map,r=new Map,i=new Map;for(let e=0;e<t.length;e++){let n=t[e];n?.name&&Array.isArray(n.extraBooks)&&n.extraBooks.length>0&&i.set(n.name,n.extraBooks)}let a=(e,t,i)=>{if(!e)return;let a=n.get(e),o=r.get(e);a||(a=[],o=new Map,n.set(e,a),r.set(e,o));let s=o.get(t.idx);if(s)!i&&s.isAux&&(s.isAux=!1);else{let e={idx:t.idx,ch:t.ch,name:t.name,isAux:i};o.set(t.idx,e),a.push(e)}};for(let t=0;t<e.length;t++){let n=e[t];if(!n)continue;let r={idx:t,ch:n,name:n.name??`未命名`},o=n?.data?.extensions?.world||n?.extensions?.world;if(o&&a(o,r,!1),i.size>0){let e=String(n.avatar??``),t=e.replace(/\.[^.]+$/,``),o=t&&i.get(t)||e&&i.get(e);if(o)for(let e=0;e<o.length;e++)a(o[e],r,!0)}}return ir={charsRef:e,charsLen:e.length,charLoreRef:t,charLoreLen:t.length,map:n},n}function or(e=h()){let t=new Map;for(let n=0;n<e.length;n++){let r=e[n],i=Array.isArray(r?.books)?r.books:[];for(let e=0;e<i.length;e++){let n=i[e],a=t.get(n);a||(a=[],t.set(n,a)),a.push(r)}}return t}var sr=null;function cr(){return!!t().wiExpandContentByDefault}function lr(e){let t=String(e??``);if(!t)return 0;let n=0,r=0;for(let e of t){let t=e.charCodeAt(0);t>127?n+=1:t>32&&(r+=1)}return n===0&&r===0?0:Math.max(1,Math.round(2/3*n+r*.28))}async function ur(){let e=f();if(typeof e?.getTokenCountAsync==`function`)return e.getTokenCountAsync;sr||(sr=s(()=>import(`/scripts/tokenizers.js`),[],import.meta.url).catch(()=>null));let t=await sr;return typeof t?.getTokenCountAsync==`function`?t.getTokenCountAsync:null}function dr(){A.tokenCalcTimer&&(window.clearTimeout(A.tokenCalcTimer),A.tokenCalcTimer=0),A.tokenCalcSeq+=1}function ei(e,t,{immediate:n=!1}={}){dr();let r=String(t??``);if(e==null||!r.trim()||r.length>18e4)return;let i=A.tokenCalcSeq,a=A.selectedBook,o=async()=>{if(i===A.tokenCalcSeq&&A.selectedUid===e&&A.selectedBook===a)try{let t=await ur();if(!t)return;let n=await Promise.race([Promise.resolve().then(()=>t(r)),new Promise(e=>window.setTimeout(()=>e(null),3500))]);if(i!==A.tokenCalcSeq||A.selectedUid!==e||A.selectedBook!==a)return;let o=A.bookData?.entries?.[e];if(!o||String(o.content??``)!==r)return;if(typeof n==`number`&&Number.isFinite(n)&&n>=0){let e=Math.round(n),t=A.els?.editor?.querySelector(`.st-wi-content-stat`);t&&(t.textContent=`${r.length} 字 · ${e} Tokens`);let i=A.els?.editor?.querySelector(`.st-wi-expand-pill span`);i&&(i.textContent=`展开全文（共 ${r.length} 字 · ${e} Tokens）`)}}catch{}};n?o():A.tokenCalcTimer=window.setTimeout(()=>{A.tokenCalcTimer=0,o()},600)}function ti(e,t=new Set(A.books)){return e?e.books.filter(e=>t.has(e)):[]}function ni(e,t=new Set(A.books)){let n=ti(e,t),r=0;for(let e of n)A.globalActive.has(e)&&(r+=1);let i=n.length;return{existing:n,activeCount:r,total:i,status:i===0?`empty`:r===0?`off`:r===i?`all`:`partial`}}function ri({ignoreHideBound:t=!1,boundMap:n=R(),groups:i=h(),bookGroupsMap:a=null}={}){let o=new Set;for(let e of i)for(let t of e.books)o.add(t);let s=a||or(i),c=A.hubFilter===`group`?e(A.hubGroupId):null;A.hubFilter===`group`&&!c&&(A.hubFilter=`all`,A.hubGroupId=null);let l=c?new Set(c.books):null,u=!t&&A.hideBound&&A.hubFilter!==`bound`,d=A.bookQuery.trim().toLowerCase(),f=[],p=0;for(let e=0;e<A.books.length;e++){let t=A.books[e];if(A.hubFilter===`active`&&!A.globalActive.has(t))continue;let r=n.get(t),i=!!(r&&r.length>0);if((A.hubFilter!==`bound`||i)&&!(A.hubFilter===`ungrouped`&&o.has(t))&&(!l||l.has(t))){if(d){let e=(s.get(t)??[]).map(e=>e.name),n=(r??[]).map(e=>e.name);if(![t,...e,...n].join(`
`).toLowerCase().includes(d))continue}u&&i?p+=1:f.push(t)}}let m=(e,t)=>r.compare(e,t);switch(A.bookSort){case`active`:f.sort((e,t)=>Number(A.globalActive.has(t))-Number(A.globalActive.has(e))||m(e,t));break;case`name_desc`:f.sort((e,t)=>r.compare(t,e));break;case`bound`:f.sort((e,t)=>(n.get(t)?.length??0)-(n.get(e)?.length??0)||Number(A.globalActive.has(t))-Number(A.globalActive.has(e))||m(e,t));break;default:f.sort(m)}return f.hiddenBoundCount=p,f}function z(){let e=L(),n=A.entryQuery.trim().toLowerCase();return nr(e.filter(e=>!(A.entryFilter===`enabled`&&e.disable||A.entryFilter===`disabled`&&!e.disable||A.entryFilter===`constant`&&(e.disable||cn(e)!==`constant`)||A.entryFilter===`keyword`&&(e.disable||cn(e)!==`normal`)||A.entryFilter===`vectorized`&&(e.disable||cn(e)!==`vectorized`)||!tr(e,A.posFilter)||n&&![e.comment,...e.key??[],...e.keysecondary??[],e.content,e.group,e.outletName,String(e.uid??``)].filter(Boolean).join(`
`).toLowerCase().includes(n))),t().wiSort)}async function ii(){ar();try{let e=await k();A.books=Array.isArray(e.world_names)?[...e.world_names]:[],A.globalActive=new Set(Array.isArray(e.selected_world_info)?e.selected_world_info:[])}catch{A.books=[...f()?.getWorldInfoNames?.()??[]],A.globalActive=new Set}let e=new Set(A.books);for(let t of[...A.selectedBooks])e.has(t)||A.selectedBooks.delete(t)}async function ai(){try{let e=await k(),t=document.getElementById(`world_info`);if(!(t instanceof HTMLSelectElement))return;let n=Array.isArray(e.world_names)?e.world_names:[],r=new Set(Array.isArray(e.selected_world_info)?e.selected_world_info:[]),i=[];for(let e of t.options){if(e.value===``)continue;let t=Number(e.value),a=(Number.isInteger(t)&&t>=0&&t<n.length?n[t]:null)??e.text,o=r.has(a);e.selected=o,o&&i.push(e.value)}typeof window.jQuery==`function`&&window.jQuery(t).val(i).trigger(`change.select2`)}catch{}}async function B(e,t,{silentToast:n=!1}={}){let r=new Set(A.books),i=[...new Set((e??[]).filter(e=>r.has(e)))];if(i.length===0)return 0;let a=i.filter(e=>A.globalActive.has(e)!==!!t);if(a.length===0)return n||P(`info`,t?`所选世界书均已处于全局开启状态`:`所选世界书均已关闭`),0;let o=new Set(A.globalActive);for(let e of a)t?o.add(e):o.delete(e);let s=null;try{s=await k()}catch{s=null}let c=document.getElementById(`world_info`),l=!1,u=document.getElementById(`WorldInfo`),d=u?.dataset?.ttRuntimeSlotId||`panel:WorldInfo`,f=globalThis.__TAURITAVERN_PANEL_RUNTIME__;if(!(c instanceof HTMLSelectElement)&&f&&d)try{f.setVisible?.(d,!0),f.reconcile?.(),c=document.getElementById(`world_info`),l=!0}catch{}let p=[];A.selfGlobalUpdateDepth+=1;try{if(c instanceof HTMLSelectElement){let e=Array.isArray(s?.world_names)?s.world_names:A.books,t=[...c.options].filter(e=>e.value!==``).length,n=new Set([...c.options].filter(e=>e.value!==``).map(t=>{let n=Number(t.value);return Number.isInteger(n)&&n>=0&&n<e.length?e[n]:t.text}));if(t===0||a.some(e=>!n.has(e)))try{await s?.updateWorldInfoList?.(),e=Array.isArray(s?.world_names)?s.world_names:A.books}catch{}p=[];for(let t of c.options){if(t.value===``)continue;let n=Number(t.value),r=(Number.isInteger(n)&&n>=0&&n<e.length?e[n]:null)??t.text,i=o.has(r);t.selected=i,i&&p.push(t.value)}typeof window.jQuery==`function`?window.jQuery(c).val(p).trigger(`change`):c.dispatchEvent(new Event(`change`,{bubbles:!0}))}try{let e=Array.isArray(s?.selected_world_info)?s.selected_world_info:null;!(e!==null&&e.length===o.size&&e.every(e=>o.has(e)))&&typeof s?.updateWorldInfoSettings==`function`&&(s.updateWorldInfoSettings({},[...o]),c instanceof HTMLSelectElement&&typeof window.jQuery==`function`&&window.jQuery(c).val(p).trigger(`change.select2`)),A.globalActive=Array.isArray(s?.selected_world_info)?new Set(s.selected_world_info):o}catch{A.globalActive=o}}finally{A.selfGlobalUpdateDepth=Math.max(0,A.selfGlobalUpdateDepth-1)}if(l&&f&&d&&!u?.classList.contains(`openDrawer`))try{f.setVisible?.(d,!1)}catch{}return t&&A.globalActive.size>0&&(A.lastClosedGlobalBooks=[]),A.layer===`hub`?A.hubFilter!==`active`&&A.bookSort!==`active`?df(a):Y({preserveScroll:!0}):X(),a.length}async function oi(e){let t=!A.globalActive.has(e);await B([e],t,{silentToast:!0})}async function si(t,n=null){let r=e(t);if(!r)return;let i=ni(r);if(i.total===0){P(`info`,`分组「${r.name}」里还没有世界书`);return}let a=n===null?i.status!==`all`:!!n,o=await B(i.existing,a,{silentToast:!0});o>0?P(`success`,a?`已开启分组「${r.name}」（新开启 ${o} 本，共 ${i.total} 本）`:`已关闭分组「${r.name}」（关闭 ${o} 本）`):P(`info`,a?`分组「${r.name}」已全部开启`:`分组「${r.name}」已全部关闭`)}async function ci(){let e=[...A.globalActive].filter(e=>A.books.includes(e));e.length!==0&&(A.lastClosedGlobalBooks=[...e],await B(e,!1,{silentToast:!0}),P(`info`,`已关闭全部 ${e.length} 本全局世界书（可点击「撤销关闭」恢复）`),od())}async function li(){let e=[...A.lastClosedGlobalBooks];e.length!==0&&(A.lastClosedGlobalBooks=[],P(`success`,`已恢复 ${await B(e,!0,{silentToast:!0})} 本全局世界书`))}function ui(){let e=A.els?.studio;e&&(e.dataset.layer=A.layer,e.dataset.mobEdPane=A.mobEdPane,tp(),A.layer===`editor`&&A.mobEdPane===`editor`&&requestAnimationFrame(()=>cu()))}function di(e){K(),A.mobEdPane=e===`editor`?`editor`:`entries`,ui()}function V(e){e&&K(),A.els?.studio?.classList.toggle(`is-gside-open`,!!e)}async function ea(){K(),dr(),up(),G(),nu(),U(),ou(),A.saveTimer&&await H(),ac(!1),A.layer=`hub`,V(!1),ui(),Y({preserveScroll:!0})}async function ta(e){if(e){K(),dr(),up(),G(),nu(),U(),ou(),A.saveTimer&&await H(),A.layer=`editor`,A.mobEdPane=`entries`,V(!1),ac(!1),A.selectedBook=e,A.bookData=null,A.selectedUid=null,A.contentExpanded=cr(),A.entryQuery=``,A.entryFilter=`all`,A.posFilter=`all`,A.saveStatus=`saved`,A.els?.entrySearch&&(A.els.entrySearch.value=``),A.els?.posSelect&&(A.els.posSelect.value=`all`),ui(),X(),A.loadingBook=!0,Z({resetScroll:!0}),Q();try{let e=await(await k()).loadWorldInfo(A.selectedBook);A.bookData=e?structuredClone(e):{entries:{}},A.bookData.entries&&typeof A.bookData.entries==`object`||(A.bookData.entries={}),A.selectedUid=nr(L(),t().wiSort)[0]?.uid??null}catch(e){N(`加载世界书失败:`,A.selectedBook,e),A.bookData={entries:{}}}finally{A.loadingBook=!1,X(),Z({resetScroll:!0}),Q()}}}function na(){A.saveStatus=`dirty`,ia(),A.saveTimer&&window.clearTimeout(A.saveTimer),A.saveTimer=window.setTimeout(()=>{A.saveTimer=0,H()},550)}async function H(){if(A.saveTimer&&(window.clearTimeout(A.saveTimer),A.saveTimer=0),!A.selectedBook||!A.bookData)return;let e=A.selectedBook;A.saveStatus=`saving`,A.savingSelfBook=e,ia();try{let t=await k();await t.saveWorldInfo(e,structuredClone(A.bookData),!0);try{t.reloadEditor?.(e,!1)}catch{}A.saveStatus=`saved`}catch(e){N(`保存世界书失败:`,e),A.saveStatus=`error`}finally{A.savingSelfBook===e&&(A.savingSelfBook=``)}ia()}function ra(e,n){A.els&&A.layer===`editor`&&e&&e===A.selectedBook&&A.savingSelfBook!==e&&(A.saveTimer||A.saveStatus===`dirty`||A.saveStatus===`saving`||n&&typeof n==`object`&&n.entries&&(A.bookData=structuredClone(n),A.selectedUid!==null&&!A.bookData.entries[A.selectedUid]&&(A.selectedUid=nr(L(),t().wiSort)[0]?.uid??null),X(),Z(),Q(),A.applyOrderModalOpen&&ru()))}function ia(){let e=A.saveStatus===`saving`?`保存中…`:A.saveStatus===`dirty`?`未保存`:A.saveStatus===`error`?`保存失败`:`已保存`,t=[A.els?.editor?.querySelector(`.st-wi-save-status`),A.els?.edMobBar?.querySelector(`.st-wi-mob-save-status`)];for(let n of t)n&&(n.textContent=e,n.dataset.state=A.saveStatus)}async function aa(){let e=await nn(`输入新世界书名称：`,``,`创建`);if(e)try{let t=await k();await t.createNewWorldInfo(e,{interactive:!1})!==!1&&(await t.updateWorldInfoList?.(),await ii(),A.hubFilter===`group`&&A.hubGroupId&&a(A.hubGroupId,[e]),P(`success`,`已创建世界书「${e}」`),await ta(e))}catch(e){N(`新建世界书失败:`,e),P(`error`,`新建世界书失败：${e.message}`)}}async function oa(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length!==0)try{let e=await k(),n=0;for(let r of t){let i=r===A.selectedBook&&A.bookData?A.bookData:await e.loadWorldInfo(r);if(!i)continue;let a=new Blob([JSON.stringify(i,null,2)],{type:`application/json`}),o=URL.createObjectURL(a),s=document.createElement(`a`);s.href=o,s.download=`${r}.json`,s.click(),window.setTimeout(()=>URL.revokeObjectURL(o),1200),n+=1,t.length>1&&await new Promise(e=>window.setTimeout(e,140))}n>0&&P(`success`,n===1?`已导出「${t[0]}.json」`:`已导出 ${n} 本世界书`)}catch(e){P(`error`,`导出世界书失败：${e.message}`)}}function sa(e){let t=[...new Set((e??[]).filter(e=>A.books.includes(e)))];t.length!==0&&(A.delModalBusy||(A.delModalEl||la(),A.delModalBooks=t,A.delModalOpen=!0,A.delModalEl.classList.add(`is-open`),A.delModalEl.setAttribute(`aria-hidden`,`false`),ca()))}function ca(){let e=A.delModalEl;if(!e||!A.delModalOpen)return;let t=A.delModalBooks,n=R(),r=t.filter(e=>(n.get(e)?.length??0)>0),i=t.slice(0,8),a=Math.max(0,t.length-i.length),o=t.length===1?`删除世界书「${y(t[0])}」？`:`确认删除 ${t.length} 本世界书？`,s=r.slice(0,3).join(`、`);e.innerHTML=`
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
        </div>`}function U(){A.delModalEl&&!A.delModalBusy&&(A.delModalOpen=!1,A.delModalBooks=[],A.delModalEl.classList.remove(`is-open`),A.delModalEl.setAttribute(`aria-hidden`,`true`))}function la(){document.getElementById(re)?.remove();let e=document.createElement(`div`);e.id=re,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),document.body.appendChild(e),A.delModalEl=e,e.addEventListener(`click`,t=>{if(t.target===e)return U();let n=t.target.closest(`[data-wid]`)?.dataset.wid;if(n===`cancel`)return U();if(n===`confirm`)return void no()})}var ua=null;async function da(e,t){let r=await(n()?(ua||(ua=s(()=>import(`/scripts/world-info-persistence.js`),[],import.meta.url).catch(()=>null)),ua):Promise.resolve(null));if(typeof r?.deleteWorldInfoDocument==`function`){let n=await r.deleteWorldInfoDocument(e);return n&&t.worldInfoCache?.delete?.(e),n===!0}let i=f(),a=typeof i?.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`};return(await fetch(`/api/worldinfo/delete`,{method:`POST`,headers:a,body:JSON.stringify({name:e})})).ok?(t.worldInfoCache?.delete?.(e),!0):!1}async function eo(e,t){let n=new Set(t),r=Array.isArray(e.selected_world_info)?[...e.selected_world_info]:[],i=r.filter(e=>!n.has(e));i.length!==r.length&&typeof e.updateWorldInfoSettings==`function`&&e.updateWorldInfoSettings({},i),await e.updateWorldInfoList?.(),await ii();let a=globalThis.jQuery;if(typeof a==`function`){try{a(`#world_editor_select`).trigger(`change`)}catch(e){N(`刷新世界书编辑器选择失败:`,e)}try{if(n.has(String(a(`#character_world`).val()??``))){a(`#character_world`).val(``).trigger(`change`),e.setWorldInfoButtonClass?.(void 0,!1);let t=await s(()=>import(`/script.js`),[],import.meta.url);t.menu_type!==`create`&&t.saveCharacterDebounced?.()}}catch(e){N(`清理已删世界书的角色绑定失败:`,e)}}try{let e=f(),t=e?.powerUserSettings;if(t){let r=!1;n.has(String(t.persona_description_lorebook??``))&&(t.persona_description_lorebook=``,r=!0,typeof a==`function`&&a(`#persona_lore_button`).toggleClass(`world_set`,!1));let i=t.persona_descriptions;if(i&&typeof i==`object`)for(let e of Object.values(i))e&&n.has(String(e.lorebook??``))&&(e.lorebook=``,r=!0);r&&e.saveSettingsDebounced?.()}}catch(e){N(`清理已删世界书的 Persona 绑定失败:`,e)}S(t)}async function to(e,{onProgress:t}={}){let n=[...new Set((e??[]).filter(Boolean))];if(n.length===0)return{deleted:[],failed:[],syncError:null};let r=await k(),i=[],a=[];for(let e=0;e<n.length;e++){let o=n[e];t?.(e,n.length,o);try{await da(o,r)?i.push(o):(a.push(o),N(`删除世界书失败:`,o))}catch(e){a.push(o),N(`删除世界书失败:`,o,e)}}let o=null;if(i.length>0)try{await eo(r,i)}catch(e){o=e,N(`批量删除世界书后同步失败:`,e)}return{deleted:i,failed:a,syncError:o}}async function no(){let e=A.delModalEl;if(!e||A.delModalBusy)return;let t=[...A.delModalBooks];if(t.length===0)return U();A.delModalBusy=!0;let n=e.querySelector(`[data-wid="confirm"]`),r=e.querySelector(`[data-wid="cancel"]`),i=e.querySelector(`.st-bd-progress`);n&&(n.disabled=!0),r&&(r.disabled=!0);let a=[],o=[],s=``;try{let e=await to(t,{onProgress:(e,t)=>{i&&(i.textContent=`正在删除世界书 ${e+1} / ${t}…`)}});a.push(...e.deleted),o.push(...e.failed);for(let t of e.deleted)A.selectedBooks.delete(t);e.syncError&&(s=e.syncError.message||String(e.syncError))}catch(e){s=e?.message||String(e),N(`批量删除世界书异常:`,e)}finally{A.delModalBusy=!1,U()}if(s)P(`error`,`批量删除世界书失败：${s}`);else if(a.length>0||o.length>0){let e=[];a.length>0&&e.push(a.length===1?`已删除世界书「${a[0]}」`:`已批量删除 ${a.length} 本世界书`),o.length>0&&e.push(`${o.length} 本删除失败`),P(o.length>0?`warning`:`success`,e.join(` · `))}a.length>0&&A.layer===`editor`&&a.includes(A.selectedBook)?(A.selectedBook=``,A.bookData=null,await ea()):(A.selectedBooks.size===0&&(A.bookSelectMode=!1),(a.length>0||o.length>0)&&$())}async function ro({attachBooks:e=[]}={}){let t=[...new Set((e??[]).filter(Boolean))],n=await nn(t.length>1?`为选中的 ${t.length} 本世界书新建分组并加入：`:t.length===1?`为「${t[0]}」新建分组并加入：`:`输入新世界书分组名称：`,``,t.length>0?`创建并加入`:`创建分组`);if(!n)return;let r=l(n,{books:t});r?.group&&(P(`success`,t.length>0?`已将 ${t.length} 本世界书加入分组「${r.group.name}」`:r.created?`已创建世界书分组「${r.group.name}」`:`分组「${r.group.name}」已存在`),A.hubFilter=`group`,A.hubGroupId=r.group.id,V(!1),Y(),t.length===0&&r.created&&A.books.length>0&&cc(r.group.id))}async function io(t){let n=e(t);if(!n)return;if(w(n)){P(`info`,`自动备份分组不可重命名`);return}let r=await nn(`重命名分组「${n.name}」：`,n.name,`保存`);if(!r||r===n.name)return;let i=b(t,r);i.ok?(P(`success`,`分组已重命名为「${r}」`),$()):i.reason===`duplicate`&&P(`warning`,`已存在同名分组「${r}」`)}async function ao(e){let t=[...new Set((e??[]).filter(Boolean))];if(t.length===0)return;let n=h().filter(e=>t.includes(e.id)),r=n.filter(e=>!w(e));if(r.length===0){n.length>0&&P(`info`,`自动备份分组不可删除`);return}if(!await tn(r.length===1?`确定删除分组「${r[0].name}」吗？
仅移除分组分类，不会删除其中的任何世界书。`:`确定批量删除选中的 ${r.length} 个分组吗？
仅移除分组分类，不会删除其中的任何世界书。`,`删除分组`))return;let i=d(t);for(let e of t)A.selectedGroupIds.delete(e);A.hubFilter===`group`&&t.includes(A.hubGroupId)&&(A.hubFilter=`all`,A.hubGroupId=null),A.selectedGroupIds.size===0&&(A.groupSelectMode=!1),i>0&&P(`success`,i===1?`已删除分组「${r[0].name}」`:`已批量删除 ${i} 个分组`),$()}async function oo(e){if(!e)return;let t=e===A.selectedBook&&!!A.bookData;t&&A.saveTimer&&await H();let n=await nn(`重命名世界书「${e}」：`,e,`重命名`);if(n&&n!==e){if(n.toLowerCase()===e.toLowerCase())P(`warning`,`新名称与原名称仅大小写不同，请换一个名称`);else if(A.books.includes(n))P(`warning`,`已存在同名世界书「${n}」`);else try{let r=await k(),i=f(),a=A.globalActive.has(e),o=t?A.bookData:await r.loadWorldInfo(e);if(!o){P(`error`,`无法读取世界书「${e}」`);return}let s=structuredClone(o);await r.saveWorldInfo(n,s,!0),await r.deleteWorldInfo(e),await r.updateWorldInfoList?.(),await ii(),p(e,n);let c=!1,l=r.world_info?.charLore;if(Array.isArray(l))for(let t of l)Array.isArray(t?.extraBooks)&&t.extraBooks.includes(e)&&(t.extraBooks=[...new Set(t.extraBooks.map(t=>t===e?n:t))],c=!0);i?.powerUserSettings?.persona_description_lorebook===e&&(i.powerUserSettings.persona_description_lorebook=n,c=!0);let u=i?.powerUserSettings?.persona_descriptions;if(u&&typeof u==`object`)for(let t of Object.values(u))t&&t.lorebook===e&&(t.lorebook=n,c=!0);c&&i?.saveSettingsDebounced?.(),i?.chatMetadata?.world_info===e&&(i.chatMetadata.world_info=n,await i.saveMetadata?.()),a&&await B([n],!0,{silentToast:!0});let d=(i?.characters??[]).filter(t=>t?.data?.extensions?.world===e&&t?.avatar);if(d.length>0&&await tn(`世界书已重命名为「${n}」。
有 ${d.length} 张角色卡将原书作为主世界书绑定，是否同步更新这些角色卡的主世界书绑定？`,`同步更新绑定`)){let e=typeof i?.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`},t=0;for(let r of d)try{(await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:e,body:JSON.stringify({avatar:r.avatar,data:{extensions:{world:n}}})})).ok&&(r.data?.extensions&&(r.data.extensions.world=n),t+=1)}catch(e){N(`更新角色主世界书绑定失败:`,r.name,e)}t>0&&(ar(),P(`success`,`已同步更新 ${t} 张角色卡的主世界书绑定`))}A.selectedBook===e&&(A.selectedBook=n),ar(),$(),P(`success`,`已重命名为「${n}」`)}catch(e){N(`重命名世界书失败:`,e),P(`error`,`重命名失败：${e.message}`)}}}async function so(){await oo(A.selectedBook)}async function co(e,{openAfter:t=!1}={}){if(!e)return;let n=e===A.selectedBook&&!!A.bookData;n&&A.saveTimer&&await H();let r=`${e} (副本)`;try{let t=await k();typeof t.getFreeWorldName==`function`&&(r=t.getFreeWorldName(e))}catch{}let i=await nn(`复制世界书「${e}」为新文件：`,r,`创建副本`);if(i){if(A.books.includes(i))P(`warning`,`已存在同名世界书「${i}」`);else try{let r=await k(),a=n?A.bookData:await r.loadWorldInfo(e);if(!a){P(`error`,`无法读取世界书「${e}」`);return}await r.saveWorldInfo(i,structuredClone(a),!0),await r.updateWorldInfoList?.(),await ii(),P(`success`,`已复制世界书「${i}」`),t?await ta(i):Y()}catch(e){N(`复制世界书失败:`,e),P(`error`,`复制世界书失败：${e.message}`)}}}async function lo(){await co(A.selectedBook,{openAfter:!0})}async function uo(){let e=A.selectedBook;if(!e)return;A.saveTimer&&await H();let n=A.selectedUid,r=A.els?.entryList?.scrollTop??0;A.loadingBook=!0,Z();try{let r=await k();r.worldInfoCache?.delete?.(e);let i=await r.loadWorldInfo(e);A.bookData=i?structuredClone(i):{entries:{}},A.bookData.entries&&typeof A.bookData.entries==`object`||(A.bookData.entries={}),A.selectedUid=n!==null&&A.bookData.entries[n]?n:nr(L(),t().wiSort)[0]?.uid??null,P(`info`,`已重新加载当前世界书`)}catch(e){N(`刷新世界书失败:`,e),P(`error`,`刷新失败：${e.message}`)}finally{if(A.loadingBook=!1,X(),Z(),A.els?.entryList&&r>0){let e=Math.max(0,A.els.entryList.scrollHeight-A.els.entryList.clientHeight);A.els.entryList.scrollTop=Math.min(r,e)}Q()}}async function es(){if(!A.selectedBook||!A.bookData?.entries)return;let e=0;for(let t of Object.values(A.bookData.entries)){if(!t||typeof t!=`object`)continue;let n=String(t.comment??``).trim().length>0,r=Array.isArray(t.key)?t.key.filter(Boolean):[];!n&&r.length>0&&(t.comment=r.join(`, `).slice(0,ie),I(A.bookData,t.uid,`comment`,t.comment),e+=1)}e===0?P(`info`,`所有含主关键词的条目均已有标题，无需补全`):(Z(),Q(),await H(),P(`success`,`已用主关键词补全 ${e} 个条目的标题`))}async function ts(e,n,r=`before`){if(!A.selectedBook||!A.bookData?.entries)return;let a=new Set((e??[]).map(Number).filter(e=>Number.isFinite(e)&&!!A.bookData.entries[e])),o=Number(n);if(a.size===0||!Number.isFinite(o)||a.has(o))return;let s=t(),c=s.wiSort||`priority`,l=rr(c,!!s.wiGroupByPos),u=l.filter(e=>a.has(Number(e.uid))),d=l.filter(e=>!a.has(Number(e.uid))),f=d.findIndex(e=>Number(e.uid)===o);if(u.length===0||f<0)return;let p=r===`after`?f+1:f;d.splice(p,0,...u),d.forEach((e,t)=>{e.displayIndex=t,I(A.bookData,e.uid,`displayIndex`,t)});let m=c!==`custom`;m&&i(`wiSort`,`custom`),Z(),await H(),m&&P(`info`,`已切换为「自定义（拖拽）」排序并保存顺序`)}async function ns(){if(!A.selectedBook||!A.bookData)return;let e=await k(),t=sn(A.bookData.entries)+1,n=e.createWorldInfoEntry(A.selectedBook,A.bookData);n&&(n.comment=`新条目`,n.displayIndex=t,I(A.bookData,n.uid,`comment`,n.comment),I(A.bookData,n.uid,`displayIndex`,n.displayIndex),A.selectedUid=n.uid,A.contentExpanded=!0,X(),Z(),Q(),A.mobEdPane=`editor`,ui(),nm(n.uid),await H(),A.els?.editor?.querySelector(`.st-wi-title-in`)?.focus())}async function rs(){if(!A.selectedBook||!A.bookData||A.selectedUid===null)return;let e=await k(),t=sn(A.bookData.entries)+1,n=e.duplicateWorldInfoEntry(A.bookData,A.selectedUid);n&&(n.displayIndex=t,I(A.bookData,n.uid,`displayIndex`,n.displayIndex),A.selectedUid=n.uid,A.contentExpanded=cr(),X(),Z(),Q(),nm(n.uid),await H())}async function is(){if(!A.selectedBook||!A.bookData||A.selectedUid===null)return;let e=A.bookData.entries?.[A.selectedUid];if(!await tn(`确定删除条目「${e?rn(e):`#${A.selectedUid}`}」？`,`删除条目`))return;let n=A.selectedUid;await(await k()).deleteWorldInfoEntry(A.bookData,n,{silent:!0}),un(A.bookData,n),A.selectedEntryUids.delete(n),A.selectedUid=nr(L(),t().wiSort)[0]?.uid??null,A.contentExpanded=cr(),X(),Z(),Q(),await H()}async function as(e){if(!A.bookData?.entries)return;let t=[...A.selectedEntryUids];if(t.length===0)return;let n=0;for(let r of t){let t=A.bookData.entries[r];t&&(e===`enable`?(t.disable=!1,I(A.bookData,t.uid,`disable`,!1)):e===`disable`?(t.disable=!0,I(A.bookData,t.uid,`disable`,!0)):e===`constant`?(t.disable=!1,I(A.bookData,t.uid,`disable`,!1),dn(A.bookData,t,`constant`)):e===`keyword`?(t.disable=!1,I(A.bookData,t.uid,`disable`,!1),dn(A.bookData,t,`normal`)):e===`vectorized`&&(t.disable=!1,I(A.bookData,t.uid,`disable`,!1),dn(A.bookData,t,`vectorized`)),n+=1)}n>0&&(Z(),Q(),await H(),P(`success`,`已将 ${n} 个条目${{enable:`开启`,disable:`关闭`,constant:`设为蓝灯常驻`,keyword:`设为绿灯关键词`,vectorized:`设为紫灯向量化`}[e]||`更新`}`))}async function os({position:e,depth:t,role:n,order:r}){if(!A.bookData?.entries)return;let i=[...A.selectedEntryUids];if(i.length===0)return;let a=0;for(let o of i){let i=A.bookData.entries[o];i&&(e!==null&&(i.position=e,I(A.bookData,i.uid,`position`,e),e!==4&&(i.role=null,I(A.bookData,i.uid,`role`,null))),i.position===4&&(t!==null&&(i.depth=t,I(A.bookData,i.uid,`depth`,t)),n!==null&&(i.role=n,I(A.bookData,i.uid,`role`,n))),r!==null&&(i.order=r,I(A.bookData,i.uid,`order`,r)),a+=1)}a>0&&(A.entryBatchPosOpen=!1,Z(),Q(),await H(),P(`success`,`已更新 ${a} 个条目的注入位置与参数`))}async function ss(){if(!A.bookData?.entries)return;let e=[...A.selectedEntryUids];if(e.length===0)return;let t=await k(),n=sn(A.bookData.entries)+1,r=0;for(let i of e){if(!A.bookData.entries[i])continue;let e=t.duplicateWorldInfoEntry(A.bookData,i);e&&(e.displayIndex=n++,I(A.bookData,e.uid,`displayIndex`,e.displayIndex),r+=1)}r>0&&(X(),Z(),await H(),P(`success`,`已复制 ${r} 个条目`))}async function cs(){if(!A.bookData?.entries)return;let e=[...A.selectedEntryUids].filter(e=>!!A.bookData.entries[e]);if(e.length===0||!await tn(`确定删除选中的 ${e.length} 个条目吗？此操作不可撤销。`,`删除 ${e.length} 条`))return;let n=await k();for(let t of e)await n.deleteWorldInfoEntry(A.bookData,t,{silent:!0}),un(A.bookData,t),A.selectedEntryUids.delete(t);A.selectedUid!==null&&!A.bookData.entries[A.selectedUid]&&(A.selectedUid=nr(L(),t().wiSort)[0]?.uid??null,A.contentExpanded=cr()),A.selectedEntryUids.size===0&&(A.entrySelectMode=!1),X(),Z(),Q(),await H(),P(`success`,`已删除 ${e.length} 个条目`)}function ls(){let e=A.els;if(e){if(e.studio.classList.toggle(`is-wi-book-selecting`,A.bookSelectMode),e.bookSelectBtn&&(e.bookSelectBtn.classList.toggle(`is-active`,A.bookSelectMode),e.bookSelectBtn.innerHTML=A.bookSelectMode?`<i class="fa-solid fa-check-double"></i><span>退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),e.bookGrid){let t=e.bookGrid.children;for(let e=0;e<t.length;e++){let n=t[e],r=n.dataset?.book;if(!r)continue;let i=A.bookSelectMode&&A.selectedBooks.has(r);if(n.classList.contains(`is-selected`)!==i){n.classList.toggle(`is-selected`,i);let e=n.querySelector(`.st-wi-bchk`);e&&(e.classList.toggle(`is-checked`,i),e.innerHTML=i?`<i class="fa-solid fa-check"></i>`:``)}}}ep(A.lastVisibleBooks)}}function us(e=null){A.bookSelectMode=!0,e&&(A.selectedBooks.add(e),A.lastSelectedBook=e),ls()}function ds(){(A.bookSelectMode||A.selectedBooks.size!==0)&&(A.bookSelectMode=!1,A.selectedBooks.clear(),A.lastSelectedBook=null,ls())}function ec(e,{shiftKey:t=!1}={}){if(e){if(A.bookSelectMode||(A.bookSelectMode=!0),t&&A.lastSelectedBook&&A.lastSelectedBook!==e){let t=A.lastVisibleBooks.length>0?A.lastVisibleBooks:ri(),n=t.indexOf(A.lastSelectedBook),r=t.indexOf(e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!A.selectedBooks.has(e);for(let e=i;e<=a;e++)o?A.selectedBooks.add(t[e]):A.selectedBooks.delete(t[e]);A.lastSelectedBook=e,ls();return}}A.selectedBooks.has(e)?A.selectedBooks.delete(e):A.selectedBooks.add(e),A.lastSelectedBook=e,ls()}}function tc(e=null){A.groupSelectMode=!0,A.groupBatchColorOpen=!1,e&&(A.selectedGroupIds.add(e),A.lastSelectedGroupId=e),q()}function nc(){(A.groupSelectMode||A.selectedGroupIds.size!==0)&&(A.groupSelectMode=!1,A.selectedGroupIds.clear(),A.lastSelectedGroupId=null,A.groupBatchColorOpen=!1,q())}function rc(e,{shiftKey:t=!1}={}){if(e){if(A.groupSelectMode||(A.groupSelectMode=!0),t&&A.lastSelectedGroupId&&A.lastSelectedGroupId!==e){let t=h(),n=t.findIndex(e=>e.id===A.lastSelectedGroupId),r=t.findIndex(t=>t.id===e);if(n>=0&&r>=0){let[i,a]=n<r?[n,r]:[r,n],o=!A.selectedGroupIds.has(e);for(let e=i;e<=a;e++)o?A.selectedGroupIds.add(t[e].id):A.selectedGroupIds.delete(t[e].id);A.lastSelectedGroupId=e,q();return}}A.selectedGroupIds.has(e)?A.selectedGroupIds.delete(e):A.selectedGroupIds.add(e),A.lastSelectedGroupId=e,q()}}function ic(e=null){A.entrySelectMode=!0,A.entryBatchPosOpen=!1,e!=null&&(A.selectedEntryUids.add(Number(e)),A.lastSelectedEntryUid=Number(e)),im()}function ac(e=!0){(A.entrySelectMode||A.selectedEntryUids.size!==0)&&(A.entrySelectMode=!1,A.selectedEntryUids.clear(),A.lastSelectedEntryUid=null,A.entryBatchPosOpen=!1,e&&im())}function oc(e,{shiftKey:t=!1}={}){let n=Number(e);if(Number.isFinite(n)){if(A.entrySelectMode||(A.entrySelectMode=!0),t&&A.lastSelectedEntryUid!==null&&A.lastSelectedEntryUid!==n){let e=z(),t=e.findIndex(e=>Number(e.uid)===A.lastSelectedEntryUid),r=e.findIndex(e=>Number(e.uid)===n);if(t>=0&&r>=0){let[i,a]=t<r?[t,r]:[r,t],o=!A.selectedEntryUids.has(n);for(let t=i;t<=a;t++){let n=Number(e[t].uid);o?A.selectedEntryUids.add(n):A.selectedEntryUids.delete(n)}A.lastSelectedEntryUid=n,im();return}}A.selectedEntryUids.has(n)?A.selectedEntryUids.delete(n):A.selectedEntryUids.add(n),A.lastSelectedEntryUid=n,im()}}function sc(e){let t=[...new Set((e??[]).filter(e=>A.books.includes(e)))];if(t.length===0)return;A.groupModalEl||rl(),A.groupModalOpen=!0,A.groupModalMode=`assign-groups`,A.groupModalBooks=t,A.groupModalTargetGroupId=null,A.groupModalPickSet.clear(),A.groupModalQuery=``,A.groupModalChanges.clear();let n=A.groupModalEl.querySelector(`.st-wigm-search`);n&&(n.value=``),A.groupModalEl.classList.add(`is-open`),A.groupModalEl.setAttribute(`aria-hidden`,`false`),W()}function cc(t){let n=e(t);if(!n)return;A.groupModalEl||rl(),A.groupModalOpen=!0,A.groupModalMode=`pick-books`,A.groupModalBooks=[],A.groupModalTargetGroupId=n.id,A.groupModalPickSet=new Set(ti(n)),A.groupModalPickHideBound=!!A.hideBound,A.groupModalQuery=``,A.groupModalChanges.clear();let r=A.groupModalEl.querySelector(`.st-wigm-search`);r&&(r.value=``),A.groupModalEl.classList.add(`is-open`),A.groupModalEl.setAttribute(`aria-hidden`,`false`),W()}function lc(){A.groupModalEl&&(window.clearTimeout(A.groupModalSearchTimer),A.groupModalSearchTimer=0,A.groupModalOpen=!1,A.groupModalBooks=[],A.groupModalTargetGroupId=null,A.groupModalPickerBooks=[],A.groupModalRenderedCount=0,A.groupModalPickSet.clear(),A.groupModalChanges.clear(),A.groupModalEl.classList.remove(`is-open`),A.groupModalEl.setAttribute(`aria-hidden`,`true`))}function uc(e,t){let n=new Set(e.books),r=0;for(let e of t)n.has(e)&&(r+=1);return r===0?{state:`none`,count:r}:r===t.length?{state:`all`,count:r}:{state:`partial`,count:r}}function dc(){let e=R(),t=A.groupModalQuery.trim().toLowerCase();return A.books.filter(n=>!(A.groupModalPickHideBound&&!A.groupModalPickSet.has(n)&&(e.get(n)?.length??0)>0||t&&![n,...(e.get(n)??[]).map(e=>e.name)].join(`
`).toLowerCase().includes(t))).sort((e,t)=>Number(A.groupModalPickSet.has(t))-Number(A.groupModalPickSet.has(e))||Number(A.globalActive.has(t))-Number(A.globalActive.has(e))||r.compare(e,t))}function el(e,t){let n=A.groupModalPickSet.has(e),r=A.globalActive.has(e),i=t.get(e)??[],a=i.length>0?`<span class="st-wigm-diff is-mix" title="绑定角色：${y(i.map(e=>e.name).join(`、`))}"><i class="fa-solid fa-link"></i> ${y(i[0].name)}${i.length>1?` +${i.length-1}`:``}</span>`:`<span class="st-wigm-diff is-done">独立世界书</span>`;return`
        <button type="button" class="st-wigm-row${n?` is-all`:``}" data-wigm-book="${y(e)}">
            <span class="st-wigm-box">${n?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-wi-nav-lamp${r?` is-on`:``}" title="${r?`全局已开启`:`未全局开启`}"></span>
            <span class="st-wigm-name">${y(e)}</span>
            ${a}
        </button>`}function tl(e,t=rt){if(!e||A.groupModalMode!==`pick-books`)return;let n=A.groupModalPickerBooks,r=A.groupModalRenderedCount;if(r>=n.length)return;let i=Math.min(n.length,r+t),a=R(),o=``;for(let e=r;e<i;e++)o+=el(n[e],a);e.insertAdjacentHTML(`beforeend`,o),A.groupModalRenderedCount=i}function nl(t=null){let n=A.groupModalEl;if(!n||!A.groupModalOpen||A.groupModalMode!==`pick-books`)return;let r=e(A.groupModalTargetGroupId),i=n.querySelector(`.st-wigm-sub`),a=n.querySelector(`[data-wigm="apply"]`),o=n.querySelector(`[data-wigm="pick-toggle-all"]`),s=A.groupModalPickerBooks,c=s.length>0&&s.every(e=>A.groupModalPickSet.has(e));if(i&&r&&(i.textContent=`「${r.name}」 · 已选 ${A.groupModalPickSet.size} 本`),a&&(a.disabled=!1,a.textContent=`保存分组（${A.groupModalPickSet.size} 本）`),o&&(o.textContent=c?`取消全选`:`全选(${s.length})`),t){let e=t.dataset.wigmBook,n=!!(e&&A.groupModalPickSet.has(e));t.classList.toggle(`is-all`,n);let r=t.querySelector(`.st-wigm-box`);r&&(r.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``);return}let l=n.querySelector(`.st-wigm-list`);if(l)for(let e of l.querySelectorAll(`.st-wigm-row[data-wigm-book]`)){let t=e.dataset.wigmBook,n=!!(t&&A.groupModalPickSet.has(t));if(e.classList.contains(`is-all`)!==n){e.classList.toggle(`is-all`,n);let t=e.querySelector(`.st-wigm-box`);t&&(t.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}}}function W(){let t=A.groupModalEl;if(!t||!A.groupModalOpen)return;let n=A.groupModalMode===`pick-books`;t.dataset.mode=A.groupModalMode;let r=t.querySelector(`.st-wigm-title`),i=t.querySelector(`.st-wigm-sub`),a=t.querySelector(`.st-wigm-create-row`),o=t.querySelector(`.st-wigm-pick-bar`),s=t.querySelector(`.st-wigm-search`),c=t.querySelector(`[data-wigm="apply"]`),l=t.querySelector(`.st-wigm-list`);if(!l)return;if(a&&(a.hidden=n),o&&(o.hidden=!n),n){let t=e(A.groupModalTargetGroupId);if(!t){lc();return}let n=R(),a=dc();A.groupModalPickerBooks=a,A.groupModalRenderedCount=0;let u=a.length>0&&a.every(e=>A.groupModalPickSet.has(e)),d=0;for(let e=0;e<A.books.length;e++)(n.get(A.books[e])?.length??0)>0&&(d+=1);if(r&&(r.textContent=`添加世界书到分组`),i&&(i.textContent=`「${t.name}」 · 已选 ${A.groupModalPickSet.size} 本`),s&&(s.placeholder=`搜索世界书名称或绑定角色…`),o&&(o.innerHTML=`
                <button type="button" class="st-wi-filter-pill${A.groupModalPickHideBound?` is-active`:``}" data-wigm="toggle-pick-hide-bound">
                    <i class="fa-solid fa-link-slash"></i>
                    <span>隐藏角色绑定${d>0?` (${d})`:``}</span>
                </button>
                <div class="st-wigm-pick-links">
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-toggle-all">${u?`取消全选`:`全选(${a.length})`}</button>
                    <button type="button" class="st-wi-link-btn" data-wigm="pick-clear">清空</button>
                </div>`),c&&(c.disabled=!1,c.textContent=`保存分组（${A.groupModalPickSet.size} 本）`),l.scrollTop=0,a.length===0){l.innerHTML=`<div class="st-wi-empty-sm">${A.books.length===0?`当前还没有世界书。`:A.groupModalPickHideBound?`没有匹配的独立世界书，可关闭上方「隐藏角色绑定」查看全部。`:`没有匹配的世界书。`}</div>`;return}l.innerHTML=``,tl(l,rt);return}let u=A.groupModalBooks,d=h(),f=A.groupModalQuery.trim().toLowerCase(),p=f?d.filter(e=>e.name.toLowerCase().includes(f)):d;if(r&&(r.textContent=`设置世界书分组`),i&&(i.textContent=u.length===1?`「${u[0]}」`:`已选 ${u.length} 本世界书`),s&&(s.placeholder=`搜索分组…`),c){let e=A.groupModalChanges.size;c.disabled=e===0,c.textContent=e>0?`应用更改（${e} 项）`:`应用更改`}l.innerHTML=p.length===0?`<div class="st-wi-empty-sm">${d.length===0?`还没有世界书分组，在上方输入名称回车即可新建并勾选。`:`没有匹配的分组。`}</div>`:p.map(e=>{let t=uc(e,u),n=A.groupModalChanges.get(e.id)||null,r=n===`add`?`all`:n===`remove`?`none`:t.state,i=n===`add`?`<span class="st-wigm-diff is-add">+ 加入分组</span>`:n===`remove`?`<span class="st-wigm-diff is-rm">- 移出分组</span>`:t.state===`partial`?`<span class="st-wigm-diff is-mix">${t.count}/${u.length} 已在</span>`:t.state===`all`?`<span class="st-wigm-diff is-done">已在组内</span>`:``;return`
                <button type="button" class="st-wigm-row${r===`all`?` is-all`:r===`partial`?` is-partial`:``}" data-wigm-gid="${y(e.id)}">
                    <span class="st-wigm-box">
                        ${r===`all`?`<i class="fa-solid fa-check"></i>`:r===`partial`?`<i class="fa-solid fa-minus"></i>`:``}
                    </span>
                    <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                    <span class="st-wigm-name">${y(e.name)}</span>
                    ${i}
                </button>`}).join(``)}function rl(){document.getElementById(T)?.remove();let t=document.createElement(`div`);t.id=T,t.className=`st-shell-root`,t.setAttribute(`aria-hidden`,`true`),t.innerHTML=`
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
        </div>`,document.body.appendChild(t),A.groupModalEl=t;let n=t.querySelector(`.st-wigm-new-in`),r=()=>{let e=String(n?.value??``).trim();if(!e)return;let t=l(e);t?.group&&(n.value=``,A.groupModalChanges.set(t.group.id,`add`),W())};n?.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),r())});let i=t.querySelector(`.st-wigm-search`);i?.addEventListener(`input`,()=>{A.groupModalQuery=i.value,window.clearTimeout(A.groupModalSearchTimer),A.groupModalQuery.trim()?A.groupModalSearchTimer=window.setTimeout(()=>{A.groupModalSearchTimer=0,W()},120):(A.groupModalSearchTimer=0,W())});let a=t.querySelector(`.st-wigm-list`);a?.addEventListener(`scroll`,()=>{A.groupModalMode===`pick-books`&&(A.groupModalRenderedCount>=A.groupModalPickerBooks.length||a.scrollTop+a.clientHeight>=a.scrollHeight-240&&tl(a,rt))},{passive:!0}),t.addEventListener(`click`,n=>{if(n.target===t)return lc();let i=n.target.closest(`[data-wigm]`)?.dataset.wigm;if(i===`close`)return lc();if(i===`create`)return r();if(i===`toggle-pick-hide-bound`){A.groupModalPickHideBound=!A.groupModalPickHideBound,W();return}if(i===`pick-toggle-all`){let e=A.groupModalPickerBooks.length>0?A.groupModalPickerBooks:dc();if(e.length>0&&e.every(e=>A.groupModalPickSet.has(e)))for(let t of e)A.groupModalPickSet.delete(t);else for(let t of e)A.groupModalPickSet.add(t);nl();return}if(i===`pick-clear`){A.groupModalPickSet.clear(),nl();return}if(i===`apply`){if(A.groupModalMode===`pick-books`){let t=A.groupModalTargetGroupId,n=e(t),r=m(t,[...A.groupModalPickSet]);lc(),r&&P(`success`,`已更新分组「${n?.name??``}」的书目`),$();return}let t=[],n=[];for(let[e,r]of A.groupModalChanges.entries())r===`add`?t.push(e):r===`remove`&&n.push(e);let r=u(A.groupModalBooks,{addGroupIds:t,removeGroupIds:n});lc(),r&&P(`success`,`世界书分组已更新`),$();return}let a=n.target.closest(`[data-wigm-book]`);if(a&&A.groupModalMode===`pick-books`){let e=a.dataset.wigmBook;e&&(A.groupModalPickSet.has(e)?A.groupModalPickSet.delete(e):A.groupModalPickSet.add(e),nl(a));return}let o=n.target.closest(`[data-wigm-gid]`);if(o){let t=o.dataset.wigmGid,n=e(t);if(!n)return;let r=uc(n,A.groupModalBooks),i=A.groupModalChanges.get(t)||null;i===`add`?r.state===`none`?A.groupModalChanges.delete(t):A.groupModalChanges.set(t,`remove`):i===`remove`?r.state===`all`?A.groupModalChanges.delete(t):A.groupModalChanges.set(t,`add`):r.state===`all`?A.groupModalChanges.set(t,`remove`):A.groupModalChanges.set(t,`add`),W()}})}function il(e){let t=e?.entries||{};for(let e=0;e<1e6;e++)if(!(e in t))return e;return Date.now()}function al(e,t){if(!A.selectedBook||!A.bookData?.entries)return;let n=[...new Set((t??[]).map(Number).filter(e=>Number.isFinite(e)&&!!A.bookData.entries[e]))];if(n.length===0)return;if(A.books.filter(e=>e!==A.selectedBook).length===0){P(`info`,`当前没有其他世界书，请先新建一本再操作`);return}A.transferModalEl||eu(),A.transferModalOpen=!0,A.transferMode=e===`move`?`move`:`copy`,A.transferUids=n,A.transferQuery=``,A.transferTargetBook=``,A.transferBusy=!1;let r=A.transferModalEl.querySelector(`.st-witm-search`);r&&(r.value=``),A.transferModalEl.classList.add(`is-open`),A.transferModalEl.setAttribute(`aria-hidden`,`false`),ul(),r?.focus()}function G(){A.transferModalEl&&(window.clearTimeout(A.transferSearchTimer),A.transferSearchTimer=0,A.transferModalOpen=!1,A.transferUids=[],A.transferCandidateBooks=[],A.transferRenderedCount=0,A.transferTargetBook=``,A.transferBusy=!1,A.transferModalEl.classList.remove(`is-open`),A.transferModalEl.setAttribute(`aria-hidden`,`true`))}function ol(){let e=R(),t=A.transferQuery.trim().toLowerCase();return A.books.filter(n=>n===A.selectedBook?!1:!t||[n,...(e.get(n)??[]).map(e=>e.name)].join(`
`).toLowerCase().includes(t)).sort((e,t)=>Number(A.globalActive.has(t))-Number(A.globalActive.has(e))||r.compare(e,t))}function sl(e,t){let n=e===A.transferTargetBook,r=A.globalActive.has(e),i=t.get(e)??[],a=i.length>0?`<span class="st-wigm-diff is-mix" title="绑定角色：${y(i.map(e=>e.name).join(`、`))}"><i class="fa-solid fa-link"></i> ${y(i[0].name)}${i.length>1?` +${i.length-1}`:``}</span>`:`<span class="st-wigm-diff is-done">独立书</span>`;return`
        <button type="button" class="st-wigm-row st-witm-row${n?` is-all`:``}" data-witm-book="${y(e)}">
            <span class="st-wigm-box st-witm-radio">${n?`<i class="fa-solid fa-check"></i>`:``}</span>
            <span class="st-wi-nav-lamp${r?` is-on`:``}" title="${r?`全局已开启`:`未全局开启`}"></span>
            <span class="st-wigm-name">${y(e)}</span>
            ${a}
        </button>`}function cl(e,t=rt){if(!e)return;let n=A.transferCandidateBooks,r=A.transferRenderedCount;if(r>=n.length)return;let i=Math.min(n.length,r+t),a=R(),o=``;for(let e=r;e<i;e++)o+=sl(n[e],a);e.insertAdjacentHTML(`beforeend`,o),A.transferRenderedCount=i}function ll(e=null){let t=A.transferModalEl;if(!t||!A.transferModalOpen)return;let n=A.transferMode===`move`,r=t.querySelector(`[data-witm="apply"]`);if(r){let e=A.transferTargetBook;r.disabled=A.transferBusy||!e,r.textContent=A.transferBusy?n?`正在移动…`:`正在复制…`:e?`${n?`移动到`:`复制到`}「${e}」`:`请选择目标世界书`}let i=t.querySelector(`.st-witm-list`);if(i){for(let t of i.querySelectorAll(`.st-witm-row.is-all`))if(t!==e){t.classList.remove(`is-all`);let e=t.querySelector(`.st-witm-radio`);e&&(e.innerHTML=``)}if(e){e.classList.add(`is-all`);let t=e.querySelector(`.st-witm-radio`);t&&(t.innerHTML=`<i class="fa-solid fa-check"></i>`)}}}function ul(){let e=A.transferModalEl;if(!e||!A.transferModalOpen)return;let t=A.transferMode===`move`,n=A.transferUids,r=e.querySelector(`.st-witm-ico`),i=e.querySelector(`.st-witm-title`),a=e.querySelector(`.st-witm-sub`),o=e.querySelector(`.st-witm-hint`),s=e.querySelector(`[data-witm="apply"]`),c=e.querySelector(`[data-witm="close-btn"]`),l=e.querySelector(`.st-witm-list`);if(!l)return;if(r&&(r.className=`fa-solid ${t?`fa-right-from-bracket`:`fa-file-export`} st-witm-ico`),i&&(i.textContent=t?`移动到其他世界书`:`复制到其他世界书`),a){if(n.length===1){let e=A.bookData?.entries?.[n[0]];a.textContent=e?`「${rn(e)}」`:`1 个条目`}else a.textContent=`已选 ${n.length} 个条目`}if(o&&(o.textContent=t?`移动后将从当前世界书移除原条目`:`复制后当前世界书中的原条目保持不变`),s){let e=A.transferTargetBook;s.disabled=A.transferBusy||!e,s.textContent=A.transferBusy?t?`正在移动…`:`正在复制…`:e?`${t?`移动到`:`复制到`}「${e}」`:`请选择目标世界书`}c&&(c.disabled=A.transferBusy);let u=ol();A.transferCandidateBooks=u,A.transferRenderedCount=0,l.scrollTop=0,u.length===0?l.innerHTML=`<div class="st-wi-empty-sm">${A.books.length<=1?`没有其他可选的世界书。`:`没有匹配的目标世界书。`}</div>`:(l.innerHTML=``,cl(l,rt))}async function dl(){if(A.transferBusy)return;let e=A.transferTargetBook,n=A.transferMode,r=[...A.transferUids];if(e&&e!==A.selectedBook&&r.length!==0&&A.bookData?.entries){A.transferBusy=!0,ul();try{A.saveTimer&&await H();let i=r.map(e=>({uid:e,data:A.bookData?.entries?.[e]})).filter(e=>!!e.data);if(i.length===0){G();return}let a=await k(),o=await a.loadWorldInfo(e),s=o&&typeof o==`object`?structuredClone(o):{entries:{}};s.entries&&typeof s.entries==`object`||(s.entries={});let c=sn(s.entries)+1,l=0;for(let t of i){let n=structuredClone(t.data);delete n.uid,n.displayIndex=c++;let r=null;if(typeof a.createWorldInfoEntry==`function`&&(r=a.createWorldInfoEntry(e,s)),r&&typeof r==`object`)Object.assign(r,n);else{let e=il(s);s.entries[e]={...n,uid:e}}l+=1}await a.saveWorldInfo(e,s,!0);try{a.reloadEditor?.(e,!1)}catch{}if(n===`move`){for(let e of i)typeof a.deleteWorldInfoEntry==`function`?await a.deleteWorldInfoEntry(A.bookData,e.uid,{silent:!0}):delete A.bookData.entries[e.uid],un(A.bookData,e.uid),A.selectedEntryUids.delete(e.uid);A.selectedUid!==null&&!A.bookData.entries[A.selectedUid]&&(A.selectedUid=nr(L(),t().wiSort)[0]?.uid??null,A.contentExpanded=cr()),A.selectedEntryUids.size===0&&(A.entrySelectMode=!1),await H(),X(),Z(),Q()}G(),P(`success`,`${n===`move`?`已移动`:`已复制`} ${l} 个条目到「${e}」`)}catch(e){N(`跨书传输条目失败:`,e),A.transferBusy=!1,ul(),P(`error`,`${n===`move`?`移动`:`复制`}条目失败，源条目未被改动`)}}}function eu(){document.getElementById(ne)?.remove();let e=document.createElement(`div`);e.id=ne,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),A.transferModalEl=e;let t=e.querySelector(`.st-witm-search`);t?.addEventListener(`input`,()=>{A.transferQuery=t.value,window.clearTimeout(A.transferSearchTimer),A.transferQuery.trim()?A.transferSearchTimer=window.setTimeout(()=>{A.transferSearchTimer=0,ul()},120):(A.transferSearchTimer=0,ul())});let n=e.querySelector(`.st-witm-list`);n?.addEventListener(`scroll`,()=>{A.transferRenderedCount>=A.transferCandidateBooks.length||n.scrollTop+n.clientHeight>=n.scrollHeight-240&&cl(n,rt)},{passive:!0}),e.addEventListener(`click`,t=>{if(A.transferBusy)return;if(t.target===e)return G();let n=t.target.closest(`[data-witm]`)?.dataset.witm;if(n===`close`||n===`close-btn`)return G();if(n===`apply`){dl();return}let r=t.target.closest(`[data-witm-book]`);if(r){let e=r.dataset.witmBook;e&&(A.transferTargetBook=e,ll(r))}})}function tu(){if(!A.selectedBook||!A.bookData?.entries)return;if(L().length===0){P(`info`,`当前世界书没有条目可设置顺序`);return}A.applyOrderModalEl||au(),A.applyOrderModalOpen=!0,A.applyOrderStart=100,A.applyOrderStep=1,A.applyOrderAsc=!1;let e=A.applyOrderModalEl,t=e.querySelector(`.st-wiao-start`),n=e.querySelector(`.st-wiao-step`),r=e.querySelector(`.st-wiao-asc`);t&&(t.value=String(A.applyOrderStart)),n&&(n.value=String(A.applyOrderStep)),r&&(r.checked=A.applyOrderAsc),e.classList.add(`is-open`),e.setAttribute(`aria-hidden`,`false`),ru(),t?.focus(),t?.select?.()}function nu(){A.applyOrderModalEl&&(A.applyOrderModalOpen=!1,A.applyOrderModalEl.classList.remove(`is-open`),A.applyOrderModalEl.setAttribute(`aria-hidden`,`true`))}function ru(){let e=A.applyOrderModalEl;if(!e||!A.applyOrderModalOpen)return;let n=t(),r=lt.find(e=>e.id===n.wiSort)??lt[0],i=!!n.wiGroupByPos,a=rr(n.wiSort,i),o=a.length,s=Number(A.applyOrderStart),c=Number(A.applyOrderStep),l=!!A.applyOrderAsc,u=Number.isFinite(s)&&s>=0&&Number.isFinite(c)&&c>=1,d=e.querySelector(`.st-wiao-sub`),f=e.querySelector(`.st-wiao-mode`),p=e.querySelector(`.st-wiao-warn`),m=e.querySelector(`.st-wiao-preview`),h=e.querySelector(`[data-wiao="apply"]`);if(d&&(d.textContent=`共 ${o} 条`),f&&(f.textContent=`当前排序：${r.label}${i?`（按位置分组顺序）`:``}`),h&&(h.disabled=!u||o===0),!u||o===0){p&&(p.hidden=!1,p.textContent=`请输入有效的起始值（≥ 0）与步长（≥ 1）。`),m&&(m.innerHTML=``);return}let g=l?s+(o-1)*c:s-(o-1)*c;if(p){if(!l&&g<0){let e=(o-1)*c;p.hidden=!1,p.innerHTML=`<i class="fa-solid fa-triangle-exclamation"></i><span>按当前设置，部分末尾条目的顺序值会降为 <strong>0</strong> 并产生重复。建议将起始值调至至少 <strong>${e}</strong>。</span>`}else p.hidden=!0,p.innerHTML=``}if(m){let e=e=>l?s+e*c:Math.max(s-e*c,0),t=[];if(o<=4)for(let e=0;e<o;e++)t.push(e);else t.push(0,1,-1,o-2,o-1);m.innerHTML=t.map(t=>{if(t===-1)return`<div class="st-wiao-prev-ellipsis">… 中间省略 ${o-4} 条 …</div>`;let n=a[t],r=F(n.order,100),i=e(t);return`
                    <div class="st-wiao-prev-row">
                        <span class="st-wiao-prev-idx">#${t+1}</span>
                        <span class="st-wiao-prev-name">${y(rn(n))}</span>
                        <span class="st-wiao-prev-val">${r} → <strong>${i}</strong></span>
                    </div>`}).join(``)}}async function iu(){if(!A.selectedBook||!A.bookData?.entries)return;let e=Number(A.applyOrderStart),n=Number(A.applyOrderStep),r=!!A.applyOrderAsc;if(!Number.isFinite(e)||e<0){P(`error`,`起始值必须是大于或等于 0 的数字`);return}if(!Number.isFinite(n)||n<1){P(`error`,`步长必须是大于或等于 1 的数字`);return}let i=t(),a=rr(i.wiSort,!!i.wiGroupByPos),o=0;a.forEach((t,i)=>{let a=r?e+i*n:Math.max(e-i*n,0);t.order!==a&&(t.order=a,I(A.bookData,t.uid,`order`,a),o+=1)}),nu(),o>0?(Z(),Q(),await H(),P(`success`,`已更新 ${o} 个条目的顺序 (Order)`)):P(`info`,`所有条目的顺序 (Order) 已是最新，无需修改`)}function au(){document.getElementById(E)?.remove();let e=document.createElement(`div`);e.id=E,e.className=`st-shell-root`,e.setAttribute(`aria-hidden`,`true`),e.innerHTML=`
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
        </div>`,document.body.appendChild(e),A.applyOrderModalEl=e;let t=e.querySelector(`.st-wiao-start`),n=e.querySelector(`.st-wiao-step`),r=e.querySelector(`.st-wiao-asc`);t?.addEventListener(`input`,()=>{A.applyOrderStart=t.value===``?NaN:Number(t.value),ru()}),n?.addEventListener(`input`,()=>{A.applyOrderStep=n.value===``?NaN:Number(n.value),ru()}),r?.addEventListener(`change`,()=>{A.applyOrderAsc=!!r.checked,ru()}),e.addEventListener(`click`,t=>{if(t.target===e)return nu();let n=t.target.closest(`[data-wiao]`)?.dataset.wiao;if(n===`close`)return nu();n===`apply`&&iu()})}function ou(){if(typeof A.entryDragCleanup==`function`){let e=A.entryDragCleanup;A.entryDragCleanup=null,e()}}function su(e){e&&e.addEventListener(`pointerdown`,n=>{if(n.pointerType===`mouse`&&n.button!==0)return;let r=n.target.closest(`.st-wi-edrag`);if(!r)return;let i=r.closest(`.st-wi-eitem`);if(!i)return;let a=Number(i.dataset.uid);if(!Number.isFinite(a)||!A.bookData?.entries?.[a])return;n.preventDefault(),ou();let o=A.entrySelectMode&&A.selectedEntryUids.has(a)?[...A.selectedEntryUids].filter(e=>!!A.bookData?.entries?.[e]):[a],s=new Set(o),c=!!t().wiGroupByPos,l=new Set(o.map(e=>er(A.bookData.entries[e]).key));if(c&&l.size>1){P(`info`,`按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序`);return}let u=c?[...l][0]:null,d=n.pointerId,f=n.clientX,p=n.clientY,m=f,h=p,g=!1,_=null,v=null,ee=null,b=null,x=!1,S=0,C=()=>{v&&(v.classList.remove(`is-drop-before`,`is-drop-after`),v=null),ee=null,b=null},w=(t,n)=>{let r=document.elementFromPoint(t,n)?.closest?.(`.st-wi-eitem`);if(!r||!e.contains(r)){C(),x=!1,_&&_.classList.remove(`is-blocked`);return}let i=Number(r.dataset.uid);if(!Number.isFinite(i)||s.has(i)){C(),x=!1,_&&_.classList.remove(`is-blocked`);return}if(c&&u){let e=A.bookData?.entries?.[i],t=e?er(e).key:null;if(t&&t!==u){C(),x=!0,_&&_.classList.add(`is-blocked`);return}}x=!1,_&&_.classList.remove(`is-blocked`);let a=r.getBoundingClientRect(),o=n>a.top+a.height/2?`after`:`before`;(v!==r||b!==o)&&(C(),v=r,ee=i,b=o,r.classList.add(o===`after`?`is-drop-after`:`is-drop-before`))},te=()=>{if(S=0,!g||!e.isConnected)return;let t=e.getBoundingClientRect(),n=0;h<t.top+44?n=-Math.max(4,Math.round((t.top+44-h)/44*14)):h>t.bottom-44&&(n=Math.max(4,Math.round((h-(t.bottom-44))/44*14))),n!==0&&(e.scrollTop+=n,w(m,h),S=window.requestAnimationFrame(te))},T=()=>{S&&(window.cancelAnimationFrame(S),S=0),window.removeEventListener(`pointermove`,E,!0),window.removeEventListener(`pointerup`,re,!0),window.removeEventListener(`pointercancel`,ie,!0),C(),_&&(_.remove(),_=null),document.body.classList.remove(`st-dragging-wi-entry`),e.querySelectorAll(`.st-wi-eitem.is-dragging`).forEach(e=>e.classList.remove(`is-dragging`)),A.entryDragCleanup===T&&(A.entryDragCleanup=null)},ne=()=>{g=!0,document.body.classList.add(`st-dragging-wi-entry`),e.querySelectorAll(`.st-wi-eitem`).forEach(e=>{s.has(Number(e.dataset.uid))&&e.classList.add(`is-dragging`)}),_=document.createElement(`div`),_.className=`st-wi-edrag-ghost`;let t=o.length>1?`拖动 ${o.length} 个条目`:rn(A.bookData.entries[a]);_.innerHTML=`<i class="fa-solid fa-grip-vertical"></i><span>${y(t)}</span>`,document.body.appendChild(_)},E=t=>{if(t.pointerId===d){if(m=t.clientX,h=t.clientY,!g){if(Math.hypot(m-f,h-p)<5)return;ne()}if(t.preventDefault(),_&&(_.style.transform=`translate3d(${Math.round(m+14)}px, ${Math.round(h-16)}px, 0)`),w(m,h),!S){let t=e.getBoundingClientRect();(h<t.top+44||h>t.bottom-44)&&(S=window.requestAnimationFrame(te))}}},re=e=>{if(e.pointerId!==d)return;let t=g,n=ee,r=b,i=x;T(),t&&(A.suppressEntryClickUntil=Date.now()+260,i?P(`info`,`按位置分组时仅支持同组内拖拽排序，关闭分组后可自由排序`):n!==null&&r&&ts(o,n,r))},ie=e=>{e.pointerId===d&&T()};A.entryDragCleanup=T,window.addEventListener(`pointermove`,E,{capture:!0,passive:!1}),window.addEventListener(`pointerup`,re,!0),window.addEventListener(`pointercancel`,ie,!0)})}function cu(){let e=A.els?.editor,t=e?.querySelector(`.st-wi-ed-scroll`),n=e?.querySelector(`.st-wi-content-wrap`),r=e?.querySelector(`.st-wi-textarea`),i=e?.querySelector(`.st-wi-expand-bar`),a=e?.querySelector(`[data-act="toggle-expand"]`);if(!n||!r)return;let o=t?.scrollTop??0,s=e?.scrollTop??0,c=typeof CSS<`u`&&typeof CSS.supports==`function`&&CSS.supports(`field-sizing`,`content`);n.classList.remove(`is-collapsed`);let l=getComputedStyle(r),u=(parseFloat(l.borderTopWidth)||0)+(parseFloat(l.borderBottomWidth)||0),d;c?(r.style.height=``,d=Math.max(180,Math.ceil(Math.max(r.offsetHeight,r.scrollHeight+u)))):(r.style.height=`0px`,d=Math.max(180,Math.ceil(r.scrollHeight+u+12)));let f=d>384,p=f&&!A.contentExpanded;if(n.classList.toggle(`is-long`,f),n.classList.toggle(`is-collapsed`,p),n.classList.toggle(`is-expanded`,f&&A.contentExpanded),p)r.style.height=`${se}px`;else if(c)r.style.height=``,r.scrollHeight-r.clientHeight>2&&(r.style.height=`${Math.ceil(r.scrollHeight+u+16)}px`);else{r.style.height=`${d}px`;let e=Math.ceil(r.scrollHeight+u+16);e>d&&(r.style.height=`${e}px`)}i&&(i.hidden=!p),a&&(a.hidden=!f,a.innerHTML=A.contentExpanded?`<i class="fa-solid fa-compress"></i> 收起长文`:`<i class="fa-solid fa-expand"></i> 展开全文`),t&&(t.scrollTop=o),e&&(e.scrollTop=s)}function K(){A.popOutsideHandler&&(document.removeEventListener(`pointerdown`,A.popOutsideHandler,!0),A.popOutsideHandler=null),A.popMenu?.anchor&&(A.popMenu.anchor.classList.remove(`is-pop-open`),A.popMenu.anchor.setAttribute(`aria-expanded`,`false`)),A.popMenu?.el&&A.popMenu.el.remove(),A.popMenu=null}function lu(e,t,{align:n=`end`}={}){if(!e||!t)return;let r=t.getBoundingClientRect(),i=window.innerWidth,a=window.innerHeight;e.style.left=`0px`,e.style.top=`0px`;let o=e.offsetWidth,s=e.offsetHeight,c=n===`start`?r.left:r.right-o;c=Math.max(8,Math.min(i-o-8,c));let l=r.bottom+6;if(l+s>a-8){let e=r.top-s-6;l=e>=8?e:Math.max(8,a-s-8)}e.style.left=`${Math.round(c)}px`,e.style.top=`${Math.round(l)}px`}function uu(){let e=t(),n=lt.some(t=>t.id===e.wiSort)?e.wiSort:`priority`,r=!!e.wiGroupByPos,i=[...A.els?.entryList?.querySelectorAll(`.st-wi-group`)??[]],a=i.length>1&&i.every(e=>e.classList.contains(`is-collapsed`));return`
        <div class="st-wi-pop-head">
            <span>筛选与排序</span>
            ${A.entryFilter!==`all`||A.posFilter!==`all`?`<button type="button" class="st-wi-link-btn" data-wipop="reset-entry-filter">重置</button>`:``}
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">条目状态</span>
            <div class="st-wi-pop-pills">
                ${[{id:`all`,label:`全部`},{id:`enabled`,label:`开启`},{id:`constant`,label:`蓝灯`},{id:`keyword`,label:`绿灯`},{id:`vectorized`,label:`紫灯`},{id:`disabled`,label:`未开`}].map(e=>`<button type="button" class="st-wi-pop-pill${A.entryFilter===e.id?` is-active`:``}" data-wipop="set-ef" data-val="${e.id}">${e.label}</button>`).join(``)}
            </div>
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">注入位置</span>
            <select class="st-wi-pop-sel" data-wipop-change="pos">
                ${ut.map(e=>`<option value="${e.id}"${A.posFilter===e.id?` selected`:``}>${e.label}</option>`).join(``)}
            </select>
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">排序方式</span>
            <select class="st-wi-pop-sel" data-wipop-change="sort">
                ${lt.map(e=>`<option value="${e.id}"${n===e.id?` selected`:``}>${r?`组内 · `:``}${e.label}</option>`).join(``)}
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
                   </button>`:``}`}function du(){let e=window.innerWidth<=le,t=A.hubFilter===`bound`,n=typeof A.onBindEmbeddedWorlds==`function`;return e?`
        <button type="button" class="st-wi-pop-item${A.bookSelectMode?` is-active`:``}" data-wipop="toggle-book-select">
            <i class="fa-regular fa-square-check"></i>
            <span>${A.bookSelectMode?`退出多选`:`多选世界书`}</span>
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
        <button type="button" class="st-wi-pop-item${A.hideBound&&!t?` is-active`:``}" data-wipop="toggle-hide-bound"${t?` disabled`:``}>
            <i class="fa-solid fa-link-slash"></i>
            <span>隐藏角色绑定</span>
            ${A.hideBound&&!t?`<i class="fa-solid fa-check st-wi-pop-chk"></i>`:``}
        </button>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">排序方式</span>
            <div class="st-wi-pop-pills">
                ${ct.map(e=>`<button type="button" class="st-wi-pop-pill${A.bookSort===e.id?` is-active`:``}" data-wipop="set-book-sort" data-val="${e.id}">${e.label}</button>`).join(``)}
            </div>
        </div>
        <div class="st-wi-pop-sec">
            <span class="st-wi-pop-label">展示方式</span>
            <div class="st-wi-pop-pills is-cols-2">
                <button type="button" class="st-wi-pop-pill${A.bookView===`grid`?` is-active`:``}" data-wipop="set-book-view" data-val="grid">
                    <i class="fa-solid fa-table-cells-large"></i> 卡片
                </button>
                <button type="button" class="st-wi-pop-pill${A.bookView===`list`?` is-active`:``}" data-wipop="set-book-view" data-val="list">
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
            </button>`}function ed(e){let t=R().get(e)??[];return t.length===0?`<div class="st-wi-pop-empty">未绑定角色卡</div>`:`
        <div class="st-wi-pop-head">
            <span>关联角色 (${t.length})</span>
        </div>
        <div class="st-wi-pop-chars">
            ${t.map(e=>{let t=e.thumb||(e.ch?g(e.ch):``),n=t?`<img class="st-wi-bchar-av" src="${y(t)}" alt="" loading="lazy" decoding="async" draggable="false">`:`<i class="fa-solid fa-user"></i>`;return`<button type="button" class="st-wi-pop-item" data-wipop="open-char" data-char-idx="${e.idx}">
                                ${n}
                                <span>${y(e.name)}</span>
                                ${e.isAux?`<em class="st-wi-bchar-aux">辅</em>`:``}
                            </button>`}).join(``)}
        </div>`}function td(t){let n=e(t);if(!n)return``;let r=ni(n),i=w(n);return`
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
                   </button>`}`}function nd(n,r,a=null,{align:o=`end`,wide:s=!1}={}){if(!A.els?.studio||!r)return;if(A.popMenu&&A.popMenu.type===n&&A.popMenu.anchor===r){K();return}K();let c=``;if(n===`hub-more`?c=du():n===`book-more`?c=function(t){let n=A.hubFilter===`group`?e(A.hubGroupId):null,r=!!n;return`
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
        </button>`}(a):n===`book-chars`?c=ed(a):n===`group-more`?c=td(a):n===`entries-more`?c=function(){let e=window.innerWidth<=le,t=A.selectedBook;return e?`
        <button type="button" class="st-wi-pop-item${A.entrySelectMode?` is-active`:``}" data-wipop="toggle-entry-select">
            <i class="fa-regular fa-square-check"></i>
            <span>${A.entrySelectMode?`退出多选`:`多选条目`}</span>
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
            </button>`}():n===`entries-filter`?c=uu():n===`editor-more`&&(c=`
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
        </button>`),!c)return;let l=document.createElement(`div`);l.className=`st-wi-pop-menu${s?` is-wide`:``}`,l.setAttribute(`role`,`menu`),l.dataset.popType=n,l.innerHTML=c,A.els.studio.appendChild(l),r.classList.add(`is-pop-open`),r.setAttribute(`aria-expanded`,`true`),lu(l,r,{align:o});let u=()=>{A.popMenu&&A.popMenu.el===l&&(n===`entries-filter`?l.innerHTML=uu():n===`hub-more`&&(l.innerHTML=du()),lu(l,r,{align:o}))};l.addEventListener(`change`,e=>{let t=e.target;if(!(t instanceof HTMLSelectElement))return;let n=t.dataset.wipopChange;n===`pos`?(A.posFilter=t.value,A.els?.posSelect&&(A.els.posSelect.value=A.posFilter),Z({resetScroll:!0}),u()):n===`sort`&&(i(`wiSort`,t.value),Z({resetScroll:!0}),u())}),l.addEventListener(`click`,n=>{n.stopPropagation();let r=n.target.closest(`[data-wipop]`);if(!r||r.disabled)return;let a=r.dataset.wipop;if(a===`set-ef`)A.entryFilter=r.dataset.val||`all`,Z({resetScroll:!0}),u();else if(a===`reset-entry-filter`)A.entryFilter=`all`,A.posFilter=`all`,A.els?.posSelect&&(A.els.posSelect.value=`all`),Z({resetScroll:!0}),u();else if(a===`toggle-group`)i(`wiGroupByPos`,!t().wiGroupByPos),Z(),u();else if(a===`toggle-all-groups`){let e=[...A.els?.entryList?.querySelectorAll(`.st-wi-group`)??[]],t=e.map(e=>e.dataset.wiGroup).filter(Boolean),n=t.length>0&&t.every(e=>A.collapsedGroups.has(e));for(let t of e){let e=t.dataset.wiGroup;e&&(n?(A.collapsedGroups.delete(e),t.classList.remove(`is-collapsed`)):(A.collapsedGroups.add(e),t.classList.add(`is-collapsed`)))}n&&M.active&&op(D),dp(),u()}else if(a===`toggle-hide-bound`)A.hideBound=!A.hideBound,i(`wiHideBound`,A.hideBound),J(),u();else if(a===`set-book-sort`){let e=r.dataset.val||`name_asc`;A.bookSort=e,i(`wiBookSort`,e),J(),u()}else if(a===`set-book-view`){let e=r.dataset.val===`list`?`list`:`grid`;A.bookView=e,i(`wiBookView`,e),J(),u()}else if(K(),a===`toggle-book-select`)A.bookSelectMode?ds():us();else if(a===`import-book`)A.onOpenBatchImport?.();else if(a===`bind-embedded-worlds`)A.onBindEmbeddedWorlds?.();else if(a===`legacy-wi`)A.onOpenLegacy?.();else if(a===`assign-book-groups`)sc([r.dataset.book]);else if(a===`remove-book-group`){let t=r.dataset.book,n=r.dataset.groupId;if(t&&n){let r=e(n);_(n,[t])>0&&P(`success`,`已将「${t}」移出分组「${r?.name??``}」`),Y()}}else a===`rename-one-book`?oo(r.dataset.book):a===`dup-one-book`?co(r.dataset.book,{openAfter:!1}):a===`export-one-book`?oa([r.dataset.book]):a===`delete-one-book`?sa([r.dataset.book]):a===`open-char`?A.onOpenCharDetail?.(Number(r.dataset.charIdx)):a===`pick-group-books`?cc(r.dataset.groupId):a===`group-open-all`?si(r.dataset.groupId,!0):a===`group-close-all`?si(r.dataset.groupId,!1):a===`rename-group`?io(r.dataset.groupId):a===`toggle-hub-group-color`?(A.hubGroupColorOpen=!A.hubGroupColorOpen,sd()):a===`delete-group`?ao([r.dataset.groupId]):a===`toggle-entry-select`?A.entrySelectMode?ac():ic():a===`backfill-memos`?es():a===`apply-order`?tu():a===`refresh-book`?uo():a===`rename-book`?so():a===`dup-book`?lo():a===`export-book`?oa([A.selectedBook]):a===`del-book`?sa([A.selectedBook]):a===`copy-entry-to-book`?al(`copy`,[A.selectedUid]):a===`move-entry-to-book`?al(`move`,[A.selectedUid]):a===`dup-entry`?rs():a===`del-entry`&&is()}),A.popMenu={type:n,el:l,anchor:r,payload:a},A.popOutsideHandler=e=>{l.contains(e.target)||r.contains(e.target)||K()},document.addEventListener(`pointerdown`,A.popOutsideHandler,!0)}function rd(){let e=h(),t=new Set(A.books),n=R(),r=or(e),i=new Map;for(let n=0;n<e.length;n++){let r=e[n];i.set(r.id,ni(r,t))}return{groups:e,bookSet:t,boundMap:n,bookGroupsMap:r,groupStatsMap:i}}function q(e=null){let t=A.els;if(!t)return;let n=e?.boundMap||R(),r=e?.groups||h(),i=e?.bookSet||new Set(A.books),a=e?.groupStatsMap||null,o=new Set(r.map(e=>e.id));for(let e of[...A.selectedGroupIds])o.has(e)||A.selectedGroupIds.delete(e);let s=new Set;for(let e=0;e<r.length;e++){let t=r[e].books;for(let e=0;e<t.length;e++)s.add(t[e])}let c=A.books.length,l=0,u=0,d=0;for(let e=0;e<A.books.length;e++){let t=A.books[e];A.globalActive.has(t)&&(l+=1),(n.get(t)?.length??0)>0&&(u+=1),s.has(t)||(d+=1)}let f=e=>a?.get(e.id)||ni(e,i);t.studio.classList.toggle(`is-wi-group-selecting`,A.groupSelectMode);let p=A.draggingBooks.length,m=p>1?`+ 入组 ${p} 本`:`+ 加入`,g=p>1?`开启 ${p} 本`:`全局开启`,_=`
        <div class="st-wi-glist-group">
            <button type="button" class="st-wi-nav-item${A.hubFilter===`all`?` is-active`:``}" data-hub-filter="all">
                <i class="fa-solid fa-book-atlas st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">全部世界书</span>
                <span class="st-wi-nav-cnt">${c}</span>
            </button>
            <button type="button" class="st-wi-nav-item${A.hubFilter===`active`?` is-active`:``}" data-hub-filter="active" data-drop-wi-global="1">
                <span class="st-wi-nav-lamp${l>0?` is-on`:``}"></span>
                <span class="st-wi-nav-name">已全局开启</span>
                <span class="st-wi-drop-badge">${g}</span>
                <span class="st-wi-nav-cnt${l>0?` is-on`:``}">${l}</span>
            </button>
            <button type="button" class="st-wi-nav-item${A.hubFilter===`bound`?` is-active`:``}" data-hub-filter="bound">
                <i class="fa-solid fa-link st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">角色已绑定</span>
                <span class="st-wi-nav-cnt">${u}</span>
            </button>
            <button type="button" class="st-wi-nav-item${A.hubFilter===`ungrouped`?` is-active`:``}" data-hub-filter="ungrouped">
                <i class="fa-regular fa-folder st-wi-nav-ico"></i>
                <span class="st-wi-nav-name">未分组</span>
                <span class="st-wi-nav-cnt">${d}</span>
            </button>
        </div>

        <div class="st-wi-groups-zone">
            <div class="st-wi-zone-head">
                <span class="st-wi-zone-label">${A.groupSelectMode?`已选 ${A.selectedGroupIds.size} 个`:`世界书分组`}</span>
                <div class="st-wi-zone-ops">
                    <button type="button" class="st-wi-head-pill st-wi-gselect-btn${A.groupSelectMode?` is-active`:``}" data-act="toggle-group-select" title="${A.groupSelectMode?`退出分组多选`:`多选分组`}">
                        <i class="fa-regular fa-square-check"></i><span>${A.groupSelectMode?`退出`:`多选`}</span>
                    </button>
                    <button type="button" class="st-wi-head-pill" data-act="new-group" data-drop-wi-create-group="1" title="新建分组">
                        <i class="fa-solid fa-plus"></i><span>新建</span>
                    </button>
                </div>
            </div>
            <div class="st-wi-drag-tip"><i class="fa-solid fa-folder-plus"></i> ${p>1?`拖到下方分组加入 ${p} 本世界书`:`拖到下方分组或「新建」入组`}</div>`;if(r.length>0){_+=`<div class="st-wi-glist-group">`;for(let e of r){let t=A.hubFilter===`group`&&A.hubGroupId===e.id,n=A.groupSelectMode&&A.selectedGroupIds.has(e.id),r=f(e),i=r.status===`all`?`分组「${e.name}」已全部开启（${r.activeCount}/${r.total}），点击全部关闭`:`分组「${e.name}」已开启 ${r.activeCount}/${r.total}，点击全部开启`,a=r.total===0?`<span class="st-wi-gstat is-empty" title="此分组暂未添加世界书">空</span>
                       <button type="button" class="st-wi-gadd-btn" data-act="pick-group-books" data-group-id="${y(e.id)}" title="向分组「${y(e.name)}」添加世界书">
                           <i class="fa-solid fa-plus"></i>
                       </button>`:`<span class="st-wi-gstat${r.activeCount>0?` is-on`:``}" title="已开启 ${r.activeCount} / 共 ${r.total} 本">${r.activeCount}/${r.total}</span>
                       <button type="button" class="st-wi-gswitch is-${r.status}" data-act="toggle-group-global" data-group-id="${y(e.id)}" title="${y(i)}">
                           <span></span>
                       </button>`;_+=`
                <div class="st-wi-gitem${t?` is-active`:``}${n?` is-selected`:``}" role="button" tabindex="0" draggable="true" data-hub-group="${y(e.id)}" data-drop-wi-group="${y(e.id)}" data-drop-wi-group-order="${y(e.id)}" title="${y(e.name)}">
                    <span class="st-wi-chkbox st-wi-gchk${n?` is-checked`:``}" aria-hidden="true">${n?`<i class="fa-solid fa-check"></i>`:``}</span>
                    <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                    <span class="st-wi-nav-name">${y(e.name)}</span>
                    <span class="st-wi-drop-badge">${m}</span>
                    ${a}
                </div>`}_+=`</div>`}else _+=`
            <button type="button" class="st-wi-drop-empty" data-act="new-group" data-drop-wi-create-group="1">
                <i class="fa-solid fa-plus"></i>
                <span>还没有分组，点击新建或拖入世界书创建</span>
            </button>`;if(_+=`</div>`,t.groupScroll.innerHTML=_,t.mobGbtnDot){let e=r.some(e=>f(e).activeCount>0);t.mobGbtnDot.hidden=!e}if(t.mobChips){let e=[`<button type="button" class="st-wi-mchip${A.hubFilter===`all`?` is-active`:``}" data-hub-filter="all">全部 (${c})</button>`,`<button type="button" class="st-wi-mchip${A.hubFilter===`active`?` is-active`:``}" data-hub-filter="active">${l>0?`<span class="st-wi-nav-lamp is-on"></span>`:``}已开启 (${l})</button>`,`<button type="button" class="st-wi-mchip${A.hubFilter===`ungrouped`?` is-active`:``}" data-hub-filter="ungrouped">未分组 (${d})</button>`,`<button type="button" class="st-wi-mchip${A.hubFilter===`bound`?` is-active`:``}" data-hub-filter="bound">角色绑定 (${u})</button>`];for(let t of r){let n=A.hubFilter===`group`&&A.hubGroupId===t.id,r=f(t).total;e.push(`<button type="button" class="st-wi-mchip${n?` is-active`:``}" data-hub-group="${y(t.id)}">
                    <span class="st-wi-gdot-color"${t.color?` style="background:${y(t.color)}"`:``}></span>
                    <span>${y(t.name)} (${r})</span>
                </button>`)}t.mobChips.innerHTML=e.join(``)}id(r),ad(r)}function id(e=h()){let t=A.els?.presetBar;if(t){if(e.length===0){if(A.groupGuideDismissed||A.books.length===0){t.hidden=!0,t.className=`st-wi-preset-bar`,t.innerHTML=``;return}t.hidden=!1,t.className=`st-wi-preset-bar is-guide`,t.innerHTML=`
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
            </div>`}else t.hidden=!0,t.className=`st-wi-preset-bar`,t.innerHTML=``}}function ad(e=h()){let t=A.els?.groupBatchBar;if(!t)return;let n=A.groupSelectMode||A.draggingGroupIds.length>0;if(t.hidden=!n,!n)return;let r=A.selectedGroupIds.size,i=e.length>0&&e.every(e=>A.selectedGroupIds.has(e.id)),a=A.groupBatchColorOpen&&r>0?`<div class="st-wi-gpalette">
                   ${x.map(e=>`<button type="button" class="st-wi-gswatch" data-gbar-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
                   <button type="button" class="st-wi-gclear-color" data-gbar-color="">清除颜色</button>
               </div>`:``;t.innerHTML=`
        ${A.draggingGroupIds.length>0?`<div class="st-wi-drop-trash" data-drop-delete-wi="groups">
                   <i class="fa-solid fa-trash-can"></i>
                   <span>拖到此处删除 ${A.draggingGroupIds.length} 个分组</span>
               </div>`:``}
        ${a}
        ${A.groupSelectMode?`<div class="st-wi-gbar-top">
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
                       <button type="button" class="st-wi-mini-btn${A.groupBatchColorOpen?` is-active`:``}" data-gbar="color"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-palette"></i><span>改色</span>
                       </button>
                       <button type="button" class="st-wi-mini-btn is-danger" data-gbar="delete"${r===0?` disabled`:``}>
                           <i class="fa-solid fa-trash-can"></i><span>删组</span>
                       </button>
                   </div>`:``}`}function od(e=null){let t=A.els?.activeStrip;if(!t)return;let n=e?.bookSet||new Set(A.books),r=0;for(let e=0;e<A.books.length;e++)A.globalActive.has(A.books[e])&&(r+=1);let i=A.lastClosedGlobalBooks.filter(e=>n.has(e)),a=e?.groups||h(),o=e?.groupStatsMap||null,s=0;for(let e=0;e<a.length;e++){let t=a[e];(o?.get(t.id)||ni(t,n)).activeCount>0&&(s+=1)}let c=A.hubFilter===`active`&&!A.hubGroupId;r===0&&i.length===0?(t.hidden=!0,t.innerHTML=``):(t.hidden=!1,r===0?(t.classList.add(`is-empty`),t.innerHTML=`
            <span class="st-wi-active-note">已关闭全部全局世界书</span>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-undo-btn" data-act="undo-close-global">
                <i class="fa-solid fa-rotate-left"></i> 撤销关闭（${i.length} 本）
            </button>`):(t.classList.remove(`is-empty`),t.innerHTML=`
        <button type="button" class="st-wi-active-jump is-on${c?` is-current`:``}" data-hub-filter="active" title="查看已全局开启的世界书">
            <span class="st-wi-nav-lamp is-on"></span>
            <span class="st-wi-active-label">已开启 <strong>${r}</strong> 本<span class="st-wi-active-sub">全局世界书</span></span>
            <span class="st-wi-active-hint">${s>0?`含 ${s} 个开启分组 · `:``}点击查看</span>
            <i class="fa-solid fa-chevron-right st-wi-active-arrow" aria-hidden="true"></i>
        </button>
        <button type="button" class="st-btn st-btn-ghost st-btn-xs st-wi-clear-global-btn" data-act="close-all-global" title="关闭全部全局世界书">
            <i class="fa-solid fa-power-off"></i><span>全关</span>
        </button>`))}function sd(t=null){let n=A.els?.groupBanner;if(!n)return;if(A.hubFilter!==`group`||!A.hubGroupId){n.hidden=!0,n.innerHTML=``;return}let r=e(A.hubGroupId);if(!r){n.hidden=!0,n.innerHTML=``;return}let i=t?.groupStatsMap?.get(r.id)||ni(r,t?.bookSet||new Set(A.books)),a=w(r),o=i.status===`all`?`已全部开启（${i.activeCount}/${i.total}），点击全部关闭`:`已开启 ${i.activeCount}/${i.total}，点击全部开启`;n.hidden=!1,n.innerHTML=`
        <div class="st-wi-gb-main">
            <div class="st-wi-gb-info">
                <span class="st-wi-gdot-color is-lg"${r.color?` style="background:${y(r.color)}"`:``}></span>
                <span class="st-wi-gb-name">${y(r.name)}</span>
                <span class="st-wi-gb-stat"><strong>${i.activeCount}</strong>/${i.total} 已开</span>
            </div>
            <div class="st-wi-gb-mob-ops">
                ${i.total>0?`<button type="button" class="st-wi-gswitch is-${i.status}" data-act="toggle-group-global" data-group-id="${y(r.id)}" title="${y(o)}"><span></span></button>`:``}
                <button type="button" class="st-icon-btn st-wi-gb-more-btn" data-act="open-group-more" data-group-id="${y(r.id)}" title="分组操作" aria-expanded="false">
                    <i class="fa-solid fa-ellipsis"></i>
                </button>
            </div>
            <div class="st-wi-gb-ops">
                <button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="pick-group-books" data-group-id="${y(r.id)}" title="从书库勾选世界书加入或移出此分组">
                    <i class="fa-solid fa-plus"></i> 添加 / 管理书目
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-open-all" data-group-id="${y(r.id)}"${i.total===0||i.status===`all`?` disabled`:``}>
                    <i class="fa-solid fa-toggle-on"></i> 本组全开
                </button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="group-close-all" data-group-id="${y(r.id)}"${i.activeCount===0?` disabled`:``}>
                    <i class="fa-solid fa-toggle-off"></i> 本组全关
                </button>
                ${a?``:`<button type="button" class="st-icon-btn" data-act="rename-group" data-group-id="${y(r.id)}" title="重命名此分组">
                               <i class="fa-solid fa-pen"></i>
                           </button>`}
                <button type="button" class="st-icon-btn${A.hubGroupColorOpen?` is-active`:``}" data-act="toggle-hub-group-color" title="更改分组颜色">
                    <i class="fa-solid fa-palette"></i>
                </button>
                ${a?`<span class="st-icon-btn" title="自动备份分组不可删除" aria-label="自动备份分组不可删除"><i class="fa-solid fa-lock"></i></span>`:`<button type="button" class="st-icon-btn st-wi-del-btn" data-act="delete-group" data-group-id="${y(r.id)}" title="删除此分组（不删世界书）">
                               <i class="fa-regular fa-trash-can"></i>
                           </button>`}
            </div>
        </div>
        ${A.hubGroupColorOpen?`<div class="st-wi-gb-palette">
                       ${x.map(e=>`<button type="button" class="st-wi-gswatch${r.color===e?` is-active`:``}" data-hub-group-color="${e}" style="background:${e}" title="选择颜色"></button>`).join(``)}
                       <button type="button" class="st-wi-gclear-color" data-hub-group-color="">清除颜色</button>
                   </div>`:``}`}function cd(e){return e?(e.thumb===void 0&&(e.thumb=e.ch?g(e.ch):``),e.thumb):``}function ld(e,t,n,{deferImg:r=!1}={}){let i=[];if(t.length===1){let e=t[0],n=cd(e),a=n?r?`<img class="st-wi-bchar-av" data-src="${y(n)}" alt="" decoding="async" draggable="false">`:`<img class="st-wi-bchar-av" src="${y(n)}" alt="" decoding="async" draggable="false">`:`<i class="fa-solid fa-link"></i>`;i.push(`<button type="button" class="st-wi-bcard-char" data-char-idx="${e.idx}" title="${e.isAux?`附加世界书 · `:`角色主世界书 · `}点击查看角色「${y(e.name)}」">
                ${a}
                <span>${y(e.name)}</span>
                ${e.isAux?`<em class="st-wi-bchar-aux">辅</em>`:``}
            </button>`)}else if(t.length>1){let n=t[0],a=cd(n),o=a?r?`<img class="st-wi-bchar-av" data-src="${y(a)}" alt="" decoding="async" draggable="false">`:`<img class="st-wi-bchar-av" src="${y(a)}" alt="" decoding="async" draggable="false">`:`<i class="fa-solid fa-link"></i>`;i.push(`<button type="button" class="st-wi-bcard-char" data-act="open-book-chars" data-book="${y(e)}" title="共绑定 ${t.length} 个角色，点击查看列表" aria-expanded="false">
                ${o}
                <span>${y(n.name)}</span>
                <em class="st-wi-bchar-more">+${t.length-1}</em>
            </button>`)}return n.chatBook&&n.chatBook===e&&i.push(`<span class="st-wi-bspecial-tag" title="当前对话绑定世界书"><i class="fa-regular fa-comments"></i> 当前对话</span>`),n.personaBook&&n.personaBook===e&&i.push(`<span class="st-wi-bspecial-tag" title="当前用户设定绑定世界书"><i class="fa-regular fa-user"></i> 用户设定</span>`),i.length===0&&i.push(`<span class="st-wi-bcard-standalone" title="未绑定角色卡的独立世界书">独立</span>`),i.join(``)}function ud(e,{max:t=3}={}){if(!e||e.length===0)return``;let n=e.slice(0,t),r=e.length-n.length,i=n.map(e=>`<button type="button" class="st-wi-bcard-grp" data-hub-group="${y(e.id)}" title="筛选分组「${y(e.name)}」">
                      <span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>
                      <span>${y(e.name)}</span>
                  </button>`).join(``);return r>0?`${i}<span class="st-wi-bcard-more">+${r}</span>`:i}function dd(e,t,n,r){let i=[];if(t.length===1?i.push(`<span class="st-wi-brow-sub-item"><i class="fa-solid fa-link"></i> ${y(t[0].name)}</span>`):t.length>1?i.push(`<span class="st-wi-brow-sub-item"><i class="fa-solid fa-link"></i> ${t.length} 个角色</span>`):r.chatBook===e?i.push(`<span class="st-wi-brow-sub-item">当前对话</span>`):r.personaBook===e?i.push(`<span class="st-wi-brow-sub-item">用户设定</span>`):i.push(`<span class="st-wi-brow-sub-item">独立</span>`),n.length>0){let e=n[0];i.push(`<span class="st-wi-brow-sub-item"><span class="st-wi-gdot-color"${e.color?` style="background:${y(e.color)}"`:``}></span>${y(e.name)}${n.length>1?` +${n.length-1}`:``}</span>`)}return i.join(`<span class="st-wi-brow-sub-dot">·</span>`)}function ef(){let e=A.els?.bookTrashDock;if(!e)return;let t=A.draggingBooks.length;if(e.hidden=t===0,t===0){e.classList.remove(`is-drop-over`);return}let n=t===1?`松手删除世界书「${A.draggingBooks[0]}」（需确认）`:`松手删除已拖动的 ${t} 本世界书（需确认）`;e.innerHTML=`
        <span class="st-wi-trash-dock-ico"><i class="fa-solid fa-trash-can"></i></span>
        <span class="st-wi-trash-dock-txt">${y(n)}</span>`}function tf(e){e&&(e.style.paddingTop=``,e.style.paddingBottom=``,e.style.gridTemplateColumns=``)}function nf(e){return j.tpl||(j.tpl=document.createElement(`template`)),j.tpl.innerHTML=e,j.tpl.content}function rf(){window.clearTimeout(j.fastScrollIdleTimer),j.fastScrollIdleTimer=0,j.isFastScrolling=!1;let e=A.els?.bookGrid;if(!e)return;let t=e.querySelectorAll(`img.st-wi-bchar-av[data-src]`);for(let e=0;e<t.length;e++){let n=t[e],r=n.getAttribute(`data-src`);r&&n.setAttribute(`src`,r),n.removeAttribute(`data-src`)}}function af(e,{boundMap:t,bookGroupsMap:n,special:r,isList:i,isMob:a,deferImg:o=!1}){let s=A.globalActive.has(e),c=A.bookSelectMode&&A.selectedBooks.has(e),l=n.get(e)??[],u=t.get(e)??[];if(i){if(a){let t=dd(e,u,l,r);return`
                <article class="st-wi-bcard is-list-row${s?` is-global-on`:``}${c?` is-selected`:``}" data-book="${y(e)}" draggable="true">
                    <span class="st-wi-chkbox st-wi-bchk${c?` is-checked`:``}" aria-hidden="true">${c?`<i class="fa-solid fa-check"></i>`:``}</span>
                    <div class="st-wi-brow-main">
                        <div class="st-wi-bcard-title" title="${y(e)}">${y(e)}</div>
                        <div class="st-wi-brow-mob-sub">${t}</div>
                    </div>
                    <div class="st-wi-brow-right">
                        <label class="st-wi-switch st-wi-bcard-sw" title="${s?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`}">
                            <input type="checkbox" data-act="toggle-global-chk" data-book="${y(e)}"${s?` checked`:``}>
                            <span></span>
                        </label>
                        <button type="button" class="st-icon-btn st-wi-bcard-more-btn" data-act="open-book-menu" data-book="${y(e)}" title="更多操作" aria-expanded="false">
                            <i class="fa-solid fa-ellipsis"></i>
                        </button>
                    </div>
                </article>`}let t=ud(l,{max:2}),n=ld(e,u,r,{deferImg:o});return`
            <article class="st-wi-bcard is-list-row${s?` is-global-on`:``}${c?` is-selected`:``}" data-book="${y(e)}" draggable="true">
                <span class="st-wi-chkbox st-wi-bchk${c?` is-checked`:``}" aria-hidden="true">${c?`<i class="fa-solid fa-check"></i>`:``}</span>
                <div class="st-wi-brow-main">
                    <div class="st-wi-bcard-title" title="${y(e)}">${y(e)}</div>
                    <div class="st-wi-brow-meta">
                        ${n}
                        ${t}
                    </div>
                </div>
                <div class="st-wi-brow-right">
                    <label class="st-wi-switch st-wi-bcard-sw" title="${s?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`}">
                        <input type="checkbox" data-act="toggle-global-chk" data-book="${y(e)}"${s?` checked`:``}>
                        <span></span>
                    </label>
                    <button type="button" class="st-icon-btn st-wi-bcard-more-btn" data-act="open-book-menu" data-book="${y(e)}" title="更多操作" aria-expanded="false">
                        <i class="fa-solid fa-ellipsis"></i>
                    </button>
                </div>
            </article>`}let d=ud(l,{max:3}),f=ld(e,u,r,{deferImg:o});return`
        <article class="st-wi-bcard${s?` is-global-on`:``}${c?` is-selected`:``}" data-book="${y(e)}" draggable="true">
            <div class="st-wi-bcard-top">
                <span class="st-wi-chkbox st-wi-bchk${c?` is-checked`:``}" aria-hidden="true">${c?`<i class="fa-solid fa-check"></i>`:``}</span>
                <div class="st-wi-bcard-title" title="${y(e)}">${y(e)}</div>
                <label class="st-wi-switch st-wi-bcard-sw" title="${s?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`}">
                    <input type="checkbox" data-act="toggle-global-chk" data-book="${y(e)}"${s?` checked`:``}>
                    <span></span>
                </label>
                <button type="button" class="st-icon-btn st-wi-bcard-more-btn" data-act="open-book-menu" data-book="${y(e)}" title="更多操作" aria-expanded="false">
                    <i class="fa-solid fa-ellipsis"></i>
                </button>
            </div>
            <div class="st-wi-bcard-meta">
                ${f}
                ${d}
            </div>
        </article>`}function of(e,t,{isMob:n,deferImg:r=!1}={}){let i=j.books,a=j.view===`list`,o={boundMap:j.boundMap,bookGroupsMap:j.bookGroupsMap,special:j.special,isList:a,isMob:n,deferImg:r},s=``;for(let n=e;n<t;n++)s+=af(i[n],o);return s}function sf(){let e=A.els,n=e.bookGrid,r=e.hubScroll,i=window.innerWidth<=le,a=j.view===`list`,o=j.metaLines,s=n.clientWidth||Math.max(240,(r?.clientWidth||window.innerWidth)-(i?20:36)),c=Math.max(240,r?.clientHeight||window.innerHeight||640),l=i?8:12,u=a?6:i?8:12,d=i||a?1:Math.max(1,Math.floor((s+l)/(268+l))),f=Math.ceil(j.books.length/d),p=t(),m=`${j.view}|${i?`m`:`d`}|${d}|${o}|${p.skin||``}|${p.uiScale||``}`,h=j.strideCache.get(m),g=h||0;return g||(g=a?(i?60:46)+u:(i?o===1?78:102:o===1?82:108)+u),{isMob:i,isList:a,cols:d,rowGap:u,viewportH:c,totalRows:f,layoutKey:m,rowStride:Math.max(40,g),hasMeasuredStride:!!h}}function cf(e,t,n){let r=e.children;if(!r||r.length===0)return 0;if(r.length>t){let e=r[t].offsetTop-r[0].offsetTop;if(Number.isFinite(e)&&e>20)return e}let i=r[0].getBoundingClientRect();return Number.isFinite(i.height)&&i.height>20?i.height+n:0}function lf({forceFull:e=!1}={}){if(!j.active||!A.els)return;let{bookGrid:t,hubScroll:n}=A.els,r=j.books;if(!t||!n||r.length===0)return;let i=sf(),a=j.cols,o=i.layoutKey!==j.layoutKey;if(o&&!e&&j.lastRenderedSeq===j.renderSeq&&a!==i.cols&&n.scrollTop>0){let e=Math.min(r.length-1,j.lastStartIdx+a),t=Math.floor(e/i.cols);n.scrollTop=Math.max(0,t*i.rowStride)}j.cols=i.cols,j.totalRows=i.totalRows,j.rowStride=i.rowStride,j.layoutKey=i.layoutKey,i.isList?t.style.gridTemplateColumns=``:t.style.gridTemplateColumns=`repeat(${i.cols}, minmax(0, 1fr))`;let s=n.scrollTop,c=Math.floor(Math.max(0,s)/i.rowStride),l=Math.max(1,Math.ceil(i.viewportH/i.rowStride)),u=Math.min(i.totalRows,c+l),d=j.scrollDir<0?et:de,f=j.scrollDir>=0?et:de,p=Math.max(0,Math.min(i.totalRows-1,c-d)),m=Math.max(p+1,Math.min(i.totalRows,u+f)),h=p*i.cols,g=Math.min(r.length,m*i.cols),_=!e&&!o&&j.lastRenderedSeq===j.renderSeq&&h<j.lastEndIdx&&g>j.lastStartIdx;if(_&&h===j.lastStartIdx&&g===j.lastEndIdx)return;let v=p*i.rowStride,y=Math.max(0,i.totalRows-m)*i.rowStride;if(_){let e=j.lastStartIdx,n=j.lastEndIdx,r=Math.max(e,h),a=Math.min(n,g);for(let n=e;n<r;n++)t.firstElementChild?.remove();for(let e=a;e<n;e++)t.lastElementChild?.remove();if(h<r){let e=of(h,r,{isMob:i.isMob,deferImg:j.isFastScrolling});t.prepend(nf(e))}if(a<g){let e=of(a,g,{isMob:i.isMob,deferImg:j.isFastScrolling});t.append(nf(e))}}else t.innerHTML=of(h,g,{isMob:i.isMob,deferImg:j.isFastScrolling});if(t.style.paddingTop=`${v}px`,t.style.paddingBottom=`${y}px`,j.lastRenderedSeq=j.renderSeq,j.lastStartIdx=h,j.lastEndIdx=g,!i.hasMeasuredStride&&t.children.length>0){let e=cf(t,i.cols,i.rowGap);e>20&&(j.strideCache.set(i.layoutKey,e),j.rowStride=e,Math.abs(e-i.rowStride)>=.5&&(t.style.paddingTop=`${p*e}px`,t.style.paddingBottom=`${Math.max(0,i.totalRows-m)*e}px`))}}function uf(){let e=A.els?.hubScroll;if(!e||!j.active)return;let t=e.scrollTop,n=performance.now(),r=t-j.lastScrollTop,i=Math.max(1,n-j.lastScrollAt),a=i<250?Math.abs(r)/i*1e3:0;Math.abs(r)>=2&&(j.scrollDir=r>0?1:-1),j.lastScrollTop=t,j.lastScrollAt=n,a>tt?(j.isFastScrolling=!0,window.clearTimeout(j.fastScrollIdleTimer),j.fastScrollIdleTimer=window.setTimeout(rf,nt)):j.isFastScrolling&&(a<=2e3?rf():(window.clearTimeout(j.fastScrollIdleTimer),j.fastScrollIdleTimer=window.setTimeout(rf,nt))),lf({forceFull:!1})}function df(e=null){let t=A.els;if(!t)return;let n=Array.isArray(e)&&e.length>0?new Set(e):null;if(t.bookGrid){let e=t.bookGrid.children;for(let t=0;t<e.length;t++){let r=e[t],i=r.dataset?.book;if(!i||n&&!n.has(i))continue;let a=A.globalActive.has(i);r.classList.toggle(`is-global-on`,a);let o=r.querySelector(`input[data-act="toggle-global-chk"]`);if(o){o.checked!==a&&(o.checked=a);let e=o.closest(`.st-wi-switch`);e&&(e.title=a?`已全局开启（点击关闭）`:`未全局开启（点击全局开启）`)}}}let r=rd();q(r),sd(r),od(r)}function J({shared:t=null,preserveScroll:n=!1}={}){let r=A.els;if(!r)return;let i=t?.boundMap||R(),a=function(){let e=f();return{chatBook:String(e?.chatMetadata?.world_info??``).trim(),personaBook:String(e?.powerUserSettings?.persona_description_lorebook??``).trim()}}(),o=t?.groups||h(),s=t?.bookGroupsMap||or(o),c=ri({boundMap:i,groups:o,bookGroupsMap:s});A.lastVisibleBooks=c;let l=Number(c.hiddenBoundCount)||0,u=A.hubFilter===`group`?e(A.hubGroupId):null,d=A.bookView===`list`,p=window.innerWidth<=le,m=o.length>0?2:1,g={all:`全部世界书`,active:`已全局开启`,bound:`角色已绑定`,ungrouped:`未分组世界书`,group:u?.name??`世界书分组`};if(r.hubTitle.textContent=g[A.hubFilter]??`世界书`,r.hubCount.textContent=l>0?`${c.length} 本（已隐藏 ${l} 本角色绑定）`:`${c.length} 本`,r.bookSortSelect&&(r.bookSortSelect.value=A.bookSort),r.hideBoundBtn){let e=A.hubFilter===`bound`;r.hideBoundBtn.classList.toggle(`is-active`,A.hideBound&&!e),r.hideBoundBtn.disabled=e,r.hideBoundBtn.title=e?`当前正在查看「角色已绑定」视图`:A.hideBound?`已隐藏绑定角色卡的世界书，点击显示全部`:`隐藏已绑定角色卡的世界书，仅显示独立世界书`;let t=A.hideBound&&!e&&l>0?`<em class="st-wi-hb-cnt">${l}</em>`:``;r.hideBoundBtn.innerHTML=`<i class="fa-solid fa-link-slash"></i><span>隐藏角色绑定</span>${t}`}for(let e of r.bookViewBtns??[])e.classList.toggle(`is-active`,e.dataset.wiView===A.bookView);if(r.studio.classList.toggle(`is-wi-book-selecting`,A.bookSelectMode),r.bookGrid.dataset.bookView=A.bookView,r.bookGrid.dataset.metaLines=String(m),r.bookSelectBtn&&(r.bookSelectBtn.classList.toggle(`is-active`,A.bookSelectMode),r.bookSelectBtn.innerHTML=A.bookSelectMode?`<i class="fa-solid fa-check-double"></i><span>退出多选</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),sd(t),od(t),window.clearTimeout(j.fastScrollIdleTimer),j.fastScrollIdleTimer=0,j.isFastScrolling=!1,c.length===0){j.active=!1,j.books=[],tf(r.bookGrid),r.hubScroll&&(r.hubScroll.scrollTop=0);let e=A.hubFilter===`group`&&!!u&&!A.bookQuery.trim(),t=l>0&&A.hideBound&&A.hubFilter!==`bound`,n=A.books.length===0?`还没有世界书`:t?`当前视图的 ${l} 本世界书均已绑定角色卡`:A.hubFilter===`active`?`当前没有全局开启的世界书`:e?`分组「${u.name}」还没有世界书`:`没有匹配的世界书`,i=A.books.length===0?`点击右上角「新建」或「导入」添加世界书。`:t?`已开启「隐藏角色绑定」，关闭后即可查看全部世界书。`:e?`点击下方按钮从书库选择世界书加入此分组。`:`换个搜索词，或在左侧切换其他分组查看。`,a=e?`<button type="button" class="st-btn st-btn-primary st-wi-empty-cta" data-act="pick-group-books" data-group-id="${y(u.id)}">
                   <i class="fa-solid fa-plus"></i> 从书库选择世界书加入「${y(u.name)}」
               </button>`:t?`<button type="button" class="st-btn st-btn-ghost st-wi-empty-cta" data-act="toggle-hide-bound">
                     <i class="fa-solid fa-eye"></i> 显示已绑定角色的世界书
                 </button>`:``;r.bookGrid.innerHTML=`
            <div class="st-wi-hub-empty">
                <i class="fa-solid fa-book-atlas"></i>
                <div class="st-wi-hub-empty-t">${n}</div>
                <div class="st-wi-hub-empty-d">${i}</div>
                ${a}
            </div>`}else if(c.length>=ue)j.active=!0,j.books=c,j.boundMap=i,j.bookGroupsMap=s,j.special=a,j.view=A.bookView,j.metaLines=m,j.renderSeq+=1,!n&&r.hubScroll&&(r.hubScroll.scrollTop=0,j.lastScrollTop=0),lf({forceFull:!0});else{j.active=!1,j.books=c,tf(r.bookGrid),!n&&r.hubScroll&&(r.hubScroll.scrollTop=0);let e={boundMap:i,bookGroupsMap:s,special:a,isList:d,isMob:p,deferImg:!1};r.bookGrid.innerHTML=c.map(t=>af(t,e)).join(``)}ep(c)}function ep(e=A.lastVisibleBooks){ef();let t=A.els?.bookBatchBar,n=A.els?.mobSelHead;if(!t)return;let r=A.bookSelectMode;if(t.hidden=!r,n&&(n.hidden=!r),!r)return;let i=new Set(A.books),a=0;for(let e of A.selectedBooks)i.has(e)&&(a+=1);let o=e.length>0&&e.every(e=>A.selectedBooks.has(e)),s=A.hubFilter===`group`&&!!A.hubGroupId;n&&(n.innerHTML=`
            <div class="st-wi-msel-left">
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="exit">完成</button>
                <span class="st-wi-msel-cnt">已选 <strong>${a}</strong> 本</span>
            </div>
            <div class="st-wi-msel-right">
                <button type="button" class="st-wi-link-btn" data-bbar="select-all">${o?`取消全选`:`全选(${e.length})`}</button>
                <button type="button" class="st-wi-link-btn" data-bbar="invert">反选</button>
            </div>`),t.innerHTML=`
        <div class="st-wi-bbar-left">
            <span class="st-wi-bbar-badge">
                <i class="fa-solid fa-check-double"></i>
                已选 <strong>${a}</strong> 本
            </span>
            <button type="button" class="st-wi-link-btn" data-bbar="select-all">${o?`取消全选`:`全选(${e.length})`}</button>
            <button type="button" class="st-wi-link-btn" data-bbar="invert">反选</button>
            ${a>0?`<button type="button" class="st-wi-link-btn" data-bbar="clear">清空</button>`:``}
            <span class="st-wi-bbar-hint"><i class="fa-solid fa-up-down-left-right"></i> 可拖动世界书到左侧分组、已开启列表或上方删除区</span>
        </div>
        <div class="st-wi-bbar-ops">
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-on"${a===0?` disabled`:``}>
                <i class="fa-solid fa-toggle-on"></i><span>开启</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="global-off"${a===0?` disabled`:``}>
                <i class="fa-solid fa-toggle-off"></i><span>关闭</span>
            </button>
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="groups"${a===0?` disabled`:``}>
                <i class="fa-solid fa-folder-tree"></i><span>分组</span>
            </button>
            ${s?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="remove-cur-group"${a===0?` disabled`:``}>
                           <i class="fa-solid fa-folder-minus"></i><span>移出</span>
                       </button>`:``}
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-bbar="export"${a===0?` disabled`:``}>
                <i class="fa-solid fa-download"></i><span>导出</span>
            </button>
            <button type="button" class="st-btn st-btn-danger st-btn-xs" data-bbar="delete"${a===0?` disabled`:``}>
                <i class="fa-solid fa-trash-can"></i><span>删除${a>0?`(${a})`:``}</span>
            </button>
            <button type="button" class="st-btn st-btn-primary st-btn-xs st-wi-bbar-done" data-bbar="exit">完成</button>
        </div>`}function Y({preserveScroll:e=!1}={}){let t=rd();q(t),J({shared:t,preserveScroll:e})}function tp(){let e=A.els?.edMobBar;if(!e)return;let t=A.selectedBook,n=!!t&&A.globalActive.has(t),r=L().length;if(A.mobEdPane===`editor`){let t=A.selectedUid===null?null:A.bookData?.entries?.[A.selectedUid],n=t?!t.disable:!1,r=A.saveStatus===`saving`?`保存中…`:A.saveStatus===`dirty`?`未保存`:A.saveStatus===`error`?`保存失败`:`已保存`;e.innerHTML=`
            <div class="st-wi-mob-bar-left">
                <button type="button" class="st-icon-btn st-wi-mob-nav-back" data-act="back-entries" title="返回条目列表" aria-label="返回条目列表">
                    <i class="fa-solid fa-arrow-left"></i>
                </button>
                <span class="st-wi-mob-bar-title">编辑条目</span>
                <span class="st-wi-mob-save-status" data-state="${A.saveStatus}">${r}</span>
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
            </div>`}else if(A.entrySelectMode){let t=z().map(e=>Number(e.uid)),n=t.length>0&&t.every(e=>A.selectedEntryUids.has(e));e.innerHTML=`
            <div class="st-wi-mob-bar-left">
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-ebar="exit">完成</button>
                <span class="st-wi-msel-cnt">已选 <strong>${A.selectedEntryUids.size}</strong> 条</span>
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
        </div>`}function X(){let e=A.els?.edBanner;if(!e)return;let t=A.selectedBook,n=!!t&&A.globalActive.has(t),r=L().length,i=t?c(t):[],a=t?R().get(t)??[]:[];e.innerHTML=`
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
        </div>`,tp()}function np(e,{ensureRendered:t=!1}={}){let n=A.els?.entryList;if(!n||e==null)return null;let r=Number(e);if(!Number.isFinite(r))return null;let i=n.querySelector(`.st-wi-eitem[data-uid="${r}"]`);return!i&&t&&M.active&&(cp(r),i=n.querySelector(`.st-wi-eitem[data-uid="${r}"]`)),i}function rp(){M.active=!1,M.grouped=!1,M.flatItems=[],M.flatRendered=0,M.groups=[],M.groupCursor=0,M.itemCursor=0}function ip(e,t){let n=A.els?.entryList;if(!n||!e||e.rendered>=e.items.length||t<=0)return 0;let r=n.querySelector(`.st-wi-group[data-wi-group="${CSS.escape(e.key)}"] > .st-wi-group-body`);if(!r)return 0;let i=e.rendered,a=Math.min(e.items.length,i+t),o={sortId:M.sortId,isCustomSort:M.isCustomSort},s=``;for(let t=i;t<a;t++)s+=cm(e.items[t],o);return r.insertAdjacentHTML(`beforeend`,s),e.rendered=a,a-i}function ap(){if(!M.active)return!1;if(!M.grouped)return M.flatRendered<M.flatItems.length;for(let e=0;e<M.groups.length;e++){let t=M.groups[e];if(!A.collapsedGroups.has(t.key)&&t.rendered<t.items.length)return!0}return!1}function op(e=D){let t=A.els?.entryList;if(!t||!M.active||e<=0)return 0;if(!M.grouped){let n=M.flatRendered;if(n>=M.flatItems.length)return M.active=!1,0;let r=Math.min(M.flatItems.length,n+e),i={sortId:M.sortId,isCustomSort:M.isCustomSort},a=``;for(let e=n;e<r;e++)a+=cm(M.flatItems[e],i);return t.insertAdjacentHTML(`beforeend`,a),M.flatRendered=r,r>=M.flatItems.length&&(M.active=!1),r-n}let n=e,r=0;for(let e=0;e<M.groups.length&&n>0;e++){let t=M.groups[e];if(A.collapsedGroups.has(t.key)||t.rendered>=t.items.length)continue;let i=ip(t,n);r+=i,n-=i}return M.groups.every(e=>e.rendered>=e.items.length)&&(M.active=!1),r}function sp(e){if(!M.active||!M.grouped)return;let t=M.groups.find(t=>t.key===e);!t||t.rendered>=t.items.length||(t.rendered===0&&ip(t,D),M.groups.every(e=>e.rendered>=e.items.length)&&(M.active=!1))}function cp(e){if(!M.active)return;let t=Number(e);if(Number.isFinite(t)){if(M.grouped)for(let e=0;e<M.groups.length;e++){let n=M.groups[e],r=n.items.findIndex(e=>Number(e.uid)===t);if(r>=0){r>=n.rendered&&ip(n,r-n.rendered+24),M.groups.every(e=>e.rendered>=e.items.length)&&(M.active=!1);return}}else{let e=M.flatItems.findIndex(e=>Number(e.uid)===t);if(e<0||e<M.flatRendered)return;op(e-M.flatRendered+24)}}}function lp(){let e=A.els?.entryList;e&&M.active&&ap()&&e.scrollTop+e.clientHeight>=e.scrollHeight-360&&op(D)}function up(){A.entryMeasureRaf&&(window.cancelAnimationFrame(A.entryMeasureRaf),A.entryMeasureRaf=0)}function dp(){let e=A.els;if(!e?.collapseGroupsBtn||!e.entryList)return;if(!t().wiGroupByPos){e.collapseGroupsBtn.hidden=!0;return}let n=[...e.entryList.querySelectorAll(`.st-wi-group`)];if(n.length<=1){e.collapseGroupsBtn.hidden=!0;return}let r=n.every(e=>e.classList.contains(`is-collapsed`));e.collapseGroupsBtn.hidden=!1,e.collapseGroupsBtn.title=r?`展开全部位置分组`:`折叠全部位置分组`,e.collapseGroupsBtn.innerHTML=r?`<i class="fa-solid fa-angles-down"></i>`:`<i class="fa-solid fa-angles-up"></i>`}function em(){A.entryMeasureRaf=0;let e=A.els?.entryList;if(!e||!e.isConnected||e.clientHeight<=0)return;let t=e.getBoundingClientRect();if(t.height<=0||t.width<=0)return;let n=null;if(e.scrollTop<=4&&(n=e.querySelector(`.st-wi-group:not(.is-collapsed) .st-wi-eitem, :scope > .st-wi-eitem`)),!n)for(let r of e.querySelectorAll(`.st-wi-eitem`)){if(r.closest(`.st-wi-group.is-collapsed`))continue;let e=r.getBoundingClientRect();if(e.height>0&&e.bottom>t.top&&e.top<t.bottom){n=r;break}}if(!n)return;let r=getComputedStyle(n),i=(parseFloat(r.paddingTop)||0)+(parseFloat(r.paddingBottom)||0),a=(parseFloat(r.borderTopWidth)||0)+(parseFloat(r.borderBottomWidth)||0),o=n.getBoundingClientRect().height-i-a;if(Number.isFinite(o)&&o>=20&&o<=180){let t=Math.round(o*100)/100;Math.abs(t-A.entryMeasuredContentH)>=.5&&(A.entryMeasuredContentH=t,e.style.setProperty(`--st-wi-eitem-ch`,`${t}px`))}}function tm(e){let t=A.els?.entryList;if(!t)return null;let n=e==null?null:Number(e),r=n!==null&&Number.isFinite(n);for(let e of t.querySelectorAll(`.st-wi-eitem.is-active`))r&&Number(e.dataset.uid)===n||e.classList.remove(`is-active`);if(!r)return null;let i=np(n,{ensureRendered:!0});return i?(i.classList.add(`is-active`),i):(Z(),np(n,{ensureRendered:!0}))}function nm(e){let t=np(e,{ensureRendered:!0});if(!t)return;let n=t.closest(`.st-wi-group.is-collapsed`);if(n){let e=n.dataset.wiGroup;e&&A.collapsedGroups.delete(e),n.classList.remove(`is-collapsed`),dp()}t.scrollIntoView?.({block:`nearest`,behavior:`auto`})}function rm(e){if(!e)return()=>{};let t=t=>{if(!(A.layer===`editor`&&window.innerWidth>le&&A.els?.entryList?.isConnected)||A.entrySelectMode||A.entryDragCleanup||A.delModalOpen||A.groupModalOpen||A.transferModalOpen||A.applyOrderModalOpen||document.querySelector(`dialog[open], .popup[open]`))return;let n=t.target;if(n instanceof HTMLElement&&n.closest(`input, textarea, select, [contenteditable="true"]`)||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey||t.key!==`ArrowDown`&&t.key!==`ArrowUp`)return;let r=[...e.querySelectorAll(`.st-wi-eitem`)].filter(e=>!e.closest(`.st-wi-group.is-collapsed`));if(r.length===0)return;t.preventDefault();let i=r.findIndex(e=>Number(e.dataset.uid)===A.selectedUid),a=t.key===`ArrowDown`&&M.active&&i>=r.length-3&&op(D)>0?[...e.querySelectorAll(`.st-wi-eitem`)].filter(e=>!e.closest(`.st-wi-group.is-collapsed`)):r,o;o=i<0?t.key===`ArrowDown`?0:a.length-1:t.key===`ArrowDown`?Math.min(a.length-1,i+1):Math.max(0,i-1);let s=Number(a[o]?.dataset.uid);Number.isFinite(s)&&s!==A.selectedUid&&(A.selectedUid=s,A.contentExpanded=cr(),tm(s),nm(s),Q(),A.mobEdPane=`editor`,ui())};return e.addEventListener(`keydown`,t),()=>{e.removeEventListener(`keydown`,t)}}function im(){let e=A.els;if(e){if(e.studio.classList.toggle(`is-wi-entry-selecting`,A.entrySelectMode),e.entrySelectBtn&&(e.entrySelectBtn.classList.toggle(`is-active`,A.entrySelectMode),e.entrySelectBtn.innerHTML=A.entrySelectMode?`<i class="fa-solid fa-check-double"></i><span>退出</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`),e.entryList)for(let t of e.entryList.querySelectorAll(`.st-wi-eitem`)){let e=Number(t.dataset.uid),n=A.entrySelectMode&&A.selectedEntryUids.has(e);if(n!==t.classList.contains(`is-selected`)){t.classList.toggle(`is-selected`,n);let e=t.querySelector(`.st-wi-echk`);e&&(e.classList.toggle(`is-checked`,n),e.innerHTML=n?`<i class="fa-solid fa-check"></i>`:``)}}lm(A.entrySelectMode?z():[]),tp()}}function am(e,t){if(!t)return e.map(e=>Number(e.uid));let n=new Map;for(let t of e){let e=er(t);n.has(e.key)||n.set(e.key,{...e,items:[]}),n.get(e.key).items.push(t)}let r=[...n.values()].sort((e,t)=>e.rank-t.rank),i=[];for(let e of r)for(let t of e.items)i.push(Number(t.uid));return i}function om(e,{sortId:t=`priority`}={}){let n=Number(e.uid),r=(e.key??[]).filter(Boolean).slice(0,3),i=String(e.content??``).length,a=F(e.probability,100),o=e.useProbability!==!1&&a<100||t===`prob_asc`||t===`prob_desc`,s=t===`uid_asc`||t===`uid_desc`;return`
                <span class="st-wi-epos">${y(an(e))}</span>
                ${o?`<span class="st-wi-emeta" title="触发概率">${a}%</span>`:``}
                ${s?`<span class="st-wi-emeta" title="条目 UID">UID ${n}</span>`:``}
                <span class="st-wi-elen">${i}字</span>
                ${r.length>0?`<span class="st-wi-ekey-inline">${y(r.join(` · `))}</span>`:``}`}function sm(e){let n=A.els;if(!n?.entryList||!A.selectedBook||A.loadingBook)return!1;let r=Number(e),i=Number.isFinite(r)?A.bookData?.entries?.[r]:null;if(!i)return Z(),!1;let a=np(r),o=t(),s=lt.some(e=>e.id===o.wiSort)?o.wiSort:`priority`,c=!!o.wiGroupByPos,l=s===`custom`,u=L(),d=z(),f=am(d,c),p=[...n.entryList.querySelectorAll(`.st-wi-eitem`)],m=f.indexOf(r),h=M.active&&p.length<=f.length&&m<p.length;if(!a||m<0||!h&&p.length!==f.length||c&&(a.closest(`.st-wi-group`)?.dataset.wiGroup??``)!==er(i).key)return Z(),!1;let g=p.indexOf(a);if(g!==m)return Z(),!1;let _=g>0?Number(p[g-1].dataset.uid):null,v=g<p.length-1?Number(p[g+1].dataset.uid):null,y=m>0?f[m-1]:null,ee=m<f.length-1?f[m+1]:null;if(_!==y||v!==ee)return Z(),!1;let b=r===A.selectedUid,x=A.entrySelectMode&&A.selectedEntryUids.has(r),S=ln(i),C=F(i.order,100),w=`${S.label}${i.disable?`（未开启）`:``} · 点击切换触发方式`,te=l?`拖动调整顺序`:`拖动调整顺序（将切换为自定义排序）`;a.classList.toggle(`is-active`,b),a.classList.toggle(`is-selected`,x),a.classList.toggle(`is-disabled`,!!i.disable);let T=a.querySelector(`.st-wi-echk`);T&&(T.classList.toggle(`is-checked`,x),T.innerHTML=x?`<i class="fa-solid fa-check"></i>`:``);let ne=a.querySelector(`.st-wi-edrag`);ne&&(ne.classList.toggle(`is-prominent`,l),ne.title=te);let E=a.querySelector(`.st-wi-lamp-btn`);if(E){E.title=w;let e=E.querySelector(`.st-wi-lamp`);e&&(e.className=`st-wi-lamp ${S.lampClass}`)}let re=a.querySelector(`.st-wi-ename`);re&&(re.textContent=rn(i));let ie=a.querySelector(`.st-wi-eorder`);ie&&(ie.title=`顺序 (Order) #${C}`,ie.textContent=`#${C}`);let ae=a.querySelector(`input[data-act="toggle-entry"]`);if(ae){let e=!i.disable;ae.checked!==e&&(ae.checked=e);let t=ae.closest(`.st-wi-switch`);t&&(t.title=i.disable?`点击开启`:`点击关闭`)}let oe=a.querySelector(`.st-wi-eitem-sub`);return oe&&(oe.innerHTML=om(i,{sortId:s})),n.entryCount&&(n.entryCount.textContent=`${d.length} / ${u.length}`),!0}function cm(e,{sortId:t=`priority`,isCustomSort:n=!1}={}){let r=Number(e.uid),i=r===A.selectedUid,a=A.entrySelectMode&&A.selectedEntryUids.has(r),o=ln(e),s=F(e.order,100),c=`${o.label}${e.disable?`（未开启）`:``} · 点击切换触发方式`,l=n?`拖动调整顺序`:`拖动调整顺序（将切换为自定义排序）`;return`
        <div class="st-wi-eitem${i?` is-active`:``}${a?` is-selected`:``}${e.disable?` is-disabled`:``}" data-uid="${r}">
            <div class="st-wi-eitem-top">
                <span class="st-wi-chkbox st-wi-echk${a?` is-checked`:``}" aria-hidden="true">${a?`<i class="fa-solid fa-check"></i>`:``}</span>
                <span class="st-wi-edrag${n?` is-prominent`:``}" title="${l}" aria-label="拖动排序"><i class="fa-solid fa-grip-vertical"></i></span>
                <button type="button" class="st-wi-lamp-btn" data-act="cycle-entry-strategy" data-uid="${r}" title="${c}">
                    <span class="st-wi-lamp ${o.lampClass}"></span>
                </button>
                <span class="st-wi-ename">${y(rn(e))}</span>
                <span class="st-wi-eorder" title="顺序 (Order) #${s}">#${s}</span>
                <label class="st-wi-switch" title="${e.disable?`点击开启`:`点击关闭`}">
                    <input type="checkbox" data-act="toggle-entry" data-uid="${r}"${e.disable?``:` checked`}>
                    <span></span>
                </label>
            </div>
            <div class="st-wi-eitem-sub">${om(e,{sortId:t})}
            </div>
        </div>`}function lm(e){let t=A.els?.entryBatchBar;if(!t||(t.hidden=!A.entrySelectMode,!A.entrySelectMode))return;let n=A.selectedEntryUids.size,r=e.map(e=>Number(e.uid)),i=r.length>0&&r.every(e=>A.selectedEntryUids.has(e));t.innerHTML=`
        ${A.entryBatchPosOpen&&n>0?`<div class="st-wi-ebpos-panel">
                   <div class="st-wi-ebpos-grid">
                       <label>
                           <span>注入位置</span>
                           <select class="st-wi-ebpos-pos">
                               <option value="">不修改</option>
                               ${it.map(e=>`<option value="${e.value}">${e.label}</option>`).join(``)}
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
                               ${at.map(e=>`<option value="${e.value}">${e.short}</option>`).join(``)}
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
            <button type="button" class="st-wi-mini-btn${A.entryBatchPosOpen?` is-active`:``}" data-ebar="pos"${n===0?` disabled`:``}>位置/深度</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="copy-to-book"${n===0?` disabled`:``} title="复制到其他世界书">复制到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="move-to-book"${n===0?` disabled`:``} title="移动到其他世界书">移动到…</button>
            <button type="button" class="st-wi-mini-btn" data-ebar="duplicate"${n===0?` disabled`:``} title="在本书内复制">复制</button>
            <button type="button" class="st-wi-mini-btn is-danger" data-ebar="delete"${n===0?` disabled`:``}>删除</button>
        </div>`}function um(e){let t=A.els?.sortSelect;if(!t)return;let n=e?`组内 · `:``;for(let e of t.options){let t=lt.find(t=>t.id===e.value);if(t){let r=`${n}${t.label}`;e.textContent!==r&&(e.textContent=r)}}t.title=e?`排序仅作用于各位置分组内部`:`条目排序方式`}function Z({resetScroll:e=!1}={}){let n=A.els;if(!n)return;let r=e?0:n.entryList.scrollTop,i=t(),a=lt.some(e=>e.id===i.wiSort)?i.wiSort:`priority`,o=!!i.wiGroupByPos,s=a===`custom`;um(o),n.sortSelect.value=a,n.groupToggle.classList.toggle(`is-active`,o),n.groupToggle.title=o?`当前按注入位置分组，点击切换为列表显示`:`按注入位置分组显示`,n.studio.classList.toggle(`is-wi-entry-selecting`,A.entrySelectMode),n.studio.classList.toggle(`is-wi-custom-sort`,s),n.entrySelectBtn&&(n.entrySelectBtn.classList.toggle(`is-active`,A.entrySelectMode),n.entrySelectBtn.innerHTML=A.entrySelectMode?`<i class="fa-solid fa-check-double"></i><span>退出</span>`:`<i class="fa-regular fa-square-check"></i><span>多选</span>`);for(let e of n.filterBtns)e.classList.toggle(`is-active`,e.dataset.ef===A.entryFilter);if(n.mobEntryFilterBtn){let e=(A.entryFilter===`all`?0:1)+(A.posFilter===`all`?0:1);n.mobEntryFilterBtn.classList.toggle(`is-active`,e>0),n.mobEntryFilterBtn.innerHTML=`<i class="fa-solid fa-filter"></i><span>筛选</span>${e>0?`<em class="st-wi-hb-cnt">${e}</em>`:``}`}if(!A.selectedBook){rp(),n.entryCount.textContent=``,n.collapseGroupsBtn&&(n.collapseGroupsBtn.hidden=!0),n.entryList.innerHTML=`<div class="st-wi-empty-sm">返回书库选择一本世界书</div>`,n.entryList.scrollTop=0,lm([]);return}if(A.loadingBook){rp(),n.entryCount.textContent=``,n.collapseGroupsBtn&&(n.collapseGroupsBtn.hidden=!0),n.entryList.innerHTML=`<div class="st-wi-empty-sm"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载条目…</div>`,n.entryList.scrollTop=0,lm([]);return}let c=L(),l=z();if(n.entryCount.textContent=`${l.length} / ${c.length}`,l.length===0){rp(),n.collapseGroupsBtn&&(n.collapseGroupsBtn.hidden=!0),n.entryList.innerHTML=`<div class="st-wi-empty-sm">${c.length===0?`这本世界书还是空的，点上方「+ 新增」创建条目`:`没有符合当前筛选条件的条目`}</div>`,n.entryList.scrollTop=0,lm([]);return}let u={sortId:a,isCustomSort:s};if(rp(),!o)n.collapseGroupsBtn&&(n.collapseGroupsBtn.hidden=!0),l.length<=D?n.entryList.innerHTML=l.map(e=>cm(e,u)).join(``):(M.active=!0,M.grouped=!1,M.sortId=a,M.isCustomSort=s,M.flatItems=l,M.flatRendered=0,n.entryList.innerHTML=``,op(D));else{let e=new Map;for(let t of l){let n=er(t);e.has(n.key)||e.set(n.key,{...n,items:[],rendered:0}),e.get(n.key).items.push(t)}let t=[...e.values()].sort((e,t)=>e.rank-t.rank);l.length<=D?n.entryList.innerHTML=t.map(e=>`
                        <div class="st-wi-group${A.collapsedGroups.has(e.key)?` is-collapsed`:``}" data-wi-group="${y(e.key)}">
                            <button type="button" class="st-wi-group-head" data-group-key="${y(e.key)}">
                                <i class="fa-solid fa-chevron-down"></i>
                                <span class="st-wi-group-name">${y(e.label)}</span>
                                <span class="st-wi-group-cnt">${e.items.length}</span>
                            </button>
                            <div class="st-wi-group-body">
                                ${e.items.map(e=>cm(e,u)).join(``)}
                            </div>
                        </div>`).join(``):(n.entryList.innerHTML=t.map(e=>`
                        <div class="st-wi-group${A.collapsedGroups.has(e.key)?` is-collapsed`:``}" data-wi-group="${y(e.key)}">
                            <button type="button" class="st-wi-group-head" data-group-key="${y(e.key)}">
                                <i class="fa-solid fa-chevron-down"></i>
                                <span class="st-wi-group-name">${y(e.label)}</span>
                                <span class="st-wi-group-cnt">${e.items.length}</span>
                            </button>
                            <div class="st-wi-group-body"></div>
                        </div>`).join(``),M.active=!0,M.grouped=!0,M.sortId=a,M.isCustomSort=s,M.groups=t,op(D)),dp()}if(e)n.entryList.scrollTop=0;else if(r>0){if(M.active){let e=0;for(;M.active&&ap()&&n.entryList.scrollHeight<r+n.entryList.clientHeight+240&&e<20&&op(D)!==0;)e+=1}let e=Math.max(0,n.entryList.scrollHeight-n.entryList.clientHeight);n.entryList.scrollTop=Math.min(r,e)}A.entryMeasuredContentH>0||A.entryMeasureRaf||(A.entryMeasureRaf=window.requestAnimationFrame(em)),lm(l),tp()}function Q(){let e=A.els?.editor;if(!e)return;if(!A.selectedBook){e.innerHTML=`
            <div class="st-wi-placeholder"><i class="fa-solid fa-book-atlas"></i><p>请先选择一本世界书</p></div>`,tp();return}let t=A.selectedUid===null?null:A.bookData?.entries?.[A.selectedUid];if(!t){e.innerHTML=`
            <div class="st-wi-placeholder"><i class="fa-regular fa-file-lines"></i><p>在左侧选择一条设定，或点击「+ 新增」创建条目</p></div>`,tp();return}let n=cn(t),r=!t.disable,i=Number(t.position??0),a=String(t.content??``),o=e=>e==null?`null`:e?`true`:`false`,s=!!t.delayUntilRecursion,c=Array.isArray(t.keysecondary)&&t.keysecondary.filter(Boolean).length>0,l=F(t.probability,100),u=[];c&&u.push(`次关键词`),l!==100&&u.push(`概率 ${l}%`),e.innerHTML=`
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
                <span class="st-wi-save-status" data-state="${A.saveStatus}">已保存</span>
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
                                ${ot.map(e=>`<option value="${e.value}"${Number(t.selectiveLogic??0)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                            </select>
                        </div>
                    </div>
                </div>

                <div class="st-wi-props-grid">
                    <label class="st-wi-field">
                        <span>注入位置</span>
                        <select data-field="position">
                            ${it.map(e=>`<option value="${e.value}"${i===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                        </select>
                    </label>
                    <label class="st-wi-field">
                        <span>顺序 (Order)</span>
                        <input type="number" data-field="order" value="${F(t.order,100)}">
                    </label>
                    ${i===7?`<label class="st-wi-field st-wi-outlet-field">
                                   <span>Outlet 出口名称（{{outlet::名称}}）</span>
                                   <input type="text" data-field="outletName" value="${y(t.outletName??``)}" placeholder="输入 Outlet 名称…">
                               </label>`:`<label class="st-wi-field${i===4?``:` is-dim st-wi-mob-hide-dim`}">
                                   <span>深度 (@D)</span>
                                   <input type="number" min="0" data-field="depth" value="${F(t.depth,4)}"${i===4?``:` disabled`}>
                               </label>
                               <label class="st-wi-field${i===4?``:` is-dim st-wi-mob-hide-dim`}">
                                   <span>注入角色</span>
                                   <select data-field="role"${i===4?``:` disabled`}>
                                       ${at.map(e=>`<option value="${e.value}"${Number(t.role??0)===e.value?` selected`:``}>${e.short}</option>`).join(``)}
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
                                    ${st.map(e=>`<option value="${e.value}"${o(t.caseSensitive)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                                </select>
                            </label>
                            <label class="st-wi-field">
                                <span>全词匹配</span>
                                <select data-triflag="matchWholeWords">
                                    ${st.map(e=>`<option value="${e.value}"${o(t.matchWholeWords)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
                                </select>
                            </label>
                            <label class="st-wi-field">
                                <span>分组评分</span>
                                <select data-triflag="useGroupScoring">
                                    ${st.map(e=>`<option value="${e.value}"${o(t.useGroupScoring)===e.value?` selected`:``}>${e.label}</option>`).join(``)}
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
                        <span class="st-wi-content-stat">${a.length} 字 · 约 ${lr(a)} Tokens</span>
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-expand" hidden></button>
                    </div>
                </div>
                <div class="st-wi-content-wrap">
                    <textarea class="st-wi-textarea" data-field="content" placeholder="在此编写该条目的世界观、人物设定或剧情规则…">${y(a)}</textarea>
                    <div class="st-wi-expand-bar" hidden>
                        <button type="button" class="st-btn st-btn-primary st-wi-expand-pill" data-act="expand-content">
                            <i class="fa-solid fa-angles-down"></i>
                            <span>展开全文（共 ${a.length} 字 · 约 ${lr(a)} Tokens）</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>`;let d=e.querySelector(`.st-wi-adv`),f=e.querySelector(`.st-wi-cfg-card`);d&&f&&d.addEventListener(`toggle`,()=>{f.classList.toggle(`is-adv-open`,d.open)}),tp(),requestAnimationFrame(()=>cu()),a.trim()?ei(t.uid,a,{immediate:!0}):dr()}function $(){A.els&&(A.layer===`hub`?Y():(X(),Z()))}function dm(e,{cssVar:n,prefKey:r,min:a,max:o,getAnchorLeft:s}){if(!e)return;let c=e=>{let t=Math.max(a,Math.min(o,Math.round(e)));return A.els?.studio&&A.els.studio.style.setProperty(n,`${t}px`),t};c(t()[r]),e.addEventListener(`pointerdown`,n=>{n.preventDefault(),e.classList.add(`is-dragging`),e.setPointerCapture?.(n.pointerId);let a=s(),o=t()[r],l=e=>{o=c(e.clientX-a)},u=()=>{e.classList.remove(`is-dragging`),window.removeEventListener(`pointermove`,l),window.removeEventListener(`pointerup`,u),i(r,o)};window.addEventListener(`pointermove`,l),window.addEventListener(`pointerup`,u)})}function eh(){let e=A.draggingBooks.length>0,t=A.draggingGroupIds.length>0;A.draggingBooks=[],A.draggingGroupIds=[],document.body.classList.remove(`st-dragging-wi-book`,`st-dragging-wi-group`),A.els?.studio?.querySelectorAll(`.is-dragging, .is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-dragging`,`is-drop-over`,`is-drop-before`,`is-drop-after`)),e?(q(),ep()):t&&ad()}async function th(){!A.els||A.selfGlobalUpdateDepth>0||(await ii(),$(),A.groupModalOpen&&W(),A.transferModalOpen&&ul())}async function nh(n,{bookName:r=``,onOpenLegacy:s,onClose:c,onOpenBatchImport:l,onBindEmbeddedWorlds:u,onOpenCharDetail:d}={}){ih(),A.host=n,A.onOpenLegacy=s??null,A.onClose=c??null,A.onOpenBatchImport=l??null,A.onBindEmbeddedWorlds=u??null,A.onOpenCharDetail=d??null;let f=t();A.bookSort=f.wiBookSort||`name_asc`,A.bookView=f.wiBookView===`list`?`list`:`grid`,A.hideBound=!!f.wiHideBound,A.layer=`hub`,A.mobEdPane=`entries`,n.innerHTML=`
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
                                ${A.onBindEmbeddedWorlds?`<button type="button" class="st-wi-side-tool-btn" data-act="bind-embedded-worlds" title="从角色卡导入并绑定内嵌世界书">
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
                                    ${ct.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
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
                                    ${ut.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
                                </select>
                                <select class="st-wi-sort-sel" title="条目排序方式">
                                    ${lt.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}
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
        </div>`;let p=n.querySelector(`.st-wi-studio`),m=p.querySelector(`.st-wi-gcol`),g=p.querySelector(`.st-wi-col-entries`);A.unbindSwipe?.(),A.unbindSwipe=te(p,{maxWidth:768,isOpen:()=>!!A.els?.studio?.classList.contains(`is-gside-open`),canOpen:()=>A.layer===`hub`&&!document.querySelector(`#st-wi-group-modal.is-open, #st-wi-transfer-modal.is-open, #st-wi-apply-order-modal.is-open, #st-wi-del-modal.is-open`),canClose:()=>A.layer===`hub`,onOpen:()=>V(!0),onClose:()=>V(!1)}),A.els={studio:p,gcol:m,gveil:p.querySelector(`.st-wi-gveil`),groupScroll:p.querySelector(`.st-wi-gcol-scroll`),groupBatchBar:p.querySelector(`.st-wi-gcol-batch-bar`),hubTitle:p.querySelector(`.st-wi-hub-title`),hubCount:p.querySelector(`.st-wi-hub-count`),bookSelectBtn:p.querySelector(`.st-wi-select-btn`),bookSearch:p.querySelector(`.st-wi-book-search`),mobBookSearch:p.querySelector(`.st-wi-mob-book-search`),hideBoundBtn:p.querySelector(`.st-wi-hidebound-btn`),bookViewBtns:[...p.querySelectorAll(`[data-wi-view]`)],bookSortSelect:p.querySelector(`.st-wi-book-sort`),mobGbtnDot:p.querySelector(`.st-wi-mob-gdot`),mobChipsWrap:p.querySelector(`.st-wi-mob-chips-wrap`),mobChips:p.querySelector(`.st-wi-mob-chips`),mobSelHead:p.querySelector(`.st-wi-mob-sel-head`),presetBar:p.querySelector(`.st-wi-preset-bar`),groupBanner:p.querySelector(`.st-wi-group-banner`),activeStrip:p.querySelector(`.st-wi-active-strip`),hubScroll:p.querySelector(`.st-wi-hub-scroll`),bookGrid:p.querySelector(`.st-wi-book-grid`),bookBatchBar:p.querySelector(`.st-wi-book-batch-bar`),bookTrashDock:p.querySelector(`.st-wi-trash-dock`),edBanner:p.querySelector(`.st-wi-ed-banner`),edMobBar:p.querySelector(`.st-wi-ed-mob-bar`),entrySelectBtn:p.querySelector(`.st-wi-eselect-btn`),entryCount:p.querySelector(`.st-wi-entry-count`),entrySearch:p.querySelector(`.st-wi-entry-search`),mobEntryFilterBtn:p.querySelector(`.st-wi-mob-efilter-btn`),posSelect:p.querySelector(`.st-wi-pos-sel`),sortSelect:p.querySelector(`.st-wi-sort-sel`),groupToggle:p.querySelector(`.st-wi-grp-btn`),collapseGroupsBtn:p.querySelector(`.st-wi-grp-all-btn`),filterBtns:[...p.querySelectorAll(`[data-ef]`)],entryList:p.querySelector(`.st-wi-entry-list`),entryBatchBar:p.querySelector(`.st-wi-entry-batch-bar`),editor:p.querySelector(`.st-wi-ed-wrap`)},dm(p.querySelector(`.st-wi-resizer-books`),{cssVar:`--st-wi-books-w`,prefKey:`wiBooksWidth`,min:184,max:360,getAnchorLeft:()=>m.getBoundingClientRect().left}),dm(p.querySelector(`.st-wi-resizer-entries`),{cssVar:`--st-wi-entries-w`,prefKey:`wiEntriesWidth`,min:220,max:500,getAnchorLeft:()=>g.getBoundingClientRect().left});let y=p.querySelector(`.st-wi-col-editor`);if(y&&typeof ResizeObserver==`function`){let e=0;A.editorResizeObserver?.disconnect(),A.editorResizeObserver=new ResizeObserver(t=>{let n=Math.round(t[0]?.contentRect?.width??0);n>0&&n!==e&&(e=n,cu())}),A.editorResizeObserver.observe(y)}if(A.els.hubScroll&&(A.els.hubScroll.addEventListener(`scroll`,uf,{passive:!0}),typeof ResizeObserver==`function`)){let e=0,t=0;j.resizeObs?.disconnect(),j.resizeObs=new ResizeObserver(n=>{let r=n[0]?.contentRect,i=Math.round(r?.width??0),a=Math.round(r?.height??0);i>0&&(i!==e||Math.abs(a-t)>=24)&&(e=i,t=a,j.active&&!j.relayoutRaf&&(j.relayoutRaf=window.requestAnimationFrame(()=>{j.relayoutRaf=0,j.active&&A.layer===`hub`&&lf({forceFull:!1})})))}),j.resizeObs.observe(A.els.hubScroll)}en(A.els.bookGrid,{selector:`.st-wi-bcard`,ignoreSelector:`button, input, label, a`,onTrigger:e=>{let t=e.dataset.book;t&&(A.suppressBookClickUntil=Date.now()+550,A.bookSelectMode?ec(t):us(t))}}),en(A.els.groupScroll,{selector:`.st-wi-gitem`,ignoreSelector:`button, input, label`,onTrigger:e=>{let t=e.dataset.hubGroup;t&&(A.suppressGroupClickUntil=Date.now()+550,A.groupSelectMode?rc(t):tc(t))}}),en(A.els.entryList,{selector:`.st-wi-eitem`,ignoreSelector:`button, input, label, .st-wi-edrag`,onTrigger:e=>{let t=Number(e.dataset.uid);Number.isFinite(t)&&(A.suppressEntryClickUntil=Date.now()+550,A.entrySelectMode?oc(t):ic(t))}}),su(A.els.entryList),A.entryListKeyCleanup=rm(A.els.entryList),A.els.entryList.addEventListener(`scroll`,lp,{passive:!0}),A.els.bookGrid.addEventListener(`error`,e=>{let t=e.target;t instanceof HTMLImageElement&&t.classList.contains(`st-wi-bchar-av`)&&(t.style.display=`none`)},!0);let b=e=>{A.bookQuery=e.value,A.els.bookSearch&&A.els.bookSearch!==e&&(A.els.bookSearch.value=A.bookQuery),A.els.mobBookSearch&&A.els.mobBookSearch!==e&&(A.els.mobBookSearch.value=A.bookQuery),window.clearTimeout(A.bookSearchTimer),A.bookQuery.trim()?A.bookSearchTimer=window.setTimeout(()=>{A.bookSearchTimer=0,J()},ce):(A.bookSearchTimer=0,J())};A.els.bookSearch.addEventListener(`input`,()=>b(A.els.bookSearch)),A.els.mobBookSearch?.addEventListener(`input`,()=>b(A.els.mobBookSearch)),A.els.bookSortSelect.addEventListener(`change`,()=>{A.bookSort=A.els.bookSortSelect.value,i(`wiBookSort`,A.bookSort),J()}),A.els.entrySearch.addEventListener(`input`,()=>{A.entryQuery=A.els.entrySearch.value,window.clearTimeout(A.entrySearchTimer),A.entryQuery.trim()?A.entrySearchTimer=window.setTimeout(()=>{A.entrySearchTimer=0,Z({resetScroll:!0})},ce):(A.entrySearchTimer=0,Z({resetScroll:!0}))}),A.els.posSelect.addEventListener(`change`,()=>{A.posFilter=A.els.posSelect.value,Z({resetScroll:!0})}),A.els.sortSelect.addEventListener(`change`,()=>{i(`wiSort`,A.els.sortSelect.value),Z({resetScroll:!0})}),A.els.gveil?.addEventListener(`click`,()=>V(!1)),A.els.bookGrid.addEventListener(`dragstart`,e=>{let t=e.target.closest(`.st-wi-bcard`);if(!t||e.target.closest(`button, input, label`)){e.preventDefault();return}let n=t.dataset.book;if(!n){e.preventDefault();return}let r=A.bookSelectMode&&A.selectedBooks.has(n)?[...A.selectedBooks]:[n];if(A.draggingBooks=r,e.dataTransfer&&(e.dataTransfer.effectAllowed=`copyMove`,e.dataTransfer.setData(`application/x-st-wi-books`,JSON.stringify(r)),r.length>1)){let t=dt(`正在拖动 ${r.length} 本世界书`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let i=new Set(r);A.els.bookGrid.querySelectorAll(`.st-wi-bcard`).forEach(e=>{i.has(e.dataset.book)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-wi-book`),requestAnimationFrame(()=>{A.draggingBooks.length!==0&&(q(),ep())})}),A.els.groupScroll.addEventListener(`dragstart`,e=>{let t=e.target.closest(`.st-wi-gitem`);if(!t||e.target.closest(`button`)){e.preventDefault();return}let n=t.dataset.hubGroup;if(!n){e.preventDefault();return}let r=A.groupSelectMode&&A.selectedGroupIds.has(n)?[...A.selectedGroupIds]:[n];if(A.draggingGroupIds=r,e.dataTransfer&&(e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`application/x-st-wi-groups`,JSON.stringify(r)),r.length>1)){let t=dt(`正在拖动 ${r.length} 个分组`);try{e.dataTransfer.setDragImage(t,20,18)}catch{}}let i=new Set(r);A.els.groupScroll.querySelectorAll(`.st-wi-gitem`).forEach(e=>{i.has(e.dataset.hubGroup)&&e.classList.add(`is-dragging`)}),document.body.classList.add(`st-dragging-wi-group`),requestAnimationFrame(()=>{A.draggingGroupIds.length!==0&&ad()})}),A.winDragEndHandler=()=>eh(),p.addEventListener(`dragend`,A.winDragEndHandler),window.addEventListener(`dragend`,A.winDragEndHandler);let x=e=>{if(A.draggingBooks.length>0)return[...A.draggingBooks];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-wi-books`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},S=e=>{if(A.draggingGroupIds.length>0)return[...A.draggingGroupIds];try{let t=JSON.parse(e.dataTransfer?.getData(`application/x-st-wi-groups`)||`[]`);return Array.isArray(t)?t.filter(Boolean):[]}catch{return[]}},w=`[data-drop-wi-group], [data-drop-wi-create-group], [data-drop-wi-global]`;m.addEventListener(`dragover`,e=>{if(A.draggingBooks.length>0||document.body.classList.contains(`st-dragging-wi-book`)){let t=e.target.closest(w);if(m.querySelectorAll(`.is-drop-over`).forEach(e=>{e!==t&&e.classList.remove(`is-drop-over`)}),!t)return;e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`copy`),t.classList.add(`is-drop-over`)}else if(A.draggingGroupIds.length>0||document.body.classList.contains(`st-dragging-wi-group`)){let t=e.target.closest(`[data-drop-delete-wi="groups"]`),n=e.target.closest(`[data-drop-wi-group-order]`);if(m.querySelectorAll(`.is-drop-over, .is-drop-before, .is-drop-after`).forEach(e=>e.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)),t){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),t.classList.add(`is-drop-over`);return}if(n&&!A.draggingGroupIds.includes(n.dataset.dropWiGroupOrder)){e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`);let t=n.getBoundingClientRect(),r=e.clientY>t.top+t.height/2;n.classList.add(r?`is-drop-after`:`is-drop-before`)}}}),m.addEventListener(`dragleave`,e=>{let t=e.target.closest(`${w}, [data-drop-delete-wi="groups"], [data-drop-wi-group-order]`);t&&!t.contains(e.relatedTarget)&&t.classList.remove(`is-drop-over`,`is-drop-before`,`is-drop-after`)}),m.addEventListener(`drop`,t=>{if(A.draggingGroupIds.length>0||document.body.classList.contains(`st-dragging-wi-group`)){let e=S(t),n=t.target.closest(`[data-drop-delete-wi="groups"]`),r=t.target.closest(`[data-drop-wi-group-order]`);if(e.length===0||!n&&!r)return;t.preventDefault(),t.stopPropagation();let i=r?t.clientY>r.getBoundingClientRect().top+r.getBoundingClientRect().height/2:!1,a=r?.dataset.dropWiGroupOrder;eh(),n?ao(e):a&&!e.includes(a)&&(C(e,a,i?`after`:`before`),q());return}let n=t.target.closest(w);if(!n)return;let r=x(t);if(r.length===0)return;if(t.preventDefault(),t.stopPropagation(),eh(),n.dataset.dropWiGlobal){B(r,!0).then(e=>{e>0&&P(`success`,`已全局开启 ${e} 本世界书`)});return}if(n.dataset.dropWiCreateGroup){ro({attachBooks:r});return}let i=n.dataset.dropWiGroup;if(i){let t=e(i),n=a(i,r);n>0?P(`success`,`已将 ${n} 本世界书加入分组「${t?.name??``}」`):P(`info`,`所选世界书均已在分组「${t?.name??``}」中`),Y()}}),A.els.bookTrashDock?.addEventListener(`dragover`,e=>{(A.draggingBooks.length!==0||document.body.classList.contains(`st-dragging-wi-book`))&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=`move`),A.els.bookTrashDock.classList.add(`is-drop-over`))}),A.els.bookTrashDock?.addEventListener(`dragleave`,e=>{A.els.bookTrashDock.contains(e.relatedTarget)||A.els.bookTrashDock.classList.remove(`is-drop-over`)}),A.els.bookTrashDock?.addEventListener(`drop`,e=>{let t=x(e);t.length!==0&&(e.preventDefault(),e.stopPropagation(),eh(),sa(t))}),p.addEventListener(`click`,n=>{let r=n.target.closest(`[data-hub-group-color]`);if(r&&A.hubGroupId){v([A.hubGroupId],r.dataset.hubGroupColor||``),A.hubGroupColorOpen=!1,P(`success`,`分组颜色已更新`),Y();return}let a=n.target.closest(`[data-gbar-color]`);if(a){let e=[...A.selectedGroupIds];if(e.length>0){let t=v(e,a.dataset.gbarColor||``);A.groupBatchColorOpen=!1,t>0&&P(`success`,`已更新 ${t} 个分组颜色`),Y()}return}let o=n.target.closest(`[data-gbar]`)?.dataset.gbar;if(o){if(o===`exit`)return nc();if(o===`toggle-all`){let e=h();if(e.length>0&&e.every(e=>A.selectedGroupIds.has(e.id)))A.selectedGroupIds.clear();else for(let t of e)A.selectedGroupIds.add(t.id);q();return}if(o===`color`){A.groupBatchColorOpen=!A.groupBatchColorOpen,ad();return}let e=[...A.selectedGroupIds];if(e.length===0)return;if(o===`open-all`||o===`close-all`){let t=h().filter(t=>e.includes(t.id)).flatMap(e=>ti(e)),n=o===`open-all`;B(t,n).then(e=>{e>0&&P(`success`,n?`已开启所选分组共 ${e} 本世界书`:`已关闭所选分组共 ${e} 本世界书`)});return}if(o===`delete`){ao(e);return}}let s=n.target.closest(`[data-bbar]`)?.dataset.bbar;if(s){if(s===`exit`)return ds();if(s===`clear`){A.selectedBooks.clear(),ls();return}if(s===`select-all`){let e=A.lastVisibleBooks.length>0?A.lastVisibleBooks:ri();if(e.length>0&&e.every(e=>A.selectedBooks.has(e)))for(let t of e)A.selectedBooks.delete(t);else for(let t of e)A.selectedBooks.add(t);ls();return}if(s===`invert`){let e=A.lastVisibleBooks.length>0?A.lastVisibleBooks:ri();for(let t of e)A.selectedBooks.has(t)?A.selectedBooks.delete(t):A.selectedBooks.add(t);ls();return}let t=new Set(A.books),n=[...A.selectedBooks].filter(e=>t.has(e));if(n.length===0)return;if(s===`global-on`){B(n,!0).then(e=>{e>0&&P(`success`,`已批量开启 ${e} 本全局世界书`)});return}if(s===`global-off`){B(n,!1).then(e=>{e>0&&P(`success`,`已批量关闭 ${e} 本全局世界书`)});return}if(s===`groups`)return sc(n);if(s===`remove-cur-group`){if(A.hubFilter===`group`&&A.hubGroupId){let t=e(A.hubGroupId),r=_(A.hubGroupId,n);r>0&&P(`success`,`已将 ${r} 本世界书移出分组「${t?.name??``}」`),Y()}return}if(s===`export`)return void oa(n);if(s===`delete`)return void sa(n)}let c=n.target.closest(`[data-ebar]`)?.dataset.ebar;if(c){if(c===`exit`)return ac();if(c===`select-all`){let e=z().map(e=>Number(e.uid));if(e.length>0&&e.every(e=>A.selectedEntryUids.has(e)))for(let t of e)A.selectedEntryUids.delete(t);else for(let t of e)A.selectedEntryUids.add(t);im();return}if(c===`invert`){for(let e of z()){let t=Number(e.uid);A.selectedEntryUids.has(t)?A.selectedEntryUids.delete(t):A.selectedEntryUids.add(t)}im();return}if(c===`pos`){A.entryBatchPosOpen=!A.entryBatchPosOpen,lm(z());return}if(c===`close-pos`){A.entryBatchPosOpen=!1,lm(z());return}if(c===`apply-pos`){let e=A.els.entryBatchBar,t=e.querySelector(`.st-wi-ebpos-pos`)?.value??``,n=e.querySelector(`.st-wi-ebpos-depth`)?.value??``,r=e.querySelector(`.st-wi-ebpos-role`)?.value??``,i=e.querySelector(`.st-wi-ebpos-order`)?.value??``;os({position:t===``?null:Number(t),depth:n===``?null:Number(n),role:r===``?null:Number(r),order:i===``?null:Number(i)});return}if([`enable`,`disable`,`constant`,`keyword`,`vectorized`].includes(c)){as(c);return}if(c===`copy-to-book`)return al(`copy`,[...A.selectedEntryUids]);if(c===`move-to-book`)return al(`move`,[...A.selectedEntryUids]);if(c===`duplicate`)return void ss();if(c===`delete`)return void cs()}let l=n.target.closest(`[data-act]`);if(l){let r=l.dataset.act;if(r===`toggle-global-chk`||r===`toggle-entry`)return;if(r===`toggle-global`){n.stopPropagation(),oi(l.dataset.book);return}if(r===`toggle-group-global`){n.stopPropagation(),si(l.dataset.groupId);return}if(r===`group-open-all`){n.stopPropagation(),si(l.dataset.groupId,!0);return}if(r===`group-close-all`){n.stopPropagation(),si(l.dataset.groupId,!1);return}if(r===`close-all-global`)return void ci();if(r===`undo-close-global`)return void li();if(r===`open-book`)return void ta(l.dataset.book);if(r===`back-entries`)return di(`entries`);if(r===`back-hub`)return void ea();if(r===`close-studio`)return void A.onClose?.();if(r===`toggle-gside`){V(!p.classList.contains(`is-gside-open`));return}if(r===`close-gside`)return V(!1);if(r===`toggle-book-select`){A.bookSelectMode?ds():us();return}if(r===`toggle-group-select`){A.groupSelectMode?nc():tc();return}if(r===`toggle-entry-select`){A.entrySelectMode?ac():ic();return}if(r===`new-group`)return void ro();if(r===`dismiss-group-guide`){A.groupGuideDismissed=!0,id();return}if(r===`pick-group-books`){n.stopPropagation(),cc(l.dataset.groupId);return}if(r===`toggle-hide-bound`){A.hideBound=!A.hideBound,i(`wiHideBound`,A.hideBound),J();return}if(r===`remove-book-group`){n.stopPropagation();let t=l.dataset.book,r=l.dataset.groupId;if(t&&r){let n=e(r);_(r,[t])>0&&P(`success`,`已将「${t}」移出分组「${n?.name??``}」`),Y()}return}if(r===`rename-group`)return void io(l.dataset.groupId);if(r===`delete-group`)return void ao([l.dataset.groupId]);if(r===`toggle-hub-group-color`){A.hubGroupColorOpen=!A.hubGroupColorOpen,sd();return}if(r===`assign-book-groups`){n.stopPropagation(),sc([l.dataset.book]);return}if(r===`export-one-book`){n.stopPropagation(),oa([l.dataset.book]);return}if(r===`delete-one-book`){n.stopPropagation(),sa([l.dataset.book]);return}if(r===`toggle-group`){i(`wiGroupByPos`,!t().wiGroupByPos),Z();return}if(r===`toggle-all-groups`){let e=[...A.els?.entryList?.querySelectorAll(`.st-wi-group`)??[]];if(e.length===0)return;let t=e.map(e=>e.dataset.wiGroup).filter(Boolean),n=t.length>0&&t.every(e=>A.collapsedGroups.has(e));for(let t of e){let e=t.dataset.wiGroup;e&&(n?(A.collapsedGroups.delete(e),t.classList.remove(`is-collapsed`)):(A.collapsedGroups.add(e),t.classList.add(`is-collapsed`)))}n&&M.active&&op(D),dp();return}if(r===`backfill-memos`)return void es();if(r===`apply-order`)return tu();if(r===`refresh-book`)return void uo();if(r===`rename-book`)return void so();if(r===`dup-book`)return void lo();if(r===`cycle-entry-strategy`){n.stopPropagation();let e=Number(l.dataset.uid),t=A.bookData?.entries?.[e];if(!t)return;let r=[`normal`,`constant`,`vectorized`],i=cn(t),a=r[(r.indexOf(i)+1)%r.length];dn(A.bookData,t,a),sm(e),e===A.selectedUid&&Q(),na();return}if(r===`expand-content`){A.contentExpanded=!0,cu();return}if(r===`toggle-expand`){A.contentExpanded=!A.contentExpanded,cu();return}if(r===`open-hub-more`){n.stopPropagation(),nd(`hub-more`,l,null,{align:`end`,wide:window.innerWidth<=le});return}if(r===`open-book-menu`){n.stopPropagation(),nd(`book-more`,l,l.dataset.book,{align:`end`});return}if(r===`open-book-chars`){n.stopPropagation(),A.bookSelectMode||nd(`book-chars`,l,l.dataset.book,{align:`start`,wide:!0});return}if(r===`open-group-more`){n.stopPropagation(),nd(`group-more`,l,l.dataset.groupId,{align:`end`});return}if(r===`open-entries-more`){n.stopPropagation(),nd(`entries-more`,l,null,{align:`end`});return}if(r===`open-entries-filter`){n.stopPropagation(),nd(`entries-filter`,l,null,{align:`end`,wide:!0});return}if(r===`open-editor-more`){n.stopPropagation(),nd(`editor-more`,l,null,{align:`end`});return}if(r===`new-book`)return void aa();if(r===`import-book`)return void A.onOpenBatchImport?.();if(r===`bind-embedded-worlds`){V(!1),A.onBindEmbeddedWorlds?.();return}if(r===`legacy-wi`){V(!1),A.onOpenLegacy?.();return}if(r===`new-entry`)return void ns();if(r===`export-book`)return void oa([A.selectedBook]);if(r===`del-book`)return void sa([A.selectedBook]);if(r===`copy-entry-to-book`)return al(`copy`,[A.selectedUid]);if(r===`move-entry-to-book`)return al(`move`,[A.selectedUid]);if(r===`dup-entry`)return void rs();if(r===`del-entry`)return void is()}let u=n.target.closest(`[data-wi-view]`);if(u){let e=u.dataset.wiView===`list`?`list`:`grid`;A.bookView!==e&&(A.bookView=e,i(`wiBookView`,e),J());return}let d=n.target.closest(`[data-char-idx]`);if(d){n.stopPropagation(),A.bookSelectMode||A.onOpenCharDetail?.(Number(d.dataset.charIdx));return}let f=n.target.closest(`[data-hub-filter]`);if(f){A.hubFilter=f.dataset.hubFilter,A.hubGroupId=null,A.hubGroupColorOpen=!1,V(!1),Y();return}let m=n.target.closest(`[data-hub-group]`);if(m){let e=m.dataset.hubGroup;if(m.classList.contains(`st-wi-gitem`)){if(Date.now()<A.suppressGroupClickUntil)return;if(A.groupSelectMode){rc(e,{shiftKey:n.shiftKey});return}}n.stopPropagation(),A.hubFilter=`group`,A.hubGroupId=e,A.hubGroupColorOpen=!1,V(!1),Y();return}let g=n.target.closest(`.st-wi-bcard`);if(g&&!n.target.closest(`.st-wi-bcard-sw, button`)){if(Date.now()<A.suppressBookClickUntil){n.preventDefault();return}let e=g.dataset.book;if(!e)return;if(A.bookSelectMode){ec(e,{shiftKey:n.shiftKey});return}ta(e);return}let y=n.target.closest(`[data-ed-mob-pane]`);if(y){A.mobEdPane=y.dataset.edMobPane,ui();return}let ee=n.target.closest(`[data-group-key]`);if(ee){let e=ee.dataset.groupKey,t=!A.collapsedGroups.has(e);t?A.collapsedGroups.add(e):A.collapsedGroups.delete(e);let n=ee.closest(`.st-wi-group`);n?(n.classList.toggle(`is-collapsed`,t),t||sp(e),dp()):Z();return}let b=n.target.closest(`[data-ef]`);if(b){A.entryFilter=b.dataset.ef,Z({resetScroll:!0});return}let x=n.target.closest(`.st-wi-eitem`);if(x&&!n.target.closest(`.st-wi-switch, .st-wi-edrag, .st-wi-lamp-btn`)){if(Date.now()<A.suppressEntryClickUntil){n.preventDefault();return}let e=Number(x.dataset.uid);if(!Number.isFinite(e))return;if(A.entrySelectMode){oc(e,{shiftKey:n.shiftKey});return}let t=window.innerWidth>le;if(t&&A.els.entryList?.focus?.({preventScroll:!0}),e===A.selectedUid&&t){tm(e);return}A.selectedUid=e,A.contentExpanded=cr(),tm(e),Q(),A.mobEdPane=`editor`,ui();return}let S=n.target.closest(`[data-strategy]`);if(S&&A.selectedUid!==null){let e=A.bookData?.entries?.[A.selectedUid];if(!e)return;dn(A.bookData,e,S.dataset.strategy),sm(e.uid),Q(),na()}}),p.addEventListener(`change`,e=>{let t=e.target;if(!(t instanceof HTMLElement))return;if(t.dataset.act===`toggle-global-chk`){e.stopPropagation();let n=t.dataset.book;n&&B([n],!!t.checked,{silentToast:!0});return}if(t.dataset.act===`toggle-entry`){let e=Number(t.dataset.uid),n=A.bookData?.entries?.[e];if(!n)return;n.disable=!t.checked,I(A.bookData,n.uid,`disable`,n.disable),sm(e),e===A.selectedUid&&Q(),na();return}if(A.selectedUid===null)return;let n=A.bookData?.entries?.[A.selectedUid];if(!n)return;if(t.dataset.triflag){let e=t.dataset.triflag,r=t.value,i=r===`null`?null:r===`true`;n[e]=i,I(A.bookData,n.uid,e,i),na();return}if(t.dataset.flag){let e=t.dataset.flag;if(e===`delayUntilRecursion`){let r=t.checked?n.delayUntilRecursion||!0:!1;n.delayUntilRecursion=r,I(A.bookData,n.uid,e,r)}else{let r=!!t.checked;n[e]=r,I(A.bookData,n.uid,e,r),e===`useProbability`&&sm(n.uid)}na();return}let r=t.dataset.field;if(r&&(r===`position`||r===`role`||r===`selectiveLogic`)){let e=Number(t.value);n[r]=e,I(A.bookData,n.uid,r,e),r===`position`&&(e===4&&(n.role===null||n.role===void 0)?(n.role=0,I(A.bookData,n.uid,`role`,0)):e!==4&&(n.role=null,I(A.bookData,n.uid,`role`,null))),(r===`position`||r===`role`)&&(sm(n.uid),Q()),na()}}),p.addEventListener(`input`,e=>{let t=e.target;if(!(t instanceof HTMLElement)||A.selectedUid===null)return;let n=t.dataset.field;if(!n)return;let r=A.bookData?.entries?.[A.selectedUid];if(r){if(n===`comment`||n===`content`||n===`group`||n===`outletName`){if(r[n]=t.value,I(A.bookData,r.uid,n,r[n]),n===`comment`){let e=A.els.entryList.querySelector(`.st-wi-eitem[data-uid="${A.selectedUid}"] .st-wi-ename`);e&&(e.textContent=rn(r))}if(n===`outletName`){let e=A.els.entryList.querySelector(`.st-wi-eitem[data-uid="${A.selectedUid}"] .st-wi-epos`);e&&(e.textContent=an(r))}if(n===`content`){let e=A.els.editor.querySelector(`.st-wi-content-stat`);e&&(e.textContent=`${t.value.length} 字 · 约 ${lr(t.value)} Tokens`),ei(A.selectedUid,t.value,{immediate:!1}),A.contentExpanded||(A.contentExpanded=!0),cu()}}else if(n===`key`||n===`keysecondary`)r[n]=function(e){return String(e??``).split(/[,，\n]+/).map(e=>e.trim()).filter(Boolean)}(t.value),I(A.bookData,r.uid,n,r[n]),n===`keysecondary`&&(r.selective=r.keysecondary.length>0,I(A.bookData,r.uid,`selective`,r.selective));else if([`order`,`depth`,`probability`,`groupWeight`,`sticky`,`cooldown`,`delay`,`scanDepth`].includes(n)){let e=t.value.trim(),i=e===``?null:Number(e);n===`probability`&&i!==null&&Number.isFinite(i)&&(i=Math.min(100,Math.max(0,i))),r[n]=i,I(A.bookData,r.uid,n,i),(n===`order`||n===`depth`||n===`probability`)&&sm(r.uid)}na()}}),p.addEventListener(`keydown`,e=>{(e.ctrlKey||e.metaKey)&&e.key.toLowerCase()===`s`&&(e.preventDefault(),H())}),A.escHandler=e=>{if(e.key===`Escape`){if(A.popMenu)e.stopPropagation(),K();else if(A.entryDragCleanup)e.stopPropagation(),ou();else if(A.delModalOpen)e.stopPropagation(),A.delModalBusy||U();else if(A.applyOrderModalOpen)e.stopPropagation(),nu();else if(A.transferModalOpen)e.stopPropagation(),A.transferBusy||G();else if(A.groupModalOpen)e.stopPropagation(),lc();else if(A.layer===`editor`){if(A.entrySelectMode){e.stopPropagation(),ac();return}if(window.innerWidth<=768&&A.mobEdPane===`editor`){e.stopPropagation(),di(`entries`);return}e.stopPropagation(),ea()}else A.bookSelectMode?(e.stopPropagation(),ds()):A.groupSelectMode&&(e.stopPropagation(),nc())}},document.addEventListener(`keydown`,A.escHandler,!0),A.unsubSyncStore=ee(()=>{A.els&&($(),A.groupModalOpen&&W())});let T=f.wiSort,ne=!!f.wiGroupByPos,E=!!f.wiExpandContentByDefault;A.unsubPrefs=o(e=>{if(!A.els)return;let t=e.wiBookView===`list`?`list`:`grid`,n=!!e.wiHideBound,r=e.wiBookSort||`name_asc`,i=e.wiSort,a=!!e.wiGroupByPos,o=!!e.wiExpandContentByDefault;Number.isFinite(e.wiBooksWidth)&&A.els.studio.style.setProperty(`--st-wi-books-w`,`${e.wiBooksWidth}px`),Number.isFinite(e.wiEntriesWidth)&&A.els.studio.style.setProperty(`--st-wi-entries-w`,`${e.wiEntriesWidth}px`);let s=t!==A.bookView||n!==A.hideBound||r!==A.bookSort||i!==T||a!==ne,c=o!==E;A.bookView=t,A.hideBound=n,A.bookSort=r,T=i,ne=a,E=o,s&&$(),c&&A.layer===`editor`&&A.selectedUid!==null&&(A.contentExpanded=o,cu())}),await ii(),r&&A.books.includes(r)?await ta(r):(A.layer=`hub`,ui(),Y())}function rh(){return A.els?A.popMenu?(K(),!0):A.delModalOpen?(A.delModalBusy||U(),!0):A.applyOrderModalOpen?(nu(),!0):A.transferModalOpen?(A.transferBusy||G(),!0):A.groupModalOpen?(lc(),!0):A.layer===`editor`?A.entrySelectMode?(ac(),!0):window.innerWidth<=768&&A.mobEdPane===`editor`?(di(`entries`),!0):(ea(),!0):A.els.studio?.classList.contains(`is-gside-open`)?(V(!1),!0):A.bookSelectMode?(ds(),!0):A.groupSelectMode?(nc(),!0):A.hubFilter!==`all`&&(A.hubFilter=`all`,A.hubGroupId=null,A.hubGroupColorOpen=!1,Y(),!0):!1}function ih(){K(),window.clearTimeout(A.bookSearchTimer),A.bookSearchTimer=0,window.clearTimeout(A.entrySearchTimer),A.entrySearchTimer=0,window.clearTimeout(A.groupModalSearchTimer),A.groupModalSearchTimer=0,window.clearTimeout(A.transferSearchTimer),A.transferSearchTimer=0,window.clearTimeout(j.fastScrollIdleTimer),j.fastScrollIdleTimer=0,j.relayoutRaf&&(window.cancelAnimationFrame(j.relayoutRaf),j.relayoutRaf=0),j.resizeObs?.disconnect(),j.resizeObs=null,j.active=!1,j.books=[],j.boundMap=null,j.bookGroupsMap=null,j.special=null,j.lastRenderedSeq=-1,j.isFastScrolling=!1,M.active=!1,M.flatItems=[],M.flatRendered=0,M.groups=[],A.lastVisibleBooks=[],A.selfGlobalUpdateDepth=0,ar(),dr(),up(),A.entryListKeyCleanup?.(),A.entryListKeyCleanup=null,A.entryMeasuredContentH=0,ou(),A.saveTimer&&H(),A.escHandler&&(document.removeEventListener(`keydown`,A.escHandler,!0),A.escHandler=null),A.winDragEndHandler&&(window.removeEventListener(`dragend`,A.winDragEndHandler),A.winDragEndHandler=null),A.unsubSyncStore?.(),A.unsubSyncStore=null,A.unsubPrefs?.(),A.unsubPrefs=null,A.editorResizeObserver?.disconnect(),A.editorResizeObserver=null,A.unbindSwipe?.(),A.unbindSwipe=null,nu(),A.applyOrderModalEl?.remove(),A.applyOrderModalEl=null,G(),A.transferModalEl?.remove(),A.transferModalEl=null,lc(),A.groupModalEl?.remove(),A.groupModalEl=null,U(),A.delModalEl?.remove(),A.delModalEl=null,A.delModalOpen=!1,A.delModalBusy=!1,A.delModalBooks=[],eh(),A.bookSelectMode=!1,A.selectedBooks.clear(),A.groupSelectMode=!1,A.selectedGroupIds.clear(),A.entrySelectMode=!1,A.selectedEntryUids.clear(),A.host=null,A.els=null}export{to as deleteWorldBooksSilently,ra as handleExternalWorldInfoUpdated,rh as handleWorldInfoBack,nh as mountWorldInfoView,th as refreshWorldInfoView,ai as syncNativeWorldInfoSelectUI,ih as unmountWorldInfoView};