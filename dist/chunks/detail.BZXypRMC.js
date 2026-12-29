import{$ as e,Gt as t,Ht as n,Jt as r,Kt as i,Qt as a,Ut as o,Wt as s,Xt as c,Yt as l,at as u,et as d,in as f,it as ee,k as te,nn as p,nt as m,ot as h,qt as ne,rt as re,tn as ie,tt as ae}from"../index.js";var oe=`st-detail`,se=[{id:`chats`,label:`存档与统计`},{id:`world`,label:`世界书`},{id:`personas`,label:`用户设定`},{id:`overview`,label:`概览`},{id:`greetings`,label:`开场白`},{id:`example`,label:`示例`},{id:`notes`,label:`作者注释`}],g=null,_=null,v=null,y=`chats`,b=[],x=!1,S=!1,C=``,w=null,T=``,E=!1,D=!1,O=!1,k=!1,A=null,j=null,M=null,N=null,ce=0,le=`idle`,ue=0,de=Promise.resolve(),P=null,et=null,tt=null,nt=null,F=null,rt=null,it=null,at=null,ot=null,st=null;async function I(){return P||(P=await f(()=>import(`/scripts/world-info.js`),[],import.meta.url)),P}async function ct(){return et||(et=await f(()=>import(`/scripts/tags.js`),[],import.meta.url)),et}async function lt(){return tt||(tt=await f(()=>import(`/scripts/personas.js`),[],import.meta.url)),tt}async function L(){return nt||(nt=await f(()=>import(`/script.js`),[],import.meta.url)),nt}function R(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function z(){st?.()}function B(){return v===null?null:l()?.characters?.[v]??null}function ut(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}function V(e=v){let t=l()?.characterId;return t==null||t===``?!1:Number(t)===Number(e)}function H(e,t=l()){let n=e?.data??{},i=n.extensions?.depth_prompt&&typeof n.extensions.depth_prompt==`object`?n.extensions.depth_prompt:null,a=Number(i?.depth);return{name:e?.name??n.name??`未命名`,creator:n.creator??e?.creator??``,version:n.character_version??``,description:e?.description??n.description??``,personality:e?.personality??n.personality??``,scenario:e?.scenario??n.scenario??``,firstMes:e?.first_mes??n.first_mes??``,example:e?.mes_example??n.mes_example??``,notes:n.creator_notes??e?.creatorcomment??``,systemPrompt:n.system_prompt??``,postHistory:n.post_history_instructions??``,greetings:Array.isArray(n.alternate_greetings)?n.alternate_greetings:[],depthPrompt:{prompt:String(i?.prompt??``),depth:Number.isFinite(a)?a:4,role:String(i?.role||`system`)},tags:r(e,t),world:n.extensions?.world??``,characterBook:n.character_book??e?.character_book??null}}function dt(){return Array.isArray(P?.world_names)?P.world_names:[]}function en(){return Array.isArray(P?.world_names)}async function tn(e,t){let n=l(),r=n?.characters?.[e];if(!r||r.avatar!==t||!r.shallow)return!1;M=t;try{let r=await L();typeof r?.unshallowCharacter==`function`&&await r.unshallowCharacter(e);let i=l()?.characters?.[e];if(i&&i.avatar===t&&i.shallow){let r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/get`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:t})});if(i.ok){let n=await i.json();n&&typeof n==`object`&&l()?.characters?.[e]?.avatar===t&&(l().characters[e]=n)}}return!0}catch(e){return console.warn(`[BetterTavern UI] 加载完整角色卡数据失败:`,e),!1}finally{M===t&&(M=null)}}function U(e){let t=ut(e),n=P?.world_info?.charLore;if(!Array.isArray(n)||!t)return[];let r=n.find(e=>e?.name===t);return Array.isArray(r?.extraBooks)?[...r.extraBooks]:[]}function nn(e,t){if(!e)return[];let n=l()?.characters??[],r=Array.isArray(P?.world_info?.charLore)?P.world_info.charLore:[],i=new Set;for(let t of r)t?.name&&Array.isArray(t.extraBooks)&&t.extraBooks.includes(e)&&i.add(t.name);let a=[];for(let r of n)r&&r.avatar!==t&&(r?.data?.extensions?.world===e||i.size>0&&i.has(ut(r)))&&a.push(r.name||r.avatar);return a}async function rn(e,t){let n=l(),r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:r,body:JSON.stringify({avatar:e,...t})});if(!i.ok)throw Error(`HTTP ${i.status}`)}function W(e,t=``){le=e,clearTimeout(ue),ue=0;let n=_?.saveStatusEl;n&&(n.className=`st-d-save-status is-${e}`,e===`pending`?n.innerHTML=`<i class="fa-regular fa-pen-to-square"></i><span>待保存…</span>`:e===`saving`?n.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i><span>正在保存…</span>`:e===`saved`?(n.innerHTML=`<i class="fa-solid fa-check"></i><span>已自动保存</span>`,ue=window.setTimeout(()=>{le===`saved`&&_?.saveStatusEl&&(_.saveStatusEl.className=`st-d-save-status is-idle`,_.saveStatusEl.innerHTML=``,le=`idle`)},2400)):n.innerHTML=e===`error`?`<i class="fa-solid fa-triangle-exclamation"></i><span>保存失败${t?`（${i(t)}）`:``}</span>`:``)}function an(e,t){if(!V())return;let n=(e,t)=>{if(t===void 0)return;let n=document.getElementById(e);(n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement)&&(n.value=String(t))},r=t.data??{};n(`description_textarea`,r.description),n(`personality_textarea`,r.personality),n(`scenario_pole`,r.scenario),n(`firstmessage_textarea`,r.first_mes),n(`mes_example_textarea`,r.mes_example),n(`creator_notes_textarea`,r.creator_notes),n(`system_prompt_textarea`,r.system_prompt),n(`post_history_instructions_textarea`,r.post_history_instructions),n(`creator_textarea`,r.creator),n(`character_version_textarea`,r.character_version);let i=r.extensions?.depth_prompt;i&&(n(`depth_prompt_prompt`,i.prompt),n(`depth_prompt_depth`,i.depth),n(`depth_prompt_role`,i.role));try{let t=l();t?.eventSource?.emit&&t?.eventTypes?.CHARACTER_EDITED&&t.eventSource.emit(t.eventTypes.CHARACTER_EDITED,{detail:{id:v,character:e}})}catch{}}function G(){clearTimeout(ce),ce=0;let e=N;if(!e)return de;N=null;let t={...e.top};return(Object.keys(e.data).length>0||e.depthPrompt)&&(t.data={...e.data},e.depthPrompt&&(t.data.extensions={...t.data.extensions??{},depth_prompt:{...e.depthPrompt}})),W(`saving`),de=de.catch(()=>{}).then(async()=>{try{await rn(e.avatar,t);let n=l()?.characters?.find(t=>t?.avatar===e.avatar);n&&an(n,t),N||W(`saved`),z()}catch(e){console.warn(`[BetterTavern UI] 自动保存角色卡字段失败:`,e),W(`error`,e?.message||`网络异常`),R(`error`,`自动保存失败：${e?.message||e}`)}})}function K(e,t,{immediate:n=!1}={}){let r=B();if(r&&r.avatar){if(N&&N.avatar!==r.avatar&&G(),r.data=r.data||{},N||(N={avatar:r.avatar,idx:v,top:{},data:{},depthPrompt:null}),new Set([`description`,`personality`,`scenario`,`first_mes`,`mes_example`]).has(e)){let n=String(t??``);r[e]=n,r.data[e]=n,N.top[e]=n,N.data[e]=n}else if(e===`creator_notes`){let e=String(t??``);r.creatorcomment=e,r.data.creator_notes=e,N.top.creatorcomment=e,N.data.creator_notes=e}else if(e===`creator`){let e=String(t??``);r.creator=e,r.data.creator=e,N.data.creator=e,Z()}else if(e===`character_version`){let e=String(t??``);r.data.character_version=e,N.data.character_version=e,Z()}else if(e===`system_prompt`||e===`post_history_instructions`){let n=String(t??``);r.data[e]=n,N.data[e]=n}else if(e===`alternate_greetings`){let e=Array.isArray(t)?t.map(e=>String(e??``)):[];r.data.alternate_greetings=e,N.data.alternate_greetings=e}else if(e===`depth_prompt`){r.data.extensions=r.data.extensions||{};let e={...r.data.extensions.depth_prompt&&typeof r.data.extensions.depth_prompt==`object`?r.data.extensions.depth_prompt:{prompt:``,depth:4,role:`system`},...t};r.data.extensions.depth_prompt=e,N.depthPrompt={...e}}else return;n?G():(W(`pending`),clearTimeout(ce),ce=window.setTimeout(()=>{G()},650))}}async function on(){let e=B();if(!e)return;let t=!a(e);try{if(await rn(e.avatar,{fav:t}),e.fav=t,V()){let e=document.getElementById(`favorite_button`);e?.classList.toggle(`fav_on`,t),e?.classList.toggle(`fav_off`,!t)}Z(),z(),R(`success`,t?`已收藏「${e.name}」`:`已取消收藏「${e.name}」`)}catch(e){R(`error`,`切换收藏失败：${e.message}`)}}async function sn(e,{silent:t=!1}={}){let n=B();if(n)try{await rn(n.avatar,{data:{extensions:{world:e||``}}}),n.data=n.data||{},n.data.extensions=n.data.extensions||{},n.data.extensions.world=e||``,Z(),X(),z(),t||R(`success`,e?`已绑定主世界书「${e}」`:`已解除主世界书绑定`)}catch(e){R(`error`,`绑定主世界书失败：${e.message}`)}}async function cn(){let e=B();if(!e)return;let t=l(),n=`${e.name||`角色`} 世界书`,r=``;if(typeof t?.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(`输入要新建并绑定的世界书名称：`,t.POPUP_TYPE.INPUT,n,{okButton:`创建并绑定`,cancelButton:`取消`});r=typeof e==`string`?e.trim():``}else r=String(window.prompt(`输入要新建并绑定的世界书名称：`,n)??``).trim();if(r)try{let e=await I();typeof e.createNewWorldInfo==`function`&&await e.createNewWorldInfo(r,{interactive:!1}),typeof e.updateWorldInfoList==`function`&&await e.updateWorldInfoList(),await sn(r)}catch(e){R(`error`,`新建世界书失败：${e.message}`)}}async function ln(e){let t=B();if(t)try{let n=await I(),r=ut(t);typeof n.charSetAuxWorlds==`function`&&n.charSetAuxWorlds(r,e),X(),z()}catch(e){R(`error`,`更新附加世界书失败：${e.message}`)}}async function un(e){let t=l();if(t&&V())try{let n=(await I()).METADATA_KEY||`world_info`;e?(t.chatMetadata[n]=e,document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.add(`world_set`))):(delete t.chatMetadata[n],document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.remove(`world_set`))),await t.saveMetadata?.(),Z(),X(),R(`success`,e?`已绑定当前聊天世界书「${e}」`:`已解除当前聊天世界书绑定`)}catch(e){R(`error`,`绑定聊天世界书失败：${e.message}`)}}async function dn(e,t){let n=B();if(n&&e)try{let r=await ct();t?r.removeTagFromEntity?.(e,n.avatar):r.addTagsToEntity?.(e,n.avatar),Z(),ci(),z()}catch(e){R(`error`,`更新标签失败：${e.message}`)}}async function er(e){let t=String(e??``).trim(),n=B(),r=l();if(!t||!n||!r||!Array.isArray(r.tags))return;let i=r.tags.find(e=>e?.name?.toLowerCase()===t.toLowerCase());i||(i={id:typeof r.uuidv4==`function`?r.uuidv4():`tag-${Date.now()}`,name:t,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...r.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()},r.tags.push(i));try{(await ct()).addTagsToEntity?.(i,n.avatar),r.saveSettingsDebounced?.(),T=``,Z(),ci(),z(),R(`success`,`已添加标签「${i.name}」`)}catch(e){R(`error`,`创建标签失败：${e.message}`)}}async function tr(e){let t=B(),n=l();if(t&&n){Y(null);try{let r=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/export`,{method:`POST`,headers:r,body:JSON.stringify({format:e,avatar_url:t.avatar})});if(!i.ok)throw Error(`HTTP ${i.status}`);let a=await i.blob(),o=t.avatar.replace(/\.png$/i,`.${e}`),s=document.createElement(`a`);s.href=URL.createObjectURL(a),s.download=o,document.body.appendChild(s),s.click(),URL.revokeObjectURL(s.href),s.remove(),R(`success`,`已导出 ${o}`)}catch(e){R(`error`,`导出角色卡失败：${e.message}`)}}}async function nr(){let e=B();if(e)try{let t=await L();typeof t.duplicateCharacter==`function`&&(await t.duplicateCharacter({avatar:e.avatar}),z())}catch(e){R(`error`,`复制角色卡失败：${e.message}`)}}async function rr(){let e=B(),t=l();if(!e||!t)return;Y(null);let n=``;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let r=await t.callGenericPopup(`重命名角色「${e.name}」：`,t.POPUP_TYPE.INPUT,e.name,{okButton:`确认重命名`,cancelButton:`取消`});n=typeof r==`string`?r.trim():``}else n=String(window.prompt(`输入新角色名称：`,e.name)??``).trim();if(n&&n!==e.name)try{let r=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/rename`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:e.avatar,new_name:n})});if(!i.ok)throw Error(`HTTP ${i.status}`);let a=await i.json(),o=await L();typeof o.getCharacters==`function`&&await o.getCharacters();let s=(l()?.characters??[]).findIndex(t=>t?.avatar===(a?.avatar||e.avatar));s>=0&&(v=s),Z(),X(),z(),R(`success`,`已重命名为「${n}」`)}catch(e){R(`error`,`重命名失败：${e.message}`)}}function ir(e,t){let n=l(),r=typeof n?.getThumbnailUrl==`function`?n.getThumbnailUrl(`avatar`,e):`/thumbnail?type=avatar&file=${encodeURIComponent(e)}`,i=`/characters/${encodeURIComponent(e)}`;fetch(r,{method:`GET`,cache:`reload`}).catch(()=>{}),fetch(i,{method:`GET`,cache:`reload`}).catch(()=>{});let a=encodeURIComponent(e);for(let n of document.querySelectorAll(`img`)){if(!(n instanceof HTMLImageElement))continue;let r=n.getAttribute(`src`)||``;if(r&&(r.includes(a)||r.includes(e))&&(r.startsWith(`/thumbnail`)||r.startsWith(`/characters/`))){let e=r.replace(/([?&])(v|t)=\d+/g,`$1`).replace(/[?&]$/,``);n.src=`${e}${e.includes(`?`)?`&`:`?`}v=${t}`}}}function q(){let e=B();if(!_?.avatarOverlay)return;if(!O||!e){_.avatarOverlay.hidden=!0,_.avatarOverlay.innerHTML=``;return}let t=H(e),n=ne(e),r=s(e);_.avatarOverlay.hidden=!1,_.avatarOverlay.innerHTML=`
        <div class="st-av-dialog" role="dialog" aria-label="查看角色头像">
            <div class="st-av-stage">
                <img class="st-av-img" src="${i(n)}" alt="${i(t.name)}">
            </div>
            <div class="st-av-bar">
                <span class="st-av-title">${i(t.name)}</span>
                <div class="st-av-acts">
                    <button type="button" class="st-btn st-btn-primary" data-av-act="replace"${k?` disabled`:``}>
                        <i class="fa-solid ${k?`fa-spinner fa-spin`:`fa-camera`}"></i>
                        <span>${k?`上传中…`:`更换头像`}</span>
                    </button>
                    <button type="button" class="st-btn st-btn-ghost" data-av-act="close">关闭</button>
                </div>
            </div>
        </div>`;let a=_.avatarOverlay.querySelector(`.st-av-img`);a instanceof HTMLImageElement&&r&&r!==n&&a.addEventListener(`error`,()=>{a.dataset.fallbackUsed||(a.dataset.fallbackUsed=`1`,a.src=r)},{once:!0})}function ar(){B()&&(Y(null),O=!0,q())}function or(){let e=B(),t=l();if(!e||!e.avatar||!t||k)return;Y(null);let r=e.avatar,i=document.createElement(`input`);i.type=`file`,i.accept=`image/png,image/jpeg,image/webp,image/gif,image/avif,image/*`,i.addEventListener(`change`,async()=>{let e=i.files?.[0];if(e&&e.size!==0){k=!0,Z(),q();try{let i=new FormData;i.append(`avatar`,e,e.name),i.append(`avatar_url`,r);let a=await fetch(`/api/characters/edit-avatar`,{method:`POST`,headers:n(t),body:i,cache:`no-cache`});if(!a.ok)throw Error(`HTTP ${a.status}`);let s=o(r);if(ir(r,s),V())try{t?.eventSource?.emit&&t?.eventTypes?.CHARACTER_EDITED&&t.eventSource.emit(t.eventTypes.CHARACTER_EDITED,{detail:{id:v,character:B()}})}catch{}Z(),q(),z(),R(`success`,`已更换角色头像`)}catch(e){R(`error`,`更换头像失败：${e?.message||e}`)}finally{k=!1,Z(),q()}}}),i.click()}async function sr(){let e=B();if(!e)return;Y(null);let t=document.createElement(`input`);t.type=`file`,t.accept=`.png,.json,.charx,.yaml,.yml`,t.addEventListener(`change`,async()=>{let n=t.files?.[0];if(n)try{let t=await L(),r=new Map([[n,e.avatar]]);await t.processDroppedFiles([n],r),typeof t.getCharacters==`function`&&await t.getCharacters(),Z(),X(),z(),R(`success`,`已用新文件替换「${e.name}」`)}catch(e){R(`error`,`替换角色卡失败：${e.message}`)}}),t.click()}async function cr(){let e=B(),t=l();if(!e||!t)return;Y(null);let n=lr(e),r=``;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(`输入用于替换或更新此角色卡的链接（保留现有聊天记录）：`,t.POPUP_TYPE.INPUT,n,{okButton:`替换更新`,cancelButton:`取消`});r=typeof e==`string`?e.trim():``}else r=String(window.prompt(`输入角色卡 URL：`,n)??``).trim();if(r)try{let t=await L();await t.importFromExternalUrl(r,{preserveFileName:e.avatar}),typeof t.getCharacters==`function`&&await t.getCharacters(),Z(),X(),z()}catch(e){R(`error`,`通过 URL 替换失败：${e.message}`)}}function lr(e){let t=e?.data?.extensions??{},n=t?.chub?.full_path;return n?`https://chub.ai/characters/${n}`:String(t?.source_url||t?.url||``).trim()}async function ur(){let e=B();if(e){Y(null);try{let t=await ct();typeof t.importTags==`function`&&(await t.importTags(e,{importSetting:t.tag_import_setting?.ASK??1}),Z(),z())}catch(e){R(`error`,`导入标签失败：${e.message}`)}}}async function dr(){let e=B(),t=l();if(!e||e.shallow&&v!==null&&(await tn(v,e.avatar),!(e=B())))return;let n=e?.data?.character_book??e?.character_book;if(!n||!n.entries||(Array.isArray(n.entries)?n.entries.length===0:Object.keys(n.entries).length===0))R(`info`,`该角色卡没有内嵌世界书。`);else{Y(null);try{let r=await I(),a=String(n.name||`${e.name} 内嵌世界书`).trim();if((Array.isArray(r.world_names)?r.world_names:[]).includes(a)){let e=!1;if(typeof t?.callGenericPopup==`function`&&t.POPUP_TYPE){let n=await t.callGenericPopup(`<p style="margin:0 0 6px;">已存在同名世界书 <strong>${i(a)}</strong>。</p><p style="margin:0;opacity:.75;">继续导入将覆盖同名世界书并绑定到当前角色，确定继续吗？</p>`,t.POPUP_TYPE.CONFIRM,``,{okButton:`覆盖并绑定`,cancelButton:`取消`});e=n===(t.POPUP_RESULT?.AFFIRMATIVE??1)||n===!0}else e=window.confirm(`已存在同名世界书「${a}」，是否覆盖并绑定到当前角色？`);if(!e)return}let o=Array.isArray(n.entries)?n:{...n,entries:Object.values(n.entries)},s=typeof r.convertCharacterBook==`function`?r.convertCharacterBook(o):{entries:{}};if(typeof r.saveWorldInfo==`function`){await r.saveWorldInfo(a,s,!0),await r.updateWorldInfoList?.(),await sn(a,{silent:!0});try{let{accountStorage:t}=await f(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);t.setItem(`AlertWI_${e.avatar}`,`true`)}catch{}R(`success`,`已导入内嵌世界书「${a}」并绑定为主世界书`)}}catch(e){R(`error`,`导入内嵌世界书失败：${e.message}`)}}}async function ei(){let e=B();if(e){Y(null);try{let{accountStorage:t}=await f(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);t.getItem(`assistant`)===e.avatar?(t.removeItem(`assistant`),R(`info`,`已取消「${e.name}」的欢迎页助理`)):(t.setItem(`assistant`,e.avatar),R(`success`,`已将「${e.name}」设为欢迎页助理`)),li()}catch(e){R(`error`,`设置欢迎页助理失败：${e.message}`)}}}async function ti(){let e=v;if(e!==null){Y(null);try{let t=await lt();typeof t.convertCharacterToPersona==`function`&&(await t.convertCharacterToPersona(e),X())}catch(e){R(`error`,`转换为用户设定失败：${e.message}`)}}}async function ni(e){let t=B(),n=l();if(!t||!n?.powerUserSettings)return;let r=n.powerUserSettings;r.persona_descriptions=r.persona_descriptions||{},r.persona_descriptions[e]=r.persona_descriptions[e]||{description:``,position:0,depth:2,role:0,lorebook:``,title:``,connections:[]};let i=Array.isArray(r.persona_descriptions[e].connections)?r.persona_descriptions[e].connections:[];i.some(e=>e?.type===`character`&&e?.id===t.avatar)?r.persona_descriptions[e].connections=i.filter(e=>e?.type!==`character`||e?.id!==t.avatar):r.persona_descriptions[e].connections=[...i,{type:`character`,id:t.avatar}],n.saveSettingsDebounced?.(),X()}async function ri(e){try{let t=await lt();typeof t.setUserAvatar==`function`&&(await t.setUserAvatar(e),X())}catch(e){R(`error`,`切换用户设定失败：${e.message}`)}}async function ii(e){let t=v,n=B();if(t!==null&&n){if(Y(null),e===`native-edit`)Q(),V(t)?ot?.():(ot?.(),R(`info`,`可在角色管理中点击「${n.name}」进行完整编辑`));else if(e===`overrides`||e===`gallery`){let n=l();if(!V(t)){R(`info`,`「${e===`overrides`?`角色设置覆盖`:`展示图库`}」需先进入该角色对话`);return}if(Q(),e===`overrides`){let e=document.getElementById(`char-management-dropdown`),t=document.getElementById(`set_chat_character_settings`);e&&t&&(e.value=t.value,e.dispatchEvent(new Event(`change`,{bubbles:!0})))}else await n?.eventSource?.emit?.(n.eventTypes?.CHARACTER_MANAGEMENT_DROPDOWN,`gallery`)}}}function ai(){if(!_?.delOverlay)return;let e=!!_.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,t=[..._.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)];for(let e of _.delOverlay.querySelectorAll(`.st-del-opt`)){let t=e.querySelector(`input[type="checkbox"]`);e.classList.toggle(`is-checked`,!!t?.checked)}let n=[`角色卡`];e&&n.push(`全部聊天记录`),t.length>0&&n.push(`${t.length} 本绑定世界书`);let r=_.delOverlay.querySelector(`.st-del-scope`);r&&(r.innerHTML=n.map(e=>`<span class="st-del-scope-pill">${i(e)}</span>`).join(``));let a=_.delOverlay.querySelector(`[data-del-act="confirm"]`);if(a&&!D){let n=[`角色卡`];e&&n.push(`聊天记录`),t.length>0&&n.push(`${t.length}本世界书`);let r=n.length===1?`仅删角色卡`:n.join(` + `);a.innerHTML=`<i class="fa-solid fa-trash-can"></i> 确认删除（${i(r)}）`}}function J(){let e=B(),t=l();if(!_?.delOverlay)return;if(!E||!e){_.delOverlay.hidden=!0,_.delOverlay.innerHTML=``;return}let n=H(e),r=dt(),a=new Set,o=[],s=(t,n)=>{t&&!a.has(t)&&r.includes(t)&&(a.add(t),o.push({name:t,kind:n,sharedWith:nn(t,e.avatar)}))};s(n.world,`主世界书`);for(let t of U(e))s(t,`附加世界书`);V()&&s(String(t?.chatMetadata?.world_info??``).trim(),`当前聊天世界书`),_.delOverlay.hidden=!1,_.delOverlay.innerHTML=`
        <div class="st-del-card" role="alertdialog" aria-label="确认删除角色卡">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>删除角色卡「${i(n.name)}」？</h4>
                    <p>默认仅删除角色卡。<strong>聊天记录</strong>与<strong>绑定世界书</strong>可按需分别勾选。</p>
                </div>
            </div>

            <div class="st-del-opts">
                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-regular fa-comments"></i> 聊天记录</span>
                        <em>可选</em>
                    </div>
                    <label class="st-del-opt">
                        <input type="checkbox" name="del-chats">
                        <div>
                            <span class="st-del-opt-t">同步删除该角色的全部聊天记录（${b.length} 个存档）</span>
                            <span class="st-del-opt-s">不勾选则保留全部聊天记录</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 绑定的世界书</span>
                        <em>可选</em>
                    </div>
                    ${o.length>0?o.map(e=>`
                        <label class="st-del-opt">
                            <input type="checkbox" name="del-world" value="${i(e.name)}">
                            <div>
                                <span class="st-del-opt-t">同步删除${e.kind}「${i(e.name)}」</span>
                                ${e.sharedWith.length>0?`<span class="st-del-opt-warn"><i class="fa-solid fa-circle-exclamation"></i> 注意：另有 ${e.sharedWith.length} 张角色卡（${i(e.sharedWith.slice(0,3).join(`、`))}${e.sharedWith.length>3?` 等`:``}）也绑定了此世界书</span>`:`<span class="st-del-opt-s">仅此角色使用 · 不勾选则保留</span>`}
                            </div>
                        </label>`).join(``):`<div class="st-del-note">该角色卡未绑定独立世界书。</div>`}
                </div>
            </div>

            <div class="st-del-summary">
                <span class="st-del-summary-lab">本次将删除：</span>
                <div class="st-del-scope"></div>
            </div>

            <div class="st-del-acts">
                <button type="button" class="st-btn st-btn-ghost" data-del-act="cancel"${D?` disabled`:``}>取消</button>
                <button type="button" class="st-btn st-btn-danger" data-del-act="confirm"${D?` disabled`:``}>
                    <i class="fa-solid ${D?`fa-spinner fa-spin`:`fa-trash-can`}"></i>
                    ${D?`正在删除…`:`确认删除（仅删角色卡）`}
                </button>
            </div>
        </div>`,ai()}async function oi(){let e=B();if(!e||D)return;let n=!!_.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,r=[..._.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)].map(e=>e.value).filter(Boolean);D=!0;let i=_.delOverlay.querySelector(`[data-del-act="confirm"]`),a=_.delOverlay.querySelector(`[data-del-act="cancel"]`);i&&(i.disabled=!0,i.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在删除…`),a&&(a.disabled=!0);try{let{deleted:a,failed:o}=await t([e.avatar],{deleteChats:n});if(a.length===0)throw Error(o[0]?.error||`删除失败，请稍后重试`);let s=0,c=0;if(r.length>0){let e=await te(r,{onProgress:(e,t)=>{i&&(i.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在清理世界书 ${e+1} / ${t}…`)}});s=e.deleted.length,c=e.failed.length,e.failed.length>0&&console.warn(`[BetterTavern UI] 删除绑定世界书部分失败:`,e.failed),e.syncError&&console.warn(`[BetterTavern UI] 删除绑定世界书后同步失败:`,e.syncError)}let l=[];l.push(n?`已清理聊天记录`:`已保留聊天记录`),s>0&&l.push(`已删除 ${s} 本绑定世界书`),c>0&&l.push(`${c} 本绑定世界书删除失败`),R(c>0?`warning`:`success`,`已删除角色「${e.name}」（${l.join(`，`)}）`),E=D=!1,Q(),z()}catch(e){D=!1,J(),R(`error`,`删除角色失败：${e.message}`)}}function si(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let n=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,a=e.getBoundingClientRect(),o=Math.min(Math.max(a.width||184,168),r-16),s=Math.min(a.height||180,Math.round(i*.56)),c=n.left;c+o>r-8&&(c=Math.max(8,n.right-o)),c=Math.max(8,Math.min(r-o-8,c));let l=n.bottom+6;l+s>i-12&&n.top-s-6>=8&&(l=n.top-s-6),e.style.left=`${Math.round(c)}px`,e.style.top=`${Math.round(Math.max(8,l))}px`,e.style.right=`auto`,e.style.bottom=`auto`}function Y(e,t=null){if(w=e,!_)return;_.tagPop.hidden=e!==`tags`,_.exportPop.hidden=e!==`export`,_.morePop.hidden=e!==`more`,e===`tags`&&ci(),e===`more`&&li();let n=e===`export`?_.exportPop:e===`more`?_.morePop:null;n&&(window.innerWidth<=768?si(n,t||_.head?.querySelector(`[data-head-act="${e}"]`)):(n.style.removeProperty(`left`),n.style.removeProperty(`top`),n.style.removeProperty(`right`),n.style.removeProperty(`bottom`)))}function ci(){let e=B(),t=l();if(!e||!t||!_?.tagPop||_.tagPop.hidden)return;let n=Array.isArray(t.tags)?t.tags:[],r=new Set(Array.isArray(t.tagMap?.[e.avatar])?t.tagMap[e.avatar]:[]),a=T.trim().toLowerCase(),o=a?n.filter(e=>e?.name?.toLowerCase().includes(a)):n,s=a&&n.some(e=>e?.name?.toLowerCase()===a);_.tagPop.innerHTML=`
        <div class="st-tpop-head">
            <input type="search" class="st-tpop-in" placeholder="搜索或输入新标签名回车创建…" value="${i(T)}" autocomplete="off" spellcheck="false">
        </div>
        ${a&&!s?`<button type="button" class="st-tpop-create" data-create-tag="${i(T.trim())}">
                       <i class="fa-solid fa-plus"></i> 新建并添加标签「${i(T.trim())}」
                   </button>`:``}
        <div class="st-tpop-list">
            ${o.length===0?`<div class="st-tpop-empty">暂无标签，输入名称后按回车创建</div>`:o.map(e=>{let t=r.has(e.id);return`
                                <button type="button" class="st-tpop-item${t?` is-on`:``}" data-toggle-tag-id="${i(e.id)}">
                                    <span class="st-tpop-dot"${e.color?` style="background:${i(e.color)}"`:``}></span>
                                    <span class="st-tpop-name">${i(e.name)}</span>
                                    <i class="fa-solid ${t?`fa-check`:`fa-plus`} st-tpop-ico"></i>
                                </button>`}).join(``)}
        </div>`;let c=_.tagPop.querySelector(`.st-tpop-in`);c?.focus(),c?.setSelectionRange(c.value.length,c.value.length),c?.addEventListener(`input`,()=>{T=c.value,ci()}),c?.addEventListener(`keydown`,e=>{e.key===`Enter`&&T.trim()&&(e.preventDefault(),er(T.trim()))})}function li(){let e=B();if(!e||!_?.morePop||_.morePop.hidden)return;let t=e?.data?.character_book??e?.character_book,n=!!(t?.entries&&(Array.isArray(t.entries)?t.entries.length>0:Object.keys(t.entries).length>0)),r=lr(e),i=c(e).length,a=V();_.morePop.innerHTML=`
        <button type="button" data-more-act="view-avatar"><i class="fa-regular fa-eye"></i>查看原图头像</button>
        <button type="button" data-more-act="edit-avatar"><i class="fa-solid fa-camera"></i>更换角色头像</button>
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="world-tab"><i class="fa-solid fa-globe"></i>关联世界书</button>
        <button type="button" data-more-act="personas-tab"><i class="fa-regular fa-face-smile"></i>关联用户设定</button>
        <button type="button" data-more-act="rename"><i class="fa-solid fa-pen"></i>重命名角色卡</button>
        <button type="button" data-more-act="duplicate"><i class="fa-regular fa-clone"></i>复制角色卡</button>
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="replace-file"><i class="fa-solid fa-file-arrow-up"></i>替换 / 更新（本地文件）</button>
        <button type="button" data-more-act="replace-url"><i class="fa-solid fa-link"></i>替换 / 更新（外部链接）</button>
        <button type="button" data-more-act="convert-persona"><i class="fa-solid fa-user-plus"></i>转换为用户设定</button>
        <button type="button" data-more-act="import-tags"><i class="fa-solid fa-tags"></i>导入内嵌标签${i>0?`（${i}）`:``}</button>
        ${n?`<button type="button" data-more-act="import-lore"><i class="fa-solid fa-book-bookmark"></i>导入内嵌世界书</button>`:``}
        <button type="button" data-more-act="assistant"><i class="fa-solid fa-wand-magic-sparkles"></i>切换欢迎页助理</button>
        ${r?`<button type="button" data-more-act="source"><i class="fa-solid fa-arrow-up-right-from-square"></i>打开来源链接</button>`:``}
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="overrides"${a?``:` title="需先进入该角色对话"`}><i class="fa-solid fa-sliders"></i>角色设置覆盖${a?``:`（对话中可用）`}</button>
        <button type="button" data-more-act="gallery"${a?``:` title="需先进入该角色对话"`}><i class="fa-regular fa-images"></i>展示图库${a?``:`（对话中可用）`}</button>
        <button type="button" data-more-act="native-edit"><i class="fa-solid fa-address-card"></i>打开完整编辑</button>`}function ui(e){let t=re(e.avatar),n=ae(t?.playSeconds)||`0分钟`,r=m(t?.totalChars)||`未统计`,a=t?.msgCount?`${t.msgCount} 条消息`:`—`,o=(t?.totalChars??0)>0,s=t?.charPct??0,c=t?.userPct??0;return`
        <div class="st-stats-box">
            <div class="st-stats-head">
                <span class="st-stats-title"><i class="fa-solid fa-chart-simple"></i> 游玩与字数统计</span>
                <button type="button" class="st-d-link" data-act="recalc-stats"${S?` disabled`:``}>
                    <i class="fa-solid fa-rotate${S?` fa-spin`:``}"></i>
                    ${S?`统计中…`:`扫描统计`}
                </button>
            </div>
            <div class="st-stats-kpis">
                <div class="st-kpi">
                    <span class="st-kpi-val">${i(n)}</span>
                    <span class="st-kpi-lab">累计游玩时长</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${i(r)}</span>
                    <span class="st-kpi-lab">聊天总字数</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${i(a)}</span>
                    <span class="st-kpi-lab">互动消息数</span>
                </div>
            </div>
            ${o?`
            <div class="st-ratio">
                <div class="st-ratio-bar" title="角色 ${s}% / 用户 ${c}%">
                    <span class="st-ratio-char" style="width:${s}%"></span>
                    <span class="st-ratio-user" style="width:${c}%"></span>
                </div>
                <div class="st-ratio-legend">
                    <span><i class="st-r-dot is-char"></i>角色 ${s}%（${i(m(t.charChars)||`0字`)}）</span>
                    <span><i class="st-r-dot is-user"></i>用户 ${c}%（${i(m(t.userChars)||`0字`)}）</span>
                </div>
            </div>`:`<div class="st-ratio-empty">点击右上角「扫描统计」或进入对话后，将自动汇总角色/用户消息字数与占比。</div>`}
        </div>`}function di(e){if(e==null||e===``)return``;let t=String(e).trim();if(!t)return``;if(/^\d{10,13}$/.test(t)){let e=t.length===10?Number(t)*1e3:Number(t),n=p(e);if(n)return n;try{return new Date(e).toLocaleString()}catch{return t}}return t}async function ea(e){let t=B(),n=l();if(!t||!e||A||j)return;let r=String(e).replace(/\.jsonl$/i,``).trim();if(!r)return;let i=``;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(`
        <h3 style="margin:0 0 8px;">输入聊天的新名称：</h3>
        <p style="margin:0 0 4px;opacity:.82;font-size:.92em;">注意：与其他聊天记录重名会导致失败。</p>
        <p style="margin:0;opacity:.72;font-size:.88em;">此举会将此聊天与标记为“检查点”的聊天解绑（无需添加 .jsonl 后缀）。</p>`,n.POPUP_TYPE.INPUT,r,{okButton:`确定`,cancelButton:`取消`});i=typeof e==`string`?e:``}else i=String(window.prompt(`输入聊天的新名称（无需添加 .jsonl 后缀）：`,r)??``);let a=i.trim().replace(/\.jsonl$/i,``).trim();if(!a||a===r)return;if(r.localeCompare(a,void 0,{sensitivity:`base`})===0){R(`warning`,`新名称与原名称相同（忽略大小写），未作修改`);return}if(b.some(e=>e.fileName!==r&&e.fileName.localeCompare(a,void 0,{sensitivity:`base`})===0)){R(`warning`,`已存在名为「${a}」的聊天记录，请换一个名称`);return}let o=t.avatar,s=v,c=V(s),d=String(n?.chatId??``).replace(/\.jsonl$/i,``).trim(),f=c&&d===r,ee=String(t.chat??``).replace(/\.jsonl$/i,``).trim()===r;j=r,y===`chats`&&X();try{let e=await L(),i=``;if(ie()&&typeof e?.renameGroupOrCharacterChat==`function`){let t=await e.renameGroupOrCharacterChat({characterId:s,groupId:null,oldFileName:r,newFileName:a,loader:!1});if(!t){j=null,v!==null&&y===`chats`&&X();return}i=String(t).replace(/\.jsonl$/i,``).trim()}else{f&&typeof e?.saveChatConditional==`function`&&await e.saveChatConditional();let s=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},l=await fetch(`/api/chats/rename`,{method:`POST`,headers:s,body:JSON.stringify({is_group:!1,avatar_url:o,original_file:`${r}.jsonl`,renamed_file:`${a}.jsonl`})}),u=null;try{u=await l.json()}catch{u=null}if(!l.ok||u?.error)throw Error(u?.details||(typeof u?.error==`string`?u.error:`HTTP ${l.status}`));if(i=String(u?.sanitizedFileName||a).replace(/\.jsonl$/i,``).trim(),ee){if(t.chat=i,c){let e=document.getElementById(`selected_chat_pole`);(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.value=i)}await rn(o,{chat:i})}f&&typeof e?.reloadCurrentChat==`function`&&await e.reloadCurrentChat(),await n?.eventSource?.emit?.(n?.eventTypes?.CHAT_RENAMED,{avatarId:o,groupId:null,oldFileName:`${r}.jsonl`,newFileName:`${i}.jsonl`})}u(o,r,i),j=null,R(`success`,`已将聊天记录重命名为「${i}」`);let l=B();l&&l.avatar===o&&(await la(l),Z(),X()),z()}catch(e){j=null,v!==null&&y===`chats`&&X(),R(`error`,`重命名聊天记录失败：${e?.message||e}`)}}async function ta(e){let t=B(),n=l();if(!t||!e||A||j)return;let r=String(e).replace(/\.jsonl$/i,``).trim();if(!r)return;let a=r===String(t.chat??``).replace(/\.jsonl$/i,``).trim(),o=`
        <p style="margin:0 0 6px;">确定要删除聊天记录 <strong>${i(r)}</strong> 吗？</p>
        <p style="margin:0;opacity:.72;">${a?`这是该角色当前的默认最新存档，删除后酒馆会自动切换到下一条存档或新建空白对话，此操作不可撤销。`:`删除后该聊天记录文件将被永久移除，此操作不可撤销。`}</p>`,s=!1;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(o,n.POPUP_TYPE.CONFIRM,``,{okButton:`确认删除`,cancelButton:`取消`});s=e===(n.POPUP_RESULT?.AFFIRMATIVE??1)||e===!0}else s=window.confirm(`确定要删除聊天记录「${r}」吗？此操作不可撤销。`);if(!s)return;let c=t.avatar,u=v;A=r,y===`chats`&&X();try{let e=await L();if(typeof e?.deleteCharacterChat==`function`)await e.deleteCharacterChat(c,r);else if(typeof e?.deleteCharacterChatByName==`function`)await e.deleteCharacterChatByName(u,r);else{let e=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},t=await fetch(`/api/chats/delete`,{method:`POST`,headers:e,body:JSON.stringify({chatfile:`${r}.jsonl`,avatar_url:c})});if(!t.ok)throw Error(`HTTP ${t.status}`);await n?.eventSource?.emit?.(n?.eventTypes?.CHAT_DELETED,r)}ee(c,r),A=null,R(`success`,`已删除聊天记录「${r}」`);let t=B();t&&t.avatar===c&&(await la(t),b.length>0&&!S&&ua(t),Z(),X()),z()}catch(e){A=null,v!==null&&y===`chats`&&X(),R(`error`,`删除聊天记录失败：${e?.message||e}`)}}function na(e){let t=String(e.chat??``).replace(/\.jsonl$/i,``),n=re(e.avatar),r=C.trim().toLowerCase(),a=r?b.filter(e=>e.fileName.toLowerCase().includes(r)||e.preview.toLowerCase().includes(r)):b,o=``;return o=x?`<div class="st-d-empty st-chats-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载历史聊天与分支…</div>`:a.length===0?`<div class="st-d-empty">${b.length===0?`该角色还没有保存的聊天记录，点击下方「进入最新对话」自动新建。`:`没有匹配的聊天记录。`}</div>`:a.map(e=>{let r=e.fileName===t,a=n?.chats?.[e.fileName],o=a?.totalChars?`<span>${i(m(a.totalChars))}</span>`:``,s=di(e.lastMes),c=A===e.fileName,l=j===e.fileName,u=!!(A||j);return`
                    <div class="st-chat-item${r?` is-active`:``}" role="button" tabindex="0" data-chat-file="${i(e.fileName)}">
                        <div class="st-chat-top">
                            <span class="st-chat-name">
                                ${e.isBranch?`<i class="fa-solid fa-code-branch st-branch-ico" title="分支/检查点"></i>`:`<i class="fa-regular fa-comments st-chat-ico"></i>`}
                                <span>${i(e.fileName)}</span>
                            </span>
                            ${r?`<span class="st-chat-pill">默认最新</span>`:``}
                            ${e.isBranch?`<span class="st-chat-pill is-branch">分支</span>`:``}
                            <button type="button" class="st-chat-rename-btn" data-rename-chat="${i(e.fileName)}" title="重命名此聊天记录" aria-label="重命名聊天记录 ${i(e.fileName)}"${u?` disabled`:``}>
                                <i class="${l?`fa-solid fa-spinner fa-spin`:`fa-solid fa-pen`}"></i>
                            </button>
                            <button type="button" class="st-chat-del-btn" data-del-chat="${i(e.fileName)}" title="删除此聊天记录" aria-label="删除聊天记录 ${i(e.fileName)}"${u?` disabled`:``}>
                                <i class="${c?`fa-solid fa-spinner fa-spin`:`fa-regular fa-trash-can`}"></i>
                            </button>
                        </div>
                        ${e.preview?`<div class="st-chat-preview">${i(e.preview)}</div>`:``}
                        <div class="st-chat-meta">
                            <span>${e.messageCount} 条消息</span>
                            ${o}
                            ${e.fileSize?`<span>${i(e.fileSize)}</span>`:``}
                            ${s?`<span class="st-chat-date">${i(s)}</span>`:``}
                        </div>
                    </div>`}).join(``),`
        ${ui(e)}
        <section class="st-d-section st-chats-sec">
            <div class="st-chats-head">
                <h4 class="st-d-h">全部聊天记录 / 分支（${b.length}）</h4>
                <div class="st-chats-head-ops">
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="open-timeline" title="查看分支与存档时间线"${b.length===0&&!x?` disabled`:``}>
                        <i class="fa-solid fa-diagram-project"></i> 时间线
                    </button>
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-chat">
                        <i class="fa-solid fa-plus"></i> 新开对话
                    </button>
                </div>
            </div>
            ${b.length>3?`<input type="search" class="st-chat-search" placeholder="筛选存档名或消息预览…" value="${i(C)}">`:``}
            <div class="st-chat-list">${o}</div>
        </section>`}function ra(e){let t=H(e),n=l(),r=V(),a=r?String(n?.chatMetadata?.world_info??``):``,o=dt(),s=en(),c=U(e),u=o.filter(e=>!c.includes(e)&&e!==t.world),d=!(!t.world||s&&!o.includes(t.world)),f=!!(t.world&&s&&!o.includes(t.world)),ee=!(!a||s&&!o.includes(a)),te=!!(e.shallow&&M===e.avatar),p=Array.isArray(t.characterBook?.entries)?t.characterBook.entries.length:t.characterBook?.entries&&typeof t.characterBook.entries==`object`?Object.keys(t.characterBook.entries).length:0,m=e=>`<option value="">（未绑定）</option>`+(e&&s&&!o.includes(e)?`<option value="${i(e)}" selected>${i(e)}（世界书已不存在）</option>`:``)+o.map(t=>`<option value="${i(t)}"${t===e?` selected`:``}>${i(t)}</option>`).join(``),h=String(t.characterBook?.name||`未命名`).trim();return`
        <div class="st-d-world-wrap">
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-globe"></i> 角色主世界书</h4>
                        <span class="st-d-card-s">${f?`原绑定世界书已不存在，可重新选择或导入内嵌`:`对话时自动激活`}</span>
                    </div>
                    <div class="st-d-card-ops">
                        ${p>0?`<button type="button" class="st-btn ${d?`st-btn-ghost`:`st-btn-primary`} st-btn-xs" data-act="import-embed-lore" title="内嵌世界书「${i(h)}」（共 ${p} 条），点击导入并绑定为主世界书"><i class="fa-solid fa-download"></i> 导入内嵌</button>`:``}
                        ${d?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${i(t.world)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-primary-world"><i class="fa-solid fa-plus"></i> 新建并绑定</button>
                    </div>
                </div>
                <select class="st-d-select" data-bind="primary-world">
                    ${m(t.world)}
                </select>
                ${p>0?`<div class="st-d-embed-meta">
                               <i class="fa-solid fa-book-bookmark"></i>
                               <span>角色卡内嵌世界书：<strong>${i(h)}</strong> · 共 ${p} 条</span>
                           </div>`:te?`<div class="st-d-embed-meta">
                                 <i class="fa-solid fa-spinner fa-spin"></i>
                                 <span>正在检查角色卡内嵌世界书…</span>
                             </div>`:``}
            </div>

            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-layer-group"></i> 附加世界书</h4>
                        <span class="st-d-card-s">与主世界书同时生效，可多选</span>
                    </div>
                </div>
                ${c.length>0?`<div class="st-d-aux-chips">
                               ${c.map(e=>`
                               <span class="st-d-aux-chip">
                                   <button type="button" class="st-d-aux-open" data-open-world="${i(e)}" title="打开世界书">${i(e)}</button>
                                   <button type="button" class="st-d-aux-rm" data-rm-aux="${i(e)}" title="移除绑定"><i class="fa-solid fa-xmark"></i></button>
                               </span>`).join(``)}
                           </div>`:``}
                ${u.length>0?`<select class="st-d-select" data-bind="add-aux-world">
                               <option value="">+ 选择并添加一本附加世界书…</option>
                               ${u.map(e=>`<option value="${i(e)}">${i(e)}</option>`).join(``)}
                           </select>`:c.length===0?`<span class="st-d-empty-inline">暂未绑定附加世界书</span>`:``}
            </div>

            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-passport"></i> 当前聊天世界书</h4>
                        <span class="st-d-card-s">仅对当前存档生效</span>
                    </div>
                    ${r&&ee?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${i(a)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                </div>
                ${r?`<select class="st-d-select" data-bind="chat-world">${m(a)}</select>`:`<div class="st-d-inline-note">
                               <span>进入该角色对话后即可直接切换或解绑当前聊天世界书。</span>
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="enter-for-chat-world">进入最新对话</button>
                           </div>`}
            </div>
        </div>`}function ia(e){let t=l(),n=t?.powerUserSettings,r=n?.personas&&typeof n.personas==`object`?Object.entries(n.personas):[],a=n?.persona_descriptions??{},o=t?.userAvatar||``;return r.length===0?`<div class="st-d-empty">还没有用户设定，可在「用户设定」中添加，或点击上方「更多 → 转换为用户设定」。</div>`:`
        <section class="st-d-section">
            <div class="st-chats-head">
                <h4 class="st-d-h">关联用户设定（关联后进入该角色对话将自动切换）</h4>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="convert-to-persona">
                    <i class="fa-solid fa-user-plus"></i> 转为新用户设定
                </button>
            </div>
            <div class="st-p-list">${r.map(([t,n])=>{let r=a[t]??{},s=(Array.isArray(r.connections)?r.connections:[]).some(t=>t?.type===`character`&&t?.id===e.avatar),c=t===o,l=r.title?` · ${r.title}`:``,u=String(r.description??``).trim();return`
                <div class="st-p-row${s?` is-linked`:``}">
                    <img class="st-p-avatar" src="/User Avatars/${encodeURIComponent(t)}" alt="" loading="lazy">
                    <div class="st-p-info">
                        <div class="st-p-name">
                            <span>${i(n)}${i(l)}</span>
                            ${c?`<span class="st-chat-pill">当前使用</span>`:``}
                            ${s?`<span class="st-chat-pill is-branch">已关联此卡</span>`:``}
                        </div>
                        ${u?`<div class="st-p-desc">${i(u)}</div>`:``}
                    </div>
                    <div class="st-p-ops">
                        <button type="button" class="st-btn ${s?`st-btn-primary`:`st-btn-ghost`} st-btn-xs" data-toggle-persona="${i(t)}">
                            ${s?`取消关联`:`关联到此卡`}
                        </button>
                        ${c?``:`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-use-persona="${i(t)}">立即使用</button>`}
                    </div>
                </div>`}).join(``)}</div>
        </section>`}function aa(e){let t=H(e);return`
        <div class="st-d-edit-form">
            <div class="st-d-meta-grid">
                <label class="st-d-field">
                    <span class="st-d-h">创作者（Creator）</span>
                    <input type="text" class="st-d-input" data-edit-field="creator" value="${i(t.creator)}" placeholder="作者名（可选）">
                </label>
                <label class="st-d-field">
                    <span class="st-d-h">版本号（Version）</span>
                    <input type="text" class="st-d-input" data-edit-field="character_version" value="${i(t.version)}" placeholder="如 1.0.0（可选）">
                </label>
            </div>
            <label class="st-d-field">
                <span class="st-d-h">角色描述（Description）</span>
                <textarea class="st-d-textarea" rows="7" data-edit-field="description" placeholder="输入角色的外貌、背景与人设描述…">${i(t.description)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">性格摘要（Personality）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="personality" placeholder="输入简短性格摘要（可选）…">${i(t.personality)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">情景（Scenario）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="scenario" placeholder="输入当前对话背景情景（可选）…">${i(t.scenario)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">系统提示词覆盖（System Prompt）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="system_prompt" placeholder="留空则使用全局预设系统提示词…">${i(t.systemPrompt)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">后置历史指令（Post-History Instructions）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="post_history_instructions" placeholder="插入在聊天历史之后的指令（可选）…">${i(t.postHistory)}</textarea>
            </label>
        </div>`}function oa(e){let t=H(e),n=t.greetings.length===0?`<div class="st-d-empty">暂无备选开场白，点击右上角「新增备选开场白」添加。</div>`:t.greetings.map((e,n)=>`
                <div class="st-d-alt-card">
                    <div class="st-d-alt-head">
                        <span class="st-d-alt-idx">备选开场白 #${n+1}</span>
                        <span class="st-d-alt-len">${String(e??``).length} 字</span>
                        <div class="st-d-alt-ops">
                            ${n>0?`<button type="button" class="st-icon-btn st-d-alt-btn" data-alt-act="up" data-alt-idx="${n}" title="上移"><i class="fa-solid fa-arrow-up"></i></button>`:``}
                            ${n<t.greetings.length-1?`<button type="button" class="st-icon-btn st-d-alt-btn" data-alt-act="down" data-alt-idx="${n}" title="下移"><i class="fa-solid fa-arrow-down"></i></button>`:``}
                            <button type="button" class="st-icon-btn st-d-alt-btn is-danger" data-alt-act="delete" data-alt-idx="${n}" title="删除此备选开场白">
                                <i class="fa-regular fa-trash-can"></i>
                            </button>
                        </div>
                    </div>
                    <textarea class="st-d-textarea" rows="4" data-alt-greeting-idx="${n}" placeholder="输入第 ${n+1} 条备选开场白…">${i(e)}</textarea>
                </div>`).join(``);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">默认开场白（First Message）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="first_mes" placeholder="输入角色的默认第一条开场白…">${i(t.firstMes)}</textarea>
            </label>
            <div class="st-d-alt-section">
                <div class="st-chats-head">
                    <h4 class="st-d-h">备选开场白（${t.greetings.length}）</h4>
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-alt-act="add">
                        <i class="fa-solid fa-plus"></i> 新增备选开场白
                    </button>
                </div>
                <div class="st-d-alt-list">${n}</div>
            </div>
        </div>`}function sa(e){let t=H(e);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">示例对话（Messages Example）</span>
                <textarea class="st-d-textarea is-code" rows="13" data-edit-field="mes_example" placeholder="<START>&#10;{{user}}: ...&#10;{{char}}: ...">${i(t.example)}</textarea>
            </label>
        </div>`}function ca(e){let t=H(e),n=t.depthPrompt;return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">创作者备注（Creator Notes，不发送给模型）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="creator_notes" placeholder="记录角色卡用法说明、推荐预设或游玩备注…">${i(t.notes)}</textarea>
            </label>
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-note-sticky"></i> 角色深度注释（Character's Note）</h4>
                        <span class="st-d-card-s">按指定深度注入上下文</span>
                    </div>
                </div>
                <textarea class="st-d-textarea" rows="4" data-edit-dp="prompt" placeholder="留空则不注入角色深度注释…">${i(n.prompt)}</textarea>
                <div class="st-d-dp-row">
                    <label class="st-d-dp-item">
                        <span>注入深度（Depth）</span>
                        <input type="number" class="st-d-input st-d-dp-num" min="0" max="999" step="1" data-edit-dp="depth" value="${i(n.depth)}">
                    </label>
                    <label class="st-d-dp-item">
                        <span>消息角色（Role）</span>
                        <select class="st-d-select st-d-dp-sel" data-edit-dp="role">
                            <option value="system"${n.role===`system`?` selected`:``}>System</option>
                            <option value="user"${n.role===`user`?` selected`:``}>User</option>
                            <option value="assistant"${n.role===`assistant`?` selected`:``}>Assistant</option>
                        </select>
                    </label>
                </div>
            </div>
        </div>`}function X(){let e=B();if(!e||!_)return;let t={chats:na,world:ra,personas:ia,overview:aa,greetings:oa,example:sa,notes:ca};_.body.innerHTML=(t[y]??na)(e);for(let e of _.tabs)e.classList.toggle(`is-active`,e.dataset.tab===y);let n=_.body.querySelector(`.st-chat-search`);n&&n.addEventListener(`input`,()=>{C=n.value,X();let e=_.body.querySelector(`.st-chat-search`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))})}function Z(){let e=l(),t=B();if(!t||!_)return;let n=H(t,e),r=a(t),o=[n.creator?`作者 ${n.creator}`:``,n.version?`v${n.version}`:``,p(t.date_last_chat)].filter(Boolean).join(` · `);_.cover.innerHTML=`
        <div class="st-d-cover-wrap${k?` is-uploading`:``}">
            <button type="button" class="st-d-cover-btn" data-avatar-act="view" title="点击查看原图头像">
                <img src="${i(s(t))}" alt="${i(n.name)}">
                <span class="st-d-cover-zoom" aria-hidden="true"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
            </button>
            <button type="button" class="st-d-cover-edit" data-avatar-act="replace" title="更换头像"${k?` disabled`:``}>
                <i class="fa-solid ${k?`fa-spinner fa-spin`:`fa-camera`}"></i>
            </button>
        </div>`,_.title.textContent=n.name,_.sub.textContent=o||`未开始阅读`;let c=new Set(Array.isArray(e?.tagMap?.[t.avatar])?e.tagMap[t.avatar]:[]),u=n.tags.map(e=>{let t=c.has(e.id);return`<span class="st-d-tag"${e.color?` style="border-color:${i(e.color)}"`:``}>
                ${e.color?`<i class="st-d-tag-dot" style="background:${i(e.color)}"></i>`:``}
                <span>${i(e.name)}</span>
                ${t?`<button type="button" class="st-d-tag-rm" data-rm-tag-id="${i(e.id)}" title="移除标签"><i class="fa-solid fa-xmark"></i></button>`:``}
            </span>`}).join(``);_.tags.innerHTML=`${u}<button type="button" class="st-d-tag-add" data-head-act="tags"><i class="fa-solid fa-plus"></i> 标签</button>`,_.favBtn.classList.toggle(`is-fav`,r),_.favBtn.title=r?`取消收藏`:`加入收藏`,_.favBtn.innerHTML=`<i class="${r?`fa-solid`:`fa-regular`} fa-star"></i><span>${r?`已收藏`:`收藏`}</span>`;let d=dt(),f=en(),ee=!(!n.world||f&&!d.includes(n.world)),te=V()?String(e?.chatMetadata?.world_info??``):``,m=!(!te||f&&!d.includes(te));_.worldBtn.classList.toggle(`is-bound`,ee||m);let h=document.body.classList.contains(`st-shelf-open`);_.openBtn.textContent=h?`进入最新对话`:`返回阅读`}async function la(e){let t=e.avatar;x=!0,b=[],X();try{let n=await d(e);if(B()?.avatar!==t)return;b=n}catch{b=[]}finally{x=!1,v!==null&&y===`chats`&&X()}let n=re(t);(!n||n.totalChars===0)&&b.length>0&&!S&&await ua(e)}async function ua(t){if(!S&&t){S=!0,y===`chats`&&X();try{await e(t,b.length?b:null)}finally{S=!1,v!==null&&y===`chats`&&X()}}}async function da(e,{tab:t=`chats`}={}){if(!_)return;let n=Number(e),r=l()?.characters?.[n];Number.isFinite(n)&&r&&(await G(),W(`idle`),v=n,y=t,T=C=``,k=O=D=E=!1,j=A=null,Y(null),J(),q(),g.classList.add(`is-open`),g.setAttribute(`aria-hidden`,`false`),h(),M=r.shallow?r.avatar:null,Z(),X(),r.shallow&&tn(n,r.avatar).then(()=>{v===n&&$()&&(Z(),X(),w===`more`&&li())}),I().then(()=>{v===n&&$()&&(Z(),y===`world`&&X(),E&&J())}).catch(()=>{}),la(r))}function eo(e={}){let t=Number(l()?.characterId);Number.isFinite(t)&&l()?.characters?.[t]&&da(t,e)}function Q(){g&&(G(),W(`idle`),Y(null),k=O=D=E=!1,M=j=A=null,J(),q(),g.classList.remove(`is-open`),g.setAttribute(`aria-hidden`,`true`),h(),v=null)}function to(){return $()?O?(O=!1,q(),!0):E&&!D?(E=!1,J(),!0):w?(Y(null),!0):(Q(),!0):!1}function $(){return!!g?.classList.contains(`is-open`)}function no({onOpenChat:e,onNewChat:t,onOpenTimeline:n,onOpenWorldInfo:r,onOpenNativeChars:i,onChanged:a}={}){if(!(g||document.getElementById(oe))){F=e??null,rt=t??null,it=n??null,at=r??null,ot=i??null,st=a??null,g=document.createElement(`div`),g.id=oe,g.className=`st-shell-root`,g.setAttribute(`aria-hidden`,`true`),g.innerHTML=`
        <div class="st-d-veil"></div>
        <div class="st-d-modal" role="dialog" aria-label="角色卡详情与管理">
            <header class="st-d-head">
                <div class="st-d-head-main">
                    <div class="st-d-cover"></div>
                    <div class="st-d-id">
                        <div class="st-d-title-row">
                            <h3 class="st-d-name"></h3>
                            <button type="button" class="st-icon-btn st-d-close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
                        </div>
                        <div class="st-d-sub"></div>
                        <div class="st-d-tags-wrap">
                            <div class="st-d-tags"></div>
                            <div class="st-d-pop st-d-tag-pop" hidden></div>
                        </div>
                    </div>
                </div>

                <div class="st-d-actions">
                    <button type="button" class="st-d-act-btn st-d-fav-btn" data-head-act="fav" title="收藏角色卡">
                        <i class="fa-regular fa-star"></i><span>收藏</span>
                    </button>
                    <div class="st-d-actions-main">
                        <button type="button" class="st-d-act-btn st-d-world-btn" data-head-act="world-tab" title="管理关联世界书">
                            <i class="fa-solid fa-globe"></i><span>世界书</span>
                        </button>
                        <div class="st-d-pop-wrap">
                            <button type="button" class="st-d-act-btn" data-head-act="export" title="导出角色卡">
                                <i class="fa-solid fa-file-export"></i><span>导出</span><i class="fa-solid fa-chevron-down st-d-caret"></i>
                            </button>
                            <div class="st-d-pop st-d-export-pop" hidden>
                                <button type="button" data-export-fmt="png"><i class="fa-regular fa-image"></i>导出为 PNG 角色卡</button>
                                <button type="button" data-export-fmt="json"><i class="fa-solid fa-file-code"></i>导出为 JSON 角色卡</button>
                            </div>
                        </div>
                        <button type="button" class="st-d-act-btn" data-head-act="duplicate" title="复制角色卡">
                            <i class="fa-regular fa-clone"></i><span>复制</span>
                        </button>
                        <div class="st-d-pop-wrap">
                            <button type="button" class="st-d-act-btn" data-head-act="more" title="更多操作">
                                <i class="fa-solid fa-ellipsis"></i><span>更多</span><i class="fa-solid fa-chevron-down st-d-caret"></i>
                            </button>
                            <div class="st-d-pop st-d-more-pop" hidden></div>
                        </div>
                    </div>
                    <button type="button" class="st-d-act-btn is-danger" data-head-act="delete" title="删除角色卡">
                        <i class="fa-solid fa-trash-can"></i><span>删除</span>
                    </button>
                </div>
            </header>

            <nav class="st-d-tabs">
                ${se.map(e=>`<button type="button" class="st-d-tab" data-tab="${e.id}">${e.label}</button>`).join(``)}
            </nav>

            <div class="st-d-body"></div>

            <footer class="st-d-foot">
                <span class="st-d-save-status is-idle" aria-live="polite"></span>
                <div class="st-d-foot-acts">
                    <button type="button" class="st-btn st-btn-ghost" data-act="close">关闭</button>
                    <button type="button" class="st-btn st-btn-primary" data-act="open-chat">进入最新对话</button>
                </div>
            </footer>

            <div class="st-del-overlay" hidden></div>
        </div>
        <div class="st-d-avatar-overlay" hidden></div>`,document.body.appendChild(g),_={modal:g.querySelector(`.st-d-modal`),head:g.querySelector(`.st-d-head`),body:g.querySelector(`.st-d-body`),cover:g.querySelector(`.st-d-cover`),title:g.querySelector(`.st-d-name`),sub:g.querySelector(`.st-d-sub`),tags:g.querySelector(`.st-d-tags`),favBtn:g.querySelector(`.st-d-fav-btn`),worldBtn:g.querySelector(`.st-d-world-btn`),tagPop:g.querySelector(`.st-d-tag-pop`),exportPop:g.querySelector(`.st-d-export-pop`),morePop:g.querySelector(`.st-d-more-pop`),tabs:[...g.querySelectorAll(`.st-d-tab`)],openBtn:g.querySelector(`[data-act="open-chat"]`),saveStatusEl:g.querySelector(`.st-d-save-status`),delOverlay:g.querySelector(`.st-del-overlay`),avatarOverlay:g.querySelector(`.st-d-avatar-overlay`)},g.querySelector(`.st-d-veil`).addEventListener(`click`,Q),g.querySelector(`.st-d-close`).addEventListener(`click`,Q),g.querySelector(`[data-act="close"]`).addEventListener(`click`,Q),_.openBtn.addEventListener(`click`,async()=>{let e=v;await G(),Q(),e!==null&&document.body.classList.contains(`st-shelf-open`)&&F?.(e,null)}),_.modal.addEventListener(`click`,e=>{w&&(e.target.closest(`.st-d-pop, [data-head-act="tags"], [data-head-act="export"], [data-head-act="more"]`)||Y(null))}),g.querySelector(`.st-d-head`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-avatar-act]`)?.dataset.avatarAct;if(t===`view`){e.stopPropagation(),ar();return}if(t===`replace`){e.stopPropagation(),or();return}let n=e.target.closest(`[data-rm-tag-id]`);if(n){e.stopPropagation();let t=(l()?.tags??[]).find(e=>e?.id===n.dataset.rmTagId);t&&dn(t,!0);return}let r=e.target.closest(`[data-head-act]`)?.dataset.headAct;if(r===`fav`)return void on();if(r===`world-tab`)Y(null),y=`world`,X();else if(r===`duplicate`)Y(null),nr();else if(r===`delete`)Y(null),E=!0,I().then(()=>J()).catch(()=>J());else if(r===`tags`||r===`export`||r===`more`){e.stopPropagation();let t=e.target.closest(`[data-head-act]`);Y(w===r?null:r,t)}}),_.head?.querySelector(`.st-d-actions`)?.addEventListener(`scroll`,()=>{(w===`export`||w===`more`)&&Y(null)},{passive:!0}),_.tagPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-create-tag]`);if(t){er(t.dataset.createTag);return}let n=e.target.closest(`[data-toggle-tag-id]`);if(n){let e=l(),t=B(),r=(e?.tags??[]).find(e=>e?.id===n.dataset.toggleTagId),i=!!e?.tagMap?.[t?.avatar]?.includes(n.dataset.toggleTagId);r&&dn(r,i)}}),_.exportPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-export-fmt]`);t&&tr(t.dataset.exportFmt)}),_.morePop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-more-act]`)?.dataset.moreAct;if(t){if(t===`view-avatar`)ar();else if(t===`edit-avatar`)or();else if(t===`world-tab`)Y(null),y=`world`,X();else if(t===`personas-tab`)Y(null),y=`personas`,X();else if(t===`rename`)rr();else if(t===`duplicate`)Y(null),nr();else if(t===`replace-file`)sr();else if(t===`replace-url`)cr();else if(t===`convert-persona`)ti();else if(t===`import-tags`)ur();else if(t===`import-lore`)dr();else if(t===`assistant`)ei();else if(t===`source`){let e=lr(B());Y(null),e&&window.open(e,`_blank`,`noopener`)}else(t===`overrides`||t===`gallery`||t===`native-edit`)&&ii(t)}}),_.delOverlay.addEventListener(`change`,e=>{e.target.matches(`input[type="checkbox"]`)&&ai()}),_.delOverlay.addEventListener(`click`,e=>{if(e.target===_.delOverlay&&!D){E=!1,J();return}let t=e.target.closest(`[data-del-act]`)?.dataset.delAct;t===`cancel`&&!D?(E=!1,J()):t===`confirm`&&oi()}),_.avatarOverlay.addEventListener(`click`,e=>{if(e.target===_.avatarOverlay){O=!1,q();return}let t=e.target.closest(`[data-av-act]`)?.dataset.avAct;t===`close`?(O=!1,q()):t===`replace`&&or()});for(let e of _.tabs)e.addEventListener(`click`,()=>{y=e.dataset.tab,X()});_.body.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rename-chat]`);if(t&&v!==null){e.stopPropagation(),ea(t.dataset.renameChat);return}let n=e.target.closest(`[data-del-chat]`);if(n&&v!==null){e.stopPropagation(),ta(n.dataset.delChat);return}let r=e.target.closest(`[data-chat-file]`);if(r&&v!==null){let e=v,t=r.dataset.chatFile;Q(),F?.(e,t);return}let i=e.target.closest(`[data-open-world]`);if(i){let e=i.dataset.openWorld;Q(),at?.(e);return}let a=e.target.closest(`[data-rm-aux]`);if(a){let e=B();e&&ln(U(e).filter(e=>e!==a.dataset.rmAux));return}let o=e.target.closest(`[data-toggle-persona]`);if(o){ni(o.dataset.togglePersona);return}let s=e.target.closest(`[data-use-persona]`);if(s){ri(s.dataset.usePersona);return}let c=e.target.closest(`[data-alt-act]`);if(c){let e=B();if(!e)return;let t=c.dataset.altAct,n=[...H(e).greetings],r=Number(c.dataset.altIdx);if(t===`add`){n.push(``),K(`alternate_greetings`,n,{immediate:!0}),X();let e=_.body.querySelectorAll(`[data-alt-greeting-idx]`);e[e.length-1]?.focus();return}if(!Number.isInteger(r)||r<0||r>=n.length)return;t===`delete`?n.splice(r,1):t===`up`&&r>0?[n[r-1],n[r]]=[n[r],n[r-1]]:t===`down`&&r<n.length-1&&([n[r],n[r+1]]=[n[r+1],n[r]]),K(`alternate_greetings`,n,{immediate:!0}),X();return}let l=e.target.closest(`[data-act]`)?.dataset.act;if(l===`recalc-stats`&&v!==null){let e=B();e&&ua(e)}else if(l===`open-timeline`&&v!==null){let e=v;G().then(()=>{Q(),it?.(e)})}else if(l===`new-chat`&&v!==null){let e=v;G().then(()=>{Q(),rt?.(e)})}else if(l===`new-primary-world`)cn();else if(l===`import-embed-lore`)dr();else if(l===`enter-for-chat-world`&&v!==null){let e=v;G().then(()=>{Q(),F?.(e,null)})}else l===`convert-to-persona`&&ti()}),_.body.addEventListener(`input`,e=>{let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement){if(t.dataset.editField)K(t.dataset.editField,t.value);else if(t.dataset.altGreetingIdx!==void 0){let e=B(),n=Number(t.dataset.altGreetingIdx);if(!e||!Number.isInteger(n)||n<0)return;let r=[...H(e).greetings];r[n]=t.value;let i=t.closest(`.st-d-alt-card`)?.querySelector(`.st-d-alt-len`);i&&(i.textContent=`${t.value.length} 字`),K(`alternate_greetings`,r)}else if(t.dataset.editDp===`prompt`)K(`depth_prompt`,{prompt:t.value});else if(t.dataset.editDp===`depth`){let e=Number(t.value);Number.isFinite(e)&&e>=0&&K(`depth_prompt`,{depth:Math.round(e)})}}}),_.body.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `||e.target.closest(`button, input, select, textarea, a`))return;let t=e.target.closest(`[data-chat-file]`);if(t&&v!==null){e.preventDefault();let n=v,r=t.dataset.chatFile;Q(),F?.(n,r)}}),_.body.addEventListener(`change`,e=>{let t=e.target.closest(`[data-edit-dp="role"]`);if(t instanceof HTMLSelectElement){K(`depth_prompt`,{role:t.value},{immediate:!0});return}let n=e.target.closest(`[data-bind]`);if(!n)return;let r=n.dataset.bind;if(r===`primary-world`)sn(n.value);else if(r===`add-aux-world`){let e=n.value,t=B();if(e&&t){let n=U(t);n.includes(e)||ln([...n,e])}}else r===`chat-world`&&un(n.value)})}}function ro(){g?.remove(),g=null,h(),j=A=v=_=null,b=[]}export{Q as close,H as getField,to as handleBack,$ as isOpen,no as mount,da as open,eo as openCurrent,ro as unmount};