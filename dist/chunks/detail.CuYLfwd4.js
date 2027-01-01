import{Cn as e,Ct as t,Dt as n,En as r,Et as i,On as a,P as o,St as s,Tn as c,Tt as l,_n as u,_t as d,bn as f,bt as p,dn as m,fn as h,gn as g,gt as ee,hn as te,ht as ne,it as re,mn as _,pn as ie,un as ae,vn as oe,wn as se,wt as ce,xt as le,yt as ue}from"../index.js";var de=`st-detail`,et=[{id:`chats`,label:`存档与统计`},{id:`world`,label:`世界书`},{id:`personas`,label:`用户设定`},{id:`overview`,label:`概览`},{id:`greetings`,label:`开场白`},{id:`example`,label:`示例`},{id:`notes`,label:`作者注释`}],v=null,y=null,b=null,x=`chats`,S=[],tt=!1,C=!1,nt=``,w=null,rt=null,it=null,T=``,E=!1,D=!1,O=null,k=null,A=!1,j=!1,M=null,N=null,P=null,F=null,at=0,ot=`idle`,st=0,ct=Promise.resolve(),I=null,lt=null,ut=null,dt=null,en=null,tn=null,nn=null,rn=null,an=null,on=null;async function L(){return I||(I=await a(()=>import(`/scripts/world-info.js`),[],import.meta.url)),I}async function sn(){return lt||(lt=await a(()=>import(`/scripts/tags.js`),[],import.meta.url)),lt}async function cn(){return ut||(ut=await a(()=>import(`/scripts/personas.js`),[],import.meta.url)),ut}async function ln(){return dt||(dt=await a(()=>import(`/script.js`),[],import.meta.url)),dt}function R(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function z(){on?.()}function B(){return b===null?null:u()?.characters?.[b]??null}function un(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}function V(e=b){let t=u()?.characterId;return t==null||t===``?!1:Number(t)===Number(e)}function H(e,t=u()){let n=e?.data??{},r=n.extensions?.depth_prompt&&typeof n.extensions.depth_prompt==`object`?n.extensions.depth_prompt:null,i=Number(r?.depth);return{name:e?.name??n.name??`未命名`,creator:n.creator??e?.creator??``,version:n.character_version??``,description:e?.description??n.description??``,personality:e?.personality??n.personality??``,scenario:e?.scenario??n.scenario??``,firstMes:e?.first_mes??n.first_mes??``,example:e?.mes_example??n.mes_example??``,notes:n.creator_notes??e?.creatorcomment??``,systemPrompt:n.system_prompt??``,postHistory:n.post_history_instructions??``,greetings:Array.isArray(n.alternate_greetings)?n.alternate_greetings:[],depthPrompt:{prompt:String(r?.prompt??``),depth:Number.isFinite(i)?i:4,role:String(r?.role||`system`)},tags:g(e,t),world:n.extensions?.world??``,characterBook:n.character_book??e?.character_book??null}}function dn(){return Array.isArray(I?.world_names)?I.world_names:[]}function er(){return Array.isArray(I?.world_names)}async function tr(e,t){let n=u(),r=n?.characters?.[e];if(!r||r.avatar!==t||!r.shallow)return!1;P=t;try{let r=await ln();typeof r?.unshallowCharacter==`function`&&await r.unshallowCharacter(e);let i=u()?.characters?.[e];if(i&&i.avatar===t&&i.shallow){let r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/get`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:t})});if(i.ok){let n=await i.json();n&&typeof n==`object`&&u()?.characters?.[e]?.avatar===t&&(u().characters[e]=n)}}return!0}catch(e){return console.warn(`[BetterTavern UI] 加载完整角色卡数据失败:`,e),!1}finally{P===t&&(P=null)}}function nr(e){let t=un(e),n=I?.world_info?.charLore;if(!Array.isArray(n)||!t)return[];let r=n.find(e=>e?.name===t);return Array.isArray(r?.extraBooks)?[...r.extraBooks]:[]}function rr(e,t){if(!e)return[];let n=u()?.characters??[],r=Array.isArray(I?.world_info?.charLore)?I.world_info.charLore:[],i=new Set;for(let t of r)t?.name&&Array.isArray(t.extraBooks)&&t.extraBooks.includes(e)&&i.add(t.name);let a=[];for(let r of n)r&&r.avatar!==t&&(r?.data?.extensions?.world===e||i.size>0&&i.has(un(r)))&&a.push(r.name||r.avatar);return a}async function ir(e,t){let n=u(),r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:r,body:JSON.stringify({avatar:e,...t})});if(!i.ok)throw Error(`HTTP ${i.status}`)}function U(e,t=``){ot=e,clearTimeout(st),st=0;let n=y?.saveStatusEl;n&&(n.className=`st-d-save-status is-${e}`,e===`pending`?n.innerHTML=`<i class="fa-regular fa-pen-to-square"></i><span>待保存…</span>`:e===`saving`?n.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i><span>正在保存…</span>`:e===`saved`?(n.innerHTML=`<i class="fa-solid fa-check"></i><span>已自动保存</span>`,st=window.setTimeout(()=>{ot===`saved`&&y?.saveStatusEl&&(y.saveStatusEl.className=`st-d-save-status is-idle`,y.saveStatusEl.innerHTML=``,ot=`idle`)},2400)):n.innerHTML=e===`error`?`<i class="fa-solid fa-triangle-exclamation"></i><span>保存失败${t?`（${_(t)}）`:``}</span>`:``)}function ar(e,t){if(!V())return;let n=(e,t)=>{if(t===void 0)return;let n=document.getElementById(e);(n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement)&&(n.value=String(t))},r=t.data??{};n(`description_textarea`,r.description),n(`personality_textarea`,r.personality),n(`scenario_pole`,r.scenario),n(`firstmessage_textarea`,r.first_mes),n(`mes_example_textarea`,r.mes_example),n(`creator_notes_textarea`,r.creator_notes),n(`system_prompt_textarea`,r.system_prompt),n(`post_history_instructions_textarea`,r.post_history_instructions),n(`creator_textarea`,r.creator),n(`character_version_textarea`,r.character_version);let i=r.extensions?.depth_prompt;i&&(n(`depth_prompt_prompt`,i.prompt),n(`depth_prompt_depth`,i.depth),n(`depth_prompt_role`,i.role));try{let t=u();t?.eventSource?.emit&&t?.eventTypes?.CHARACTER_EDITED&&t.eventSource.emit(t.eventTypes.CHARACTER_EDITED,{detail:{id:b,character:e}})}catch{}}function W(){clearTimeout(at),at=0;let e=F;if(!e)return ct;F=null;let t={...e.top};return(Object.keys(e.data).length>0||e.depthPrompt)&&(t.data={...e.data},e.depthPrompt&&(t.data.extensions={...t.data.extensions??{},depth_prompt:{...e.depthPrompt}})),U(`saving`),ct=ct.catch(()=>{}).then(async()=>{try{await ir(e.avatar,t);let n=u()?.characters?.find(t=>t?.avatar===e.avatar);n&&ar(n,t),F||U(`saved`),z()}catch(e){console.warn(`[BetterTavern UI] 自动保存角色卡字段失败:`,e),U(`error`,e?.message||`网络异常`),R(`error`,`自动保存失败：${e?.message||e}`)}})}function G(e,t,{immediate:n=!1}={}){let r=B();if(r&&r.avatar){if(F&&F.avatar!==r.avatar&&W(),r.data=r.data||{},F||(F={avatar:r.avatar,idx:b,top:{},data:{},depthPrompt:null}),new Set([`description`,`personality`,`scenario`,`first_mes`,`mes_example`]).has(e)){let n=String(t??``);r[e]=n,r.data[e]=n,F.top[e]=n,F.data[e]=n}else if(e===`creator_notes`){let e=String(t??``);r.creatorcomment=e,r.data.creator_notes=e,F.top.creatorcomment=e,F.data.creator_notes=e}else if(e===`creator`){let e=String(t??``);r.creator=e,r.data.creator=e,F.data.creator=e,Q()}else if(e===`character_version`){let e=String(t??``);r.data.character_version=e,F.data.character_version=e,Q()}else if(e===`system_prompt`||e===`post_history_instructions`){let n=String(t??``);r.data[e]=n,F.data[e]=n}else if(e===`alternate_greetings`){let e=Array.isArray(t)?t.map(e=>String(e??``)):[];r.data.alternate_greetings=e,F.data.alternate_greetings=e}else if(e===`depth_prompt`){r.data.extensions=r.data.extensions||{};let e={...r.data.extensions.depth_prompt&&typeof r.data.extensions.depth_prompt==`object`?r.data.extensions.depth_prompt:{prompt:``,depth:4,role:`system`},...t};r.data.extensions.depth_prompt=e,F.depthPrompt={...e}}else return;n?W():(U(`pending`),clearTimeout(at),at=window.setTimeout(()=>{W()},650))}}async function or(){let e=B();if(!e)return;let t=!f(e);try{if(await ir(e.avatar,{fav:t}),e.fav=t,V()){let e=document.getElementById(`favorite_button`);e?.classList.toggle(`fav_on`,t),e?.classList.toggle(`fav_off`,!t)}Q(),z(),R(`success`,t?`已收藏「${e.name}」`:`已取消收藏「${e.name}」`)}catch(e){R(`error`,`切换收藏失败：${e.message}`)}}async function sr(e,{silent:t=!1}={}){let n=B();if(n)try{await ir(n.avatar,{data:{extensions:{world:e||``}}}),n.data=n.data||{},n.data.extensions=n.data.extensions||{},n.data.extensions.world=e||``,Q(),Z(),z(),t||R(`success`,e?`已绑定主世界书「${e}」`:`已解除主世界书绑定`)}catch(e){R(`error`,`绑定主世界书失败：${e.message}`)}}async function cr(){let e=B();if(!e)return;let t=u(),n=`${e.name||`角色`} 世界书`,r=``;if(typeof t?.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(`输入要新建并绑定的世界书名称：`,t.POPUP_TYPE.INPUT,n,{okButton:`创建并绑定`,cancelButton:`取消`});r=typeof e==`string`?e.trim():``}else r=String(window.prompt(`输入要新建并绑定的世界书名称：`,n)??``).trim();if(r)try{let e=await L();typeof e.createNewWorldInfo==`function`&&await e.createNewWorldInfo(r,{interactive:!1}),typeof e.updateWorldInfoList==`function`&&await e.updateWorldInfoList(),await sr(r)}catch(e){R(`error`,`新建世界书失败：${e.message}`)}}async function lr(e){let t=B();if(t)try{let n=await L(),r=un(t);typeof n.charSetAuxWorlds==`function`&&n.charSetAuxWorlds(r,e),Z(),z()}catch(e){R(`error`,`更新附加世界书失败：${e.message}`)}}async function ur(e){let t=u();if(t&&V())try{let n=(await L()).METADATA_KEY||`world_info`;e?(t.chatMetadata[n]=e,document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.add(`world_set`))):(delete t.chatMetadata[n],document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.remove(`world_set`))),await t.saveMetadata?.(),Q(),Z(),R(`success`,e?`已绑定当前聊天世界书「${e}」`:`已解除当前聊天世界书绑定`)}catch(e){R(`error`,`绑定聊天世界书失败：${e.message}`)}}async function dr(e,t){let n=B();if(n&&e)try{let r=await sn();t?r.removeTagFromEntity?.(e,n.avatar):r.addTagsToEntity?.(e,n.avatar),Q(),da(),z()}catch(e){R(`error`,`更新标签失败：${e.message}`)}}async function ei(e){let t=String(e??``).trim(),n=B(),r=u();if(!t||!n||!r||!Array.isArray(r.tags))return;let i=r.tags.find(e=>e?.name?.toLowerCase()===t.toLowerCase());i||(i={id:typeof r.uuidv4==`function`?r.uuidv4():`tag-${Date.now()}`,name:t,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...r.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()},r.tags.push(i));try{(await sn()).addTagsToEntity?.(i,n.avatar),r.saveSettingsDebounced?.(),T=``,Q(),da(),z(),R(`success`,`已添加标签「${i.name}」`)}catch(e){R(`error`,`创建标签失败：${e.message}`)}}async function ti(e){let t=B(),n=u();if(t&&n){X(null);try{let r=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/export`,{method:`POST`,headers:r,body:JSON.stringify({format:e,avatar_url:t.avatar})});if(!i.ok)throw Error(`HTTP ${i.status}`);let a=await i.blob(),o=t.avatar.replace(/\.png$/i,`.${e}`),s=document.createElement(`a`);s.href=URL.createObjectURL(a),s.download=o,document.body.appendChild(s),s.click(),URL.revokeObjectURL(s.href),s.remove(),R(`success`,`已导出 ${o}`)}catch(e){R(`error`,`导出角色卡失败：${e.message}`)}}}async function ni(){let e=B();if(e)try{let t=await ln();typeof t.duplicateCharacter==`function`&&(await t.duplicateCharacter({avatar:e.avatar}),z())}catch(e){R(`error`,`复制角色卡失败：${e.message}`)}}function K(){let e=B();if(!y?.renOverlay)return;if(!O||!e){y.renOverlay.hidden=!0,y.renOverlay.innerHTML=``;return}let t=!!O.busy;if(y.renOverlay.hidden=!1,y.renOverlay.innerHTML=`
        <div class="st-del-dialog st-ren-dialog" role="dialog" aria-label="重命名角色卡">
            <header class="st-del-head">
                <i class="fa-solid fa-pen"></i>
                <h4>重命名角色卡</h4>
            </header>
            <div class="st-del-body">
                <div class="st-ren-field">
                    <label class="st-ren-label" for="st-ren-name-input">新角色名称</label>
                    <input type="text" id="st-ren-name-input" class="st-ren-input" name="ren-name" value="${_(O.name)}" placeholder="输入新的角色名称" autocomplete="off" spellcheck="false"${t?` disabled`:``}>
                    ${O.error?`<div class="st-ren-err">${_(O.error)}</div>`:``}
                </div>
                <label class="st-del-opt">
                    <input type="checkbox" name="ren-chats"${O.renameChats?` checked`:``}${t?` disabled`:``}>
                    <span>
                        <strong>同步更新历史聊天中的角色名称</strong>
                        <em>仅更新历史消息里的角色署名，不改动聊天内容与世界书。</em>
                    </span>
                </label>
            </div>
            <footer class="st-del-foot">
                <button type="button" class="st-btn st-btn-ghost" data-ren-act="cancel"${t?` disabled`:``}>取消</button>
                <button type="button" class="st-btn st-btn-primary" data-ren-act="confirm"${t?` disabled`:``}>
                    ${t?`<i class="fa-solid fa-spinner fa-spin"></i> 重命名中…`:`<i class="fa-solid fa-check"></i> 确认重命名`}
                </button>
            </footer>
        </div>`,!t){let e=y.renOverlay.querySelector(`input[name="ren-name"]`);e instanceof HTMLInputElement&&requestAnimationFrame(()=>{e.focus(),e.select()})}}async function ri(e,t,n,r){let i=u();if(!i||!e)return{total:0,failed:0};let a=await p(e);if(!Array.isArray(a)||a.length===0)return{total:0,failed:0};let o=typeof i.getRequestHeaders==`function`?i.getRequestHeaders():{"Content-Type":`application/json`},s=0;for(let e of a){let a=String(e?.fileName??``).replace(/\.jsonl$/i,``).trim();if(a)try{let e=await fetch(`/api/chats/get`,{method:`POST`,headers:o,body:JSON.stringify({ch_name:r,file_name:a,avatar_url:n}),cache:`no-cache`});if(!e.ok)throw Error(`HTTP ${e.status}`);let s=await e.json();if(!Array.isArray(s)||s.length===0)continue;for(let e of s)e&&typeof e==`object`&&(`chat_metadata`in e&&!(`mes`in e)||e.is_user||e.is_system||e.extra?.type===`narrator`||e.name!==void 0&&(e.name=r));i.eventSource?.emit&&i.eventTypes?.CHARACTER_RENAMED_IN_PAST_CHAT&&await i.eventSource.emit(i.eventTypes.CHARACTER_RENAMED_IN_PAST_CHAT,s,t,n);let c=await fetch(`/api/chats/save`,{method:`POST`,headers:o,body:JSON.stringify({ch_name:r,file_name:a,chat:s,avatar_url:n}),cache:`no-cache`});if(!c.ok)throw Error(`HTTP ${c.status}`)}catch(e){s+=1,console.warn(`[BetterTavern UI] 更新历史聊天署名失败 (${a}):`,e)}}return{total:a.length,failed:s}}async function ii(){let e=B(),t=u();if(!e||!t||!O||O.busy)return;let n=String(O.name??``).trim();if(!n){O.error=`请输入新的角色名称`,K();return}if(n===e.name){O=null,K();return}let r=await ln(),i=V();if(i&&(r?.is_send_press||t?.streamingProcessor)){R(`warning`,`当前正在生成回复，请等待完成后再重命名`);return}O.busy=!0,O.error=``,K();let o=e.avatar,s=un(e),c=i?String(u()?.chatId||e.chat||``).trim():``,d=!!O.renameChats,f=re();try{await W();let e=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},f=await fetch(`/api/characters/rename`,{method:`POST`,headers:e,body:JSON.stringify({avatar_url:o,new_name:n})});if(!f.ok)throw Error(`HTTP ${f.status}`);let p=await f.json(),h=String(p?.avatar||``).trim();if(!h)throw Error(`未返回新的角色文件名`);let g=h.replace(/\.[^.]+$/,``);try{let e=await sn();typeof e?.renameTagKey==`function`&&e.renameTagKey(o,h)}catch{}o!==h&&t.tagMap&&Object.prototype.hasOwnProperty.call(t.tagMap,o)&&(t.tagMap[h]||(t.tagMap[h]=t.tagMap[o]),delete t.tagMap[o],t.saveSettingsDebounced?.());try{let e=(await L())?.world_info?.charLore?.find(e=>e?.name===s);e&&s!==g&&(e.name=g,t.saveSettingsDebounced?.())}catch{}try{let e=t.extensionSettings?.note?.chara?.find(e=>e?.name===s);e&&s!==g&&(e.name=g,t.saveSettingsDebounced?.())}catch{}if(l(o,h,n),t.eventSource?.emit&&t.eventTypes?.CHARACTER_RENAMED)try{await t.eventSource.emit(t.eventTypes.CHARACTER_RENAMED,o,h)}catch{}i&&typeof r.setCharacterId==`function`&&r.setCharacterId(void 0),typeof r.getCharacters==`function`&&await r.getCharacters();let ee=(u()?.characters??[]).findIndex(e=>e?.avatar===h);if(ee>=0&&(b=ee),i&&ee>=0&&typeof r.selectCharacterById==`function`){await r.selectCharacterById(ee);let e=String(u()?.chatId||``).trim();c&&e!==c&&typeof r.openCharacterChat==`function`&&await r.openCharacterChat(c)}try{let e=await a(()=>import(`/scripts/group-chats.js`),[],import.meta.url);typeof e?.renameGroupMember==`function`&&await e.renameGroupMember(o,h,n)}catch{}let te=B(),ne=null;d&&te&&(ne=await ri(te,o,h,n),i&&typeof r.reloadCurrentChat==`function`&&await r.reloadCurrentChat()),m(h),O=null,K(),Q(),Z(),te&&ts(te),z(),ne?ne.failed>0?R(`warning`,`已重命名为「${n}」，有 ${ne.failed} 条历史聊天署名更新失败`):R(`success`,`已重命名为「${n}」并更新历史聊天署名`):R(`success`,`已重命名为「${n}」`)}catch(e){O&&(O.busy=!1,O.error=`重命名失败：${e?.message||e}`,K()),R(`error`,`重命名失败：${e?.message||e}`)}finally{f()}}async function ai(){{let e=B();e&&(X(null),O={name:String(e.name??``),renameChats:!1,busy:!1,error:``},K())}}function oi(e,t){let n=u(),r=typeof n?.getThumbnailUrl==`function`?n.getThumbnailUrl(`avatar`,e):`/thumbnail?type=avatar&file=${encodeURIComponent(e)}`,i=`/characters/${encodeURIComponent(e)}`;fetch(r,{method:`GET`,cache:`reload`}).catch(()=>{}),fetch(i,{method:`GET`,cache:`reload`}).catch(()=>{});let a=encodeURIComponent(e);for(let n of document.querySelectorAll(`img`)){if(!(n instanceof HTMLImageElement))continue;let r=n.getAttribute(`src`)||``;if(r&&(r.includes(a)||r.includes(e))&&(r.startsWith(`/thumbnail`)||r.startsWith(`/characters/`))){let e=r.replace(/([?&])(v|t)=\d+/g,`$1`).replace(/[?&]$/,``);n.src=`${e}${e.includes(`?`)?`&`:`?`}v=${t}`}}}function q(){let e=B();if(!y?.avatarOverlay)return;if(!A||!e){y.avatarOverlay.hidden=!0,y.avatarOverlay.innerHTML=``;return}let t=H(e),n=te(e),r=h(e);y.avatarOverlay.hidden=!1,y.avatarOverlay.innerHTML=`
        <div class="st-av-dialog" role="dialog" aria-label="查看角色头像">
            <div class="st-av-stage">
                <img class="st-av-img" src="${_(n)}" alt="${_(t.name)}">
            </div>
            <div class="st-av-bar">
                <span class="st-av-title">${_(t.name)}</span>
                <div class="st-av-acts">
                    <button type="button" class="st-btn st-btn-primary" data-av-act="replace"${j?` disabled`:``}>
                        <i class="fa-solid ${j?`fa-spinner fa-spin`:`fa-camera`}"></i>
                        <span>${j?`上传中…`:`更换头像`}</span>
                    </button>
                    <button type="button" class="st-btn st-btn-ghost" data-av-act="close">关闭</button>
                </div>
            </div>
        </div>`;let i=y.avatarOverlay.querySelector(`.st-av-img`);i instanceof HTMLImageElement&&r&&r!==n&&i.addEventListener(`error`,()=>{i.dataset.fallbackUsed||(i.dataset.fallbackUsed=`1`,i.src=r)},{once:!0})}function si(){B()&&(X(null),A=!0,q())}function ci(){let e=B(),t=u();if(!e||!e.avatar||!t||j)return;X(null);let n=e.avatar,r=document.createElement(`input`);r.type=`file`,r.accept=`image/png,image/jpeg,image/webp,image/gif,image/avif,image/*`,r.addEventListener(`change`,async()=>{let e=r.files?.[0];if(e&&e.size!==0){j=!0,Q(),q();try{let r=new FormData;r.append(`avatar`,e,e.name),r.append(`avatar_url`,n);let i=await fetch(`/api/characters/edit-avatar`,{method:`POST`,headers:ae(t),body:r,cache:`no-cache`});if(!i.ok)throw Error(`HTTP ${i.status}`);let a=m(n);if(oi(n,a),V())try{t?.eventSource?.emit&&t?.eventTypes?.CHARACTER_EDITED&&t.eventSource.emit(t.eventTypes.CHARACTER_EDITED,{detail:{id:b,character:B()}})}catch{}Q(),q(),z(),R(`success`,`已更换角色头像`)}catch(e){R(`error`,`更换头像失败：${e?.message||e}`)}finally{j=!1,Q(),q()}}}),r.click()}function J(){let e=B();if(!y?.repOverlay)return;if(!k||!e){y.repOverlay.hidden=!0,y.repOverlay.innerHTML=``;return}let t=H(e),n=k.mode===`url`,r=!!k.busy,i=String(t.world||``).trim();if(y.repOverlay.hidden=!1,y.repOverlay.innerHTML=`
        <div class="st-del-card st-rep-card" role="dialog" aria-label="确认更新角色卡">
            <div class="st-del-head">
                <span class="st-del-ico st-rep-ico"><i class="fa-solid fa-arrows-rotate"></i></span>
                <div class="st-del-head-txt">
                    <h4>更新角色卡「${_(t.name)}」</h4>
                    <p>${n?`输入新版角色卡链接。聊天记录、标签、收藏与聊天世界书均会自动保留。`:`将使用 <strong>${_(k.file?.name||``)}</strong> 更新此卡。聊天记录、标签、收藏与聊天世界书均会自动保留。`}</p>
                </div>
            </div>

            <div class="st-del-opts">
                ${n?`<div class="st-del-group">
                               <div class="st-del-group-head">
                                   <span><i class="fa-solid fa-link"></i> 角色卡链接</span>
                               </div>
                               <input type="url" class="st-rep-url-input" name="rep-url" value="${_(k.url)}" placeholder="https://..." spellcheck="false"${r?` disabled`:``}>
                           </div>`:``}

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-shield-halved"></i> 旧版备份</span>
                        <em>推荐开启</em>
                    </div>
                    <label class="st-del-opt${k.backupOld?` is-checked`:``}">
                        <input type="checkbox" name="rep-backup"${k.backupOld?` checked`:``}${r?` disabled`:``}>
                        <div>
                            <span class="st-del-opt-t">备份旧版到「备份」标签</span>
                            <span class="st-del-opt-s">${k.backupOld?`旧卡与旧世界书会自动归档到「备份」标签`:`不备份旧版，确认后直接替换原卡`}</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 世界书处理</span>
                        <em>不覆盖旧书</em>
                    </div>
                    <label class="st-del-opt${k.worldPolicy===`import-new`?``:` is-checked`}">
                        <input type="radio" name="rep-world" value="keep"${k.worldPolicy===`import-new`?``:` checked`}${r?` disabled`:``}>
                        <div>
                            <span class="st-del-opt-t">保留旧卡原有世界书绑定</span>
                            <span class="st-del-opt-s">${i?`继续绑定「${_(i)}」，不改动书内条目`:`保持当前无绑定状态`}</span>
                        </div>
                    </label>
                    <label class="st-del-opt${k.worldPolicy===`import-new`?` is-checked`:``}">
                        <input type="radio" name="rep-world" value="import-new"${k.worldPolicy===`import-new`?` checked`:``}${r?` disabled`:``}>
                        <div>
                            <span class="st-del-opt-t">使用新版内嵌世界书</span>
                            <span class="st-del-opt-s">${k.backupOld&&i?`备份旧世界书「${_(i)}」至「备份」分组，并启用新版世界书`:`导入新版内嵌世界书并绑定，重名时自动另存`}</span>
                        </div>
                    </label>
                </div>
            </div>

            <div class="st-del-acts">
                <button type="button" class="st-btn st-btn-ghost" data-rep-act="cancel"${r?` disabled`:``}>取消</button>
                <button type="button" class="st-btn st-btn-primary" data-rep-act="confirm"${r?` disabled`:``}>
                    <i class="fa-solid ${r?`fa-spinner fa-spin`:`fa-arrows-rotate`}"></i>
                    ${r?`正在更新…`:k.backupOld?`备份旧版并更新`:`直接替换更新`}
                </button>
            </div>
        </div>`,n&&!r){let e=y.repOverlay.querySelector(`.st-rep-url-input`);e instanceof HTMLInputElement&&(e.focus(),e.select())}}async function li(){let e=B();if(!e||!k||k.busy)return;let t=k.mode===`url`;if(t){let e=y.repOverlay?.querySelector(`.st-rep-url-input`),t=String(e?.value??k.url??``).trim();if(!t){R(`warning`,`请输入有效的角色卡链接`);return}k.url=t}await W();let n=e.avatar,r=e.name||n;k.busy=!0,J();try{let n=t?await d({targetChar:e,url:k.url,backupOld:!!k.backupOld,worldPolicy:k.worldPolicy}):await ee({targetChar:e,file:k.file,backupOld:!!k.backupOld,worldPolicy:k.worldPolicy}),i=(u()?.characters??[]).findIndex(e=>e?.avatar===n.avatar);i>=0&&(b=i),k=null,J(),Q(),Z(),z(),R(`success`,`已更新角色卡「${B()?.name||r}」${n.notes?.length?`（${n.notes.join(` · `)}）`:``}`)}catch(e){k&&(k.busy=!1,J()),R(`error`,`更新角色卡失败：${e?.message||e}`)}}async function ui(){if(!B())return;X(null);let e=document.createElement(`input`);e.type=`file`,e.accept=`.png,.json,.charx,.yaml,.yml,.byaf`,e.addEventListener(`change`,()=>{let t=e.files?.[0];t&&(k={mode:`file`,file:t,url:``,backupOld:!0,worldPolicy:`import-new`,busy:!1},J())}),e.click()}async function di(){let e=B();e&&(X(null),k={mode:`url`,file:null,url:ea(e),backupOld:!0,worldPolicy:`import-new`,busy:!1},J())}function ea(e){let t=e?.data?.extensions??{},n=t?.chub?.full_path;return n?`https://chub.ai/characters/${n}`:String(t?.source_url||t?.url||``).trim()}async function ta(){let e=B();if(e){X(null);try{let t=await sn();typeof t.importTags==`function`&&(await t.importTags(e,{importSetting:t.tag_import_setting?.ASK??1}),Q(),z())}catch(e){R(`error`,`导入标签失败：${e.message}`)}}}async function na(){let e=B();if(u(),!e||e.shallow&&b!==null&&(await tr(b,e.avatar),!(e=B())))return;let t=e?.data?.character_book??e?.character_book;if(!t||!t.entries||(Array.isArray(t.entries)?t.entries.length===0:Object.keys(t.entries).length===0))R(`info`,`该角色卡没有内嵌世界书。`);else{X(null);try{let n=await L(),r=String(t.name||`${e.name} 内嵌世界书`).trim(),i=Array.isArray(t.entries)?t:{...t,entries:Object.values(t.entries)},o=typeof n.convertCharacterBook==`function`?n.convertCharacterBook(i):{entries:{}};if(typeof n.saveWorldInfo==`function`){let t=await ne(r,o,{wiMod:n,updateList:!0});await sr(t,{silent:!0});try{let{accountStorage:t}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);t.setItem(`AlertWI_${e.avatar}`,`true`)}catch{}R(`success`,`已导入内嵌世界书「${t}」并绑定为主世界书${t===r?``:`（重名已自动另存）`}`)}}catch(e){R(`error`,`导入内嵌世界书失败：${e.message}`)}}}async function ra(){let e=B();if(e){X(null);try{let{accountStorage:t}=await a(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);t.getItem(`assistant`)===e.avatar?(t.removeItem(`assistant`),R(`info`,`已取消「${e.name}」的欢迎页助理`)):(t.setItem(`assistant`,e.avatar),R(`success`,`已将「${e.name}」设为欢迎页助理`)),eo()}catch(e){R(`error`,`设置欢迎页助理失败：${e.message}`)}}}async function ia(){let e=b;if(e!==null){X(null);try{let t=await cn();typeof t.convertCharacterToPersona==`function`&&(await t.convertCharacterToPersona(e),Z())}catch(e){R(`error`,`转换为用户设定失败：${e.message}`)}}}async function aa(e){let t=B(),n=u();if(!t||!n?.powerUserSettings)return;let r=n.powerUserSettings;r.persona_descriptions=r.persona_descriptions||{},r.persona_descriptions[e]=r.persona_descriptions[e]||{description:``,position:0,depth:2,role:0,lorebook:``,title:``,connections:[]};let i=Array.isArray(r.persona_descriptions[e].connections)?r.persona_descriptions[e].connections:[];i.some(e=>e?.type===`character`&&e?.id===t.avatar)?r.persona_descriptions[e].connections=i.filter(e=>e?.type!==`character`||e?.id!==t.avatar):r.persona_descriptions[e].connections=[...i,{type:`character`,id:t.avatar}],n.saveSettingsDebounced?.(),Z()}async function oa(e){try{let t=await cn();typeof t.setUserAvatar==`function`&&(await t.setUserAvatar(e),Z())}catch(e){R(`error`,`切换用户设定失败：${e.message}`)}}async function sa(e){let t=b,n=B();if(t!==null&&n){if(X(null),e===`native-edit`)$(),V(t)?an?.():(an?.(),R(`info`,`可在角色管理中点击「${n.name}」进行完整编辑`));else if(e===`overrides`||e===`gallery`){let n=u();if(!V(t)){R(`info`,`「${e===`overrides`?`角色设置覆盖`:`展示图库`}」需先进入该角色对话`);return}if($(),e===`overrides`){let e=document.getElementById(`char-management-dropdown`),t=document.getElementById(`set_chat_character_settings`);e&&t&&(e.value=t.value,e.dispatchEvent(new Event(`change`,{bubbles:!0})))}else await n?.eventSource?.emit?.(n.eventTypes?.CHARACTER_MANAGEMENT_DROPDOWN,`gallery`)}}}function ca(){if(!y?.delOverlay)return;let e=!!y.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,t=[...y.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)];for(let e of y.delOverlay.querySelectorAll(`.st-del-opt`)){let t=e.querySelector(`input[type="checkbox"]`);e.classList.toggle(`is-checked`,!!t?.checked)}let n=[`角色卡`];e&&n.push(`全部聊天记录`),t.length>0&&n.push(`${t.length} 本绑定世界书`);let r=y.delOverlay.querySelector(`.st-del-scope`);r&&(r.innerHTML=n.map(e=>`<span class="st-del-scope-pill">${_(e)}</span>`).join(``));let i=y.delOverlay.querySelector(`[data-del-act="confirm"]`);if(i&&!D){let n=[`角色卡`];e&&n.push(`聊天记录`),t.length>0&&n.push(`${t.length}本世界书`);let r=n.length===1?`仅删角色卡`:n.join(` + `);i.innerHTML=`<i class="fa-solid fa-trash-can"></i> 确认删除（${_(r)}）`}}function Y(){let e=B(),t=u();if(!y?.delOverlay)return;if(!E||!e){y.delOverlay.hidden=!0,y.delOverlay.innerHTML=``;return}let n=H(e),r=dn(),i=new Set,a=[],o=(t,n)=>{t&&!i.has(t)&&r.includes(t)&&(i.add(t),a.push({name:t,kind:n,sharedWith:rr(t,e.avatar)}))};o(n.world,`主世界书`);for(let t of nr(e))o(t,`附加世界书`);V()&&o(String(t?.chatMetadata?.world_info??``).trim(),`当前聊天世界书`),y.delOverlay.hidden=!1,y.delOverlay.innerHTML=`
        <div class="st-del-card" role="alertdialog" aria-label="确认删除角色卡">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>删除角色卡「${_(n.name)}」？</h4>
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
                            <span class="st-del-opt-t">同步删除该角色的全部聊天记录（${S.length} 个存档）</span>
                            <span class="st-del-opt-s">不勾选则保留全部聊天记录</span>
                        </div>
                    </label>
                </div>

                <div class="st-del-group">
                    <div class="st-del-group-head">
                        <span><i class="fa-solid fa-book-atlas"></i> 绑定的世界书</span>
                        <em>可选</em>
                    </div>
                    ${a.length>0?a.map(e=>`
                        <label class="st-del-opt">
                            <input type="checkbox" name="del-world" value="${_(e.name)}">
                            <div>
                                <span class="st-del-opt-t">同步删除${e.kind}「${_(e.name)}」</span>
                                ${e.sharedWith.length>0?`<span class="st-del-opt-warn"><i class="fa-solid fa-circle-exclamation"></i> 注意：另有 ${e.sharedWith.length} 张角色卡（${_(e.sharedWith.slice(0,3).join(`、`))}${e.sharedWith.length>3?` 等`:``}）也绑定了此世界书</span>`:`<span class="st-del-opt-s">仅此角色使用 · 不勾选则保留</span>`}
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
        </div>`,ca()}async function la(){let e=B();if(!e||D)return;let t=!!y.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,n=[...y.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)].map(e=>e.value).filter(Boolean);D=!0;let r=y.delOverlay.querySelector(`[data-del-act="confirm"]`),i=y.delOverlay.querySelector(`[data-del-act="cancel"]`);r&&(r.disabled=!0,r.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在删除…`),i&&(i.disabled=!0);try{let{deleted:i,failed:a}=await ie([e.avatar],{deleteChats:t});if(i.length===0)throw Error(a[0]?.error||`删除失败，请稍后重试`);let s=0,c=0;if(n.length>0){let e=await o(n,{onProgress:(e,t)=>{r&&(r.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在清理世界书 ${e+1} / ${t}…`)}});s=e.deleted.length,c=e.failed.length,e.failed.length>0&&console.warn(`[BetterTavern UI] 删除绑定世界书部分失败:`,e.failed),e.syncError&&console.warn(`[BetterTavern UI] 删除绑定世界书后同步失败:`,e.syncError)}let l=[];l.push(t?`已清理聊天记录`:`已保留聊天记录`),s>0&&l.push(`已删除 ${s} 本绑定世界书`),c>0&&l.push(`${c} 本绑定世界书删除失败`),R(c>0?`warning`:`success`,`已删除角色「${e.name}」（${l.join(`，`)}）`),E=D=!1,$(),z()}catch(e){D=!1,Y(),R(`error`,`删除角色失败：${e.message}`)}}function ua(){if(!y||!w)return;let e=w===`tags`?y.tagPop:w===`export`?y.exportPop:w===`more`?y.morePop:null;if(!e||e.hidden)return;let t=(rt?.isConnected?rt:null)||y.head?.querySelector(`[data-head-act="${w}"]`)||(w===`tags`?y.tags:null);if(!t)return;let n=window.innerWidth<=768;se(e,t,{align:w===`more`?`end`:`start`,preferSide:`bottom`,gap:6,margin:8,maxHeight:n?380:420,boundsEl:y.modal})}function X(e,t=null){w=e,rt=e?t:null,y&&(y.tagPop.hidden=e!==`tags`,y.exportPop.hidden=e!==`export`,y.morePop.hidden=e!==`more`,e?(e===`tags`&&da(),e===`more`&&eo(),ua()):(r(y.tagPop),r(y.exportPop),r(y.morePop)))}function da(){let e=B(),t=u();if(!e||!t||!y?.tagPop||y.tagPop.hidden)return;let n=Array.isArray(t.tags)?t.tags:[],r=new Set(Array.isArray(t.tagMap?.[e.avatar])?t.tagMap[e.avatar]:[]),i=T.trim().toLowerCase(),a=i?n.filter(e=>e?.name?.toLowerCase().includes(i)):n,o=i&&n.some(e=>e?.name?.toLowerCase()===i);y.tagPop.innerHTML=`
        <div class="st-tpop-head">
            <input type="search" class="st-tpop-in" placeholder="搜索或输入新标签名回车创建…" value="${_(T)}" autocomplete="off" spellcheck="false">
        </div>
        ${i&&!o?`<button type="button" class="st-tpop-create" data-create-tag="${_(T.trim())}">
                       <i class="fa-solid fa-plus"></i> 新建并添加标签「${_(T.trim())}」
                   </button>`:``}
        <div class="st-tpop-list">
            ${a.length===0?`<div class="st-tpop-empty">暂无标签，输入名称后按回车创建</div>`:a.map(e=>{let t=r.has(e.id);return`
                                <button type="button" class="st-tpop-item${t?` is-on`:``}" data-toggle-tag-id="${_(e.id)}">
                                    <span class="st-tpop-dot"${e.color?` style="background:${_(e.color)}"`:``}></span>
                                    <span class="st-tpop-name">${_(e.name)}</span>
                                    <i class="fa-solid ${t?`fa-check`:`fa-plus`} st-tpop-ico"></i>
                                </button>`}).join(``)}
        </div>`;let s=y.tagPop.querySelector(`.st-tpop-in`);s?.focus(),s?.setSelectionRange(s.value.length,s.value.length),s?.addEventListener(`input`,()=>{T=s.value,da()}),s?.addEventListener(`keydown`,e=>{e.key===`Enter`&&T.trim()&&(e.preventDefault(),ei(T.trim()))}),ua()}function eo(){let e=B();if(!e||!y?.morePop||y.morePop.hidden)return;let t=e?.data?.character_book??e?.character_book,n=!!(t?.entries&&(Array.isArray(t.entries)?t.entries.length>0:Object.keys(t.entries).length>0)),r=ea(e),i=oe(e).length,a=V();y.morePop.innerHTML=`
        <button type="button" data-more-act="view-avatar"><i class="fa-regular fa-eye"></i>查看原图头像</button>
        <button type="button" data-more-act="edit-avatar"><i class="fa-solid fa-camera"></i>更换角色头像</button>
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="world-tab"><i class="fa-solid fa-globe"></i>关联世界书</button>
        <button type="button" data-more-act="personas-tab"><i class="fa-regular fa-face-smile"></i>关联用户设定</button>
        <button type="button" data-more-act="rename"><i class="fa-solid fa-pen"></i>重命名角色卡</button>
        <button type="button" data-more-act="duplicate"><i class="fa-regular fa-clone"></i>复制角色卡</button>
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="replace-file"><i class="fa-solid fa-file-arrow-up"></i>从文件更新角色卡</button>
        <button type="button" data-more-act="replace-url"><i class="fa-solid fa-link"></i>从链接更新角色卡</button>
        <button type="button" data-more-act="convert-persona"><i class="fa-solid fa-user-plus"></i>转换为用户设定</button>
        <button type="button" data-more-act="import-tags"><i class="fa-solid fa-tags"></i>导入内嵌标签${i>0?`（${i}）`:``}</button>
        ${n?`<button type="button" data-more-act="import-lore"><i class="fa-solid fa-book-bookmark"></i>导入内嵌世界书</button>`:``}
        <button type="button" data-more-act="assistant"><i class="fa-solid fa-wand-magic-sparkles"></i>切换欢迎页助理</button>
        ${r?`<button type="button" data-more-act="source"><i class="fa-solid fa-arrow-up-right-from-square"></i>打开来源链接</button>`:``}
        <div class="st-pop-sep"></div>
        <button type="button" data-more-act="overrides"${a?``:` title="需先进入该角色对话"`}><i class="fa-solid fa-sliders"></i>角色设置覆盖${a?``:`（对话中可用）`}</button>
        <button type="button" data-more-act="gallery"${a?``:` title="需先进入该角色对话"`}><i class="fa-regular fa-images"></i>展示图库${a?``:`（对话中可用）`}</button>
        <button type="button" data-more-act="native-edit"><i class="fa-solid fa-address-card"></i>打开完整编辑</button>`}function to(e){let n=t(e.avatar),r=le(n?.playSeconds)||`0分钟`,i=s(n?.totalChars)||`未统计`,a=n?.msgCount?`${n.msgCount} 条消息`:`—`,o=(n?.totalChars??0)>0,c=n?.charPct??0,l=n?.userPct??0;return`
        <div class="st-stats-box">
            <div class="st-stats-head">
                <span class="st-stats-title"><i class="fa-solid fa-chart-simple"></i> 游玩与字数统计</span>
                <button type="button" class="st-d-link" data-act="recalc-stats"${C?` disabled`:``}>
                    <i class="fa-solid fa-rotate${C?` fa-spin`:``}"></i>
                    ${C?`统计中…`:`扫描统计`}
                </button>
            </div>
            <div class="st-stats-kpis">
                <div class="st-kpi">
                    <span class="st-kpi-val">${_(r)}</span>
                    <span class="st-kpi-lab">累计游玩时长</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${_(i)}</span>
                    <span class="st-kpi-lab">聊天总字数</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${_(a)}</span>
                    <span class="st-kpi-lab">互动消息数</span>
                </div>
            </div>
            ${o?`
            <div class="st-ratio">
                <div class="st-ratio-bar" title="角色 ${c}% / 用户 ${l}%">
                    <span class="st-ratio-char" style="width:${c}%"></span>
                    <span class="st-ratio-user" style="width:${l}%"></span>
                </div>
                <div class="st-ratio-legend">
                    <span><i class="st-r-dot is-char"></i>角色 ${c}%（${_(s(n.charChars)||`0字`)}）</span>
                    <span><i class="st-r-dot is-user"></i>用户 ${l}%（${_(s(n.userChars)||`0字`)}）</span>
                </div>
            </div>`:`<div class="st-ratio-empty">点击「扫描统计」或进入对话后，将自动统计字数。</div>`}
        </div>`}function no(e){if(e==null||e===``)return``;let t=String(e).trim();if(!t)return``;if(/^\d{10,13}$/.test(t)){let e=t.length===10?Number(t)*1e3:Number(t),n=c(e);if(n)return n;try{return new Date(e).toLocaleString()}catch{return t}}return t}async function ro(t){let n=B(),r=u();if(!n||!t||M||N)return;let a=String(t).replace(/\.jsonl$/i,``).trim();if(!a)return;let o=``;if(typeof r?.callGenericPopup==`function`&&r.POPUP_TYPE){let e=await r.callGenericPopup(`
        <h3 style="margin:0 0 8px;">输入聊天的新名称：</h3>
        <p style="margin:0;opacity:.76;font-size:.9em;">不能与其他存档重名；重命名后将解除检查点关联。</p>`,r.POPUP_TYPE.INPUT,a,{okButton:`确定`,cancelButton:`取消`});o=typeof e==`string`?e:``}else o=String(window.prompt(`输入聊天的新名称：`,a)??``);let s=o.trim().replace(/\.jsonl$/i,``).trim();if(!s||s===a)return;if(a.localeCompare(s,void 0,{sensitivity:`base`})===0){R(`warning`,`新名称与原名称相同（忽略大小写），未作修改`);return}if(S.some(e=>e.fileName!==a&&e.fileName.localeCompare(s,void 0,{sensitivity:`base`})===0)){R(`warning`,`已存在名为「${s}」的聊天记录，请换一个名称`);return}let c=n.avatar,l=b,d=V(l),f=String(r?.chatId??``).replace(/\.jsonl$/i,``).trim(),p=d&&f===a,m=String(n.chat??``).replace(/\.jsonl$/i,``).trim()===a;N=a,x===`chats`&&Z();try{let t=await ln(),o=``;if(e()&&typeof t?.renameGroupOrCharacterChat==`function`){let e=await t.renameGroupOrCharacterChat({characterId:l,groupId:null,oldFileName:a,newFileName:s,loader:!1});if(!e){N=null,b!==null&&x===`chats`&&Z();return}o=String(e).replace(/\.jsonl$/i,``).trim()}else{p&&typeof t?.saveChatConditional==`function`&&await t.saveChatConditional();let e=typeof r?.getRequestHeaders==`function`?r.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/chats/rename`,{method:`POST`,headers:e,body:JSON.stringify({is_group:!1,avatar_url:c,original_file:`${a}.jsonl`,renamed_file:`${s}.jsonl`})}),l=null;try{l=await i.json()}catch{l=null}if(!i.ok||l?.error)throw Error(l?.details||(typeof l?.error==`string`?l.error:`HTTP ${i.status}`));if(o=String(l?.sanitizedFileName||s).replace(/\.jsonl$/i,``).trim(),m){if(n.chat=o,d){let e=document.getElementById(`selected_chat_pole`);(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.value=o)}await ir(c,{chat:o})}p&&typeof t?.reloadCurrentChat==`function`&&await t.reloadCurrentChat(),await r?.eventSource?.emit?.(r?.eventTypes?.CHAT_RENAMED,{avatarId:c,groupId:null,oldFileName:`${a}.jsonl`,newFileName:`${o}.jsonl`})}i(c,a,o),N=null,R(`success`,`已将聊天记录重命名为「${o}」`);let u=B();u&&u.avatar===c&&(await ts(u),Q(),Z()),z()}catch(e){N=null,b!==null&&x===`chats`&&Z(),R(`error`,`重命名聊天记录失败：${e?.message||e}`)}}async function io(e){let t=B(),n=u();if(!t||!e||M||N)return;let r=String(e).replace(/\.jsonl$/i,``).trim();if(!r)return;let i=r===String(t.chat??``).replace(/\.jsonl$/i,``).trim(),a=`
        <p style="margin:0 0 6px;">确定要删除聊天记录 <strong>${_(r)}</strong> 吗？</p>
        <p style="margin:0;opacity:.72;">${i?`这是当前最新存档，删除后将自动切换至其他存档或新建对话，且无法恢复。`:`删除后该聊天记录将永久移除，无法恢复。`}</p>`,o=!1;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(a,n.POPUP_TYPE.CONFIRM,``,{okButton:`确认删除`,cancelButton:`取消`});o=e===(n.POPUP_RESULT?.AFFIRMATIVE??1)||e===!0}else o=window.confirm(`确定要删除聊天记录「${r}」吗？此操作不可撤销。`);if(!o)return;let s=t.avatar,c=b;M=r,x===`chats`&&Z();try{let e=await ln();if(typeof e?.deleteCharacterChat==`function`)await e.deleteCharacterChat(s,r);else if(typeof e?.deleteCharacterChatByName==`function`)await e.deleteCharacterChatByName(c,r);else{let e=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},t=await fetch(`/api/chats/delete`,{method:`POST`,headers:e,body:JSON.stringify({chatfile:`${r}.jsonl`,avatar_url:s})});if(!t.ok)throw Error(`HTTP ${t.status}`);await n?.eventSource?.emit?.(n?.eventTypes?.CHAT_DELETED,r)}ce(s,r),M=null,R(`success`,`已删除聊天记录「${r}」`);let t=B();t&&t.avatar===s&&(await ts(t),S.length>0&&!C&&ns(t),Q(),Z()),z()}catch(e){M=null,b!==null&&x===`chats`&&Z(),R(`error`,`删除聊天记录失败：${e?.message||e}`)}}function ao(e){let n=String(e.chat??``).replace(/\.jsonl$/i,``),r=t(e.avatar),i=nt.trim().toLowerCase(),a=i?S.filter(e=>e.fileName.toLowerCase().includes(i)||e.preview.toLowerCase().includes(i)):S,o=``;return o=tt?`<div class="st-d-empty st-chats-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载历史聊天与分支…</div>`:a.length===0?`<div class="st-d-empty">${S.length===0?`还没有聊天记录，点击「进入最新对话」开始聊天。`:`没有匹配的聊天记录。`}</div>`:a.map(e=>{let t=e.fileName===n,i=r?.chats?.[e.fileName],a=i?.totalChars?`<span>${_(s(i.totalChars))}</span>`:``,o=no(e.lastMes),c=M===e.fileName,l=N===e.fileName,u=!!(M||N);return`
                    <div class="st-chat-item${t?` is-active`:``}" role="button" tabindex="0" data-chat-file="${_(e.fileName)}">
                        <div class="st-chat-top">
                            <span class="st-chat-name">
                                ${e.isBranch?`<i class="fa-solid fa-code-branch st-branch-ico" title="分支/检查点"></i>`:`<i class="fa-regular fa-comments st-chat-ico"></i>`}
                                <span>${_(e.fileName)}</span>
                            </span>
                            ${t?`<span class="st-chat-pill">默认最新</span>`:``}
                            ${e.isBranch?`<span class="st-chat-pill is-branch">分支</span>`:``}
                            <button type="button" class="st-chat-rename-btn" data-rename-chat="${_(e.fileName)}" title="重命名此聊天记录" aria-label="重命名聊天记录 ${_(e.fileName)}"${u?` disabled`:``}>
                                <i class="${l?`fa-solid fa-spinner fa-spin`:`fa-solid fa-pen`}"></i>
                            </button>
                            <button type="button" class="st-chat-del-btn" data-del-chat="${_(e.fileName)}" title="删除此聊天记录" aria-label="删除聊天记录 ${_(e.fileName)}"${u?` disabled`:``}>
                                <i class="${c?`fa-solid fa-spinner fa-spin`:`fa-regular fa-trash-can`}"></i>
                            </button>
                        </div>
                        ${e.preview?`<div class="st-chat-preview">${_(e.preview)}</div>`:``}
                        <div class="st-chat-meta">
                            <span>${e.messageCount} 条消息</span>
                            ${a}
                            ${e.fileSize?`<span>${_(e.fileSize)}</span>`:``}
                            ${o?`<span class="st-chat-date">${_(o)}</span>`:``}
                        </div>
                    </div>`}).join(``),`
        ${to(e)}
        <section class="st-d-section st-chats-sec">
            <div class="st-chats-head">
                <h4 class="st-d-h">全部聊天记录 / 分支（${S.length}）</h4>
                <div class="st-chats-head-ops">
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="open-timeline" title="查看分支与存档时间线"${S.length===0&&!tt?` disabled`:``}>
                        <i class="fa-solid fa-diagram-project"></i> 时间线
                    </button>
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-chat">
                        <i class="fa-solid fa-plus"></i> 新开对话
                    </button>
                </div>
            </div>
            ${S.length>3?`<input type="search" class="st-chat-search" placeholder="筛选存档名或消息预览…" value="${_(nt)}">`:``}
            <div class="st-chat-list">${o}</div>
        </section>`}function oo(e){let t=H(e),n=u(),r=V(),i=r?String(n?.chatMetadata?.world_info??``):``,a=dn(),o=er(),s=nr(e),c=a.filter(e=>!s.includes(e)&&e!==t.world),l=!(!t.world||o&&!a.includes(t.world)),d=!!(t.world&&o&&!a.includes(t.world)),f=!(!i||o&&!a.includes(i)),p=!!(e.shallow&&P===e.avatar),m=Array.isArray(t.characterBook?.entries)?t.characterBook.entries.length:t.characterBook?.entries&&typeof t.characterBook.entries==`object`?Object.keys(t.characterBook.entries).length:0,h=e=>`<option value="">（未绑定）</option>`+(e&&o&&!a.includes(e)?`<option value="${_(e)}" selected>${_(e)}（世界书已不存在）</option>`:``)+a.map(t=>`<option value="${_(t)}"${t===e?` selected`:``}>${_(t)}</option>`).join(``),g=String(t.characterBook?.name||`未命名`).trim();return`
        <div class="st-d-world-wrap">
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-globe"></i> 角色主世界书</h4>
                        <span class="st-d-card-s">${d?`原绑定世界书已不存在，可重新选择或导入内嵌`:`对话时自动激活`}</span>
                    </div>
                    <div class="st-d-card-ops">
                        ${m>0?`<button type="button" class="st-btn ${l?`st-btn-ghost`:`st-btn-primary`} st-btn-xs" data-act="import-embed-lore" title="内嵌世界书「${_(g)}」（共 ${m} 条），点击导入并绑定为主世界书"><i class="fa-solid fa-download"></i> 导入内嵌</button>`:``}
                        ${l?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${_(t.world)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-primary-world"><i class="fa-solid fa-plus"></i> 新建并绑定</button>
                    </div>
                </div>
                <select class="st-d-select" data-bind="primary-world">
                    ${h(t.world)}
                </select>
                ${m>0?`<div class="st-d-embed-meta">
                               <i class="fa-solid fa-book-bookmark"></i>
                               <span>角色卡内嵌世界书：<strong>${_(g)}</strong> · 共 ${m} 条</span>
                           </div>`:p?`<div class="st-d-embed-meta">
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
                ${s.length>0?`<div class="st-d-aux-chips">
                               ${s.map(e=>`
                               <span class="st-d-aux-chip">
                                   <button type="button" class="st-d-aux-open" data-open-world="${_(e)}" title="打开世界书">${_(e)}</button>
                                   <button type="button" class="st-d-aux-rm" data-rm-aux="${_(e)}" title="移除绑定"><i class="fa-solid fa-xmark"></i></button>
                               </span>`).join(``)}
                           </div>`:``}
                ${c.length>0?`<select class="st-d-select" data-bind="add-aux-world">
                               <option value="">+ 选择并添加一本附加世界书…</option>
                               ${c.map(e=>`<option value="${_(e)}">${_(e)}</option>`).join(``)}
                           </select>`:s.length===0?`<span class="st-d-empty-inline">暂未绑定附加世界书</span>`:``}
            </div>

            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-passport"></i> 当前聊天世界书</h4>
                        <span class="st-d-card-s">仅对当前存档生效</span>
                    </div>
                    ${r&&f?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${_(i)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                </div>
                ${r?`<select class="st-d-select" data-bind="chat-world">${h(i)}</select>`:`<div class="st-d-inline-note">
                               <span>进入该角色对话后即可直接切换或解绑当前聊天世界书。</span>
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="enter-for-chat-world">进入最新对话</button>
                           </div>`}
            </div>
        </div>`}function so(e){let t=u(),n=t?.powerUserSettings,r=n?.personas&&typeof n.personas==`object`?Object.entries(n.personas):[],i=n?.persona_descriptions??{},a=t?.userAvatar||``;return r.length===0?`<div class="st-d-empty">还没有用户设定，可在「用户设定」中添加，或点击上方「更多 → 转换为用户设定」。</div>`:`
        <section class="st-d-section">
            <div class="st-chats-head">
                <h4 class="st-d-h">关联用户设定（关联后进入该角色对话将自动切换）</h4>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="convert-to-persona">
                    <i class="fa-solid fa-user-plus"></i> 转为新用户设定
                </button>
            </div>
            <div class="st-p-list">${r.map(([t,n])=>{let r=i[t]??{},o=(Array.isArray(r.connections)?r.connections:[]).some(t=>t?.type===`character`&&t?.id===e.avatar),s=t===a,c=r.title?` · ${r.title}`:``,l=String(r.description??``).trim();return`
                <div class="st-p-row${o?` is-linked`:``}">
                    <img class="st-p-avatar" src="/User Avatars/${encodeURIComponent(t)}" alt="" loading="lazy">
                    <div class="st-p-info">
                        <div class="st-p-name">
                            <span>${_(n)}${_(c)}</span>
                            ${s?`<span class="st-chat-pill">当前使用</span>`:``}
                            ${o?`<span class="st-chat-pill is-branch">已关联此卡</span>`:``}
                        </div>
                        ${l?`<div class="st-p-desc">${_(l)}</div>`:``}
                    </div>
                    <div class="st-p-ops">
                        <button type="button" class="st-btn ${o?`st-btn-primary`:`st-btn-ghost`} st-btn-xs" data-toggle-persona="${_(t)}">
                            ${o?`取消关联`:`关联到此卡`}
                        </button>
                        ${s?``:`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-use-persona="${_(t)}">立即使用</button>`}
                    </div>
                </div>`}).join(``)}</div>
        </section>`}function co(e){let t=H(e);return`
        <div class="st-d-edit-form">
            <div class="st-d-meta-grid">
                <label class="st-d-field">
                    <span class="st-d-h">创作者（Creator）</span>
                    <input type="text" class="st-d-input" data-edit-field="creator" value="${_(t.creator)}" placeholder="作者名（可选）">
                </label>
                <label class="st-d-field">
                    <span class="st-d-h">版本号（Version）</span>
                    <input type="text" class="st-d-input" data-edit-field="character_version" value="${_(t.version)}" placeholder="如 1.0.0（可选）">
                </label>
            </div>
            <label class="st-d-field">
                <span class="st-d-h">角色描述（Description）</span>
                <textarea class="st-d-textarea" rows="7" data-edit-field="description" placeholder="输入角色的外貌、背景与人设描述…">${_(t.description)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">性格摘要（Personality）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="personality" placeholder="输入简短性格摘要（可选）…">${_(t.personality)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">情景（Scenario）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="scenario" placeholder="输入当前对话背景情景（可选）…">${_(t.scenario)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">系统提示词覆盖（System Prompt）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="system_prompt" placeholder="留空则使用全局预设系统提示词…">${_(t.systemPrompt)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">后置历史指令（Post-History Instructions）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="post_history_instructions" placeholder="插入在聊天历史之后的指令（可选）…">${_(t.postHistory)}</textarea>
            </label>
        </div>`}function lo(e){let t=H(e),n=t.greetings.length===0?`<div class="st-d-empty">暂无备选开场白，点击右上角「新增备选开场白」添加。</div>`:t.greetings.map((e,n)=>`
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
                    <textarea class="st-d-textarea" rows="4" data-alt-greeting-idx="${n}" placeholder="输入第 ${n+1} 条备选开场白…">${_(e)}</textarea>
                </div>`).join(``);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">默认开场白（First Message）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="first_mes" placeholder="输入角色的默认第一条开场白…">${_(t.firstMes)}</textarea>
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
        </div>`}function uo(e){let t=H(e);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">示例对话（Messages Example）</span>
                <textarea class="st-d-textarea is-code" rows="13" data-edit-field="mes_example" placeholder="<START>&#10;{{user}}: ...&#10;{{char}}: ...">${_(t.example)}</textarea>
            </label>
        </div>`}function es(e){let t=H(e),n=t.depthPrompt;return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">创作者备注（Creator Notes，不发送给模型）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="creator_notes" placeholder="记录角色卡用法说明、推荐预设或游玩备注…">${_(t.notes)}</textarea>
            </label>
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-note-sticky"></i> 角色深度注释（Character's Note）</h4>
                        <span class="st-d-card-s">按指定深度注入上下文</span>
                    </div>
                </div>
                <textarea class="st-d-textarea" rows="4" data-edit-dp="prompt" placeholder="留空则不注入角色深度注释…">${_(n.prompt)}</textarea>
                <div class="st-d-dp-row">
                    <label class="st-d-dp-item">
                        <span>注入深度（Depth）</span>
                        <input type="number" class="st-d-input st-d-dp-num" min="0" max="999" step="1" data-edit-dp="depth" value="${_(n.depth)}">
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
        </div>`}function Z(){let e=B();if(!e||!y)return;let t={chats:ao,world:oo,personas:so,overview:co,greetings:lo,example:uo,notes:es};y.body.innerHTML=(t[x]??ao)(e);for(let e of y.tabs)e.classList.toggle(`is-active`,e.dataset.tab===x);let n=y.body.querySelector(`.st-chat-search`);n&&n.addEventListener(`input`,()=>{nt=n.value,Z();let e=y.body.querySelector(`.st-chat-search`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))})}function Q(){let e=u(),t=B();if(!t||!y)return;let n=H(t,e),r=f(t),i=[n.creator?`作者 ${n.creator}`:``,n.version?`v${n.version}`:``,c(t.date_last_chat)].filter(Boolean).join(` · `);y.cover.innerHTML=`
        <div class="st-d-cover-wrap${j?` is-uploading`:``}">
            <button type="button" class="st-d-cover-btn" data-avatar-act="view" title="点击查看原图头像">
                <img src="${_(h(t))}" alt="${_(n.name)}">
                <span class="st-d-cover-zoom" aria-hidden="true"><i class="fa-solid fa-magnifying-glass-plus"></i></span>
            </button>
            <button type="button" class="st-d-cover-edit" data-avatar-act="replace" title="更换头像"${j?` disabled`:``}>
                <i class="fa-solid ${j?`fa-spinner fa-spin`:`fa-camera`}"></i>
            </button>
        </div>`,y.title.textContent=n.name,y.sub.textContent=i||`未开始阅读`;let a=new Set(Array.isArray(e?.tagMap?.[t.avatar])?e.tagMap[t.avatar]:[]),o=n.tags.map(e=>{let t=a.has(e.id);return`<span class="st-d-tag"${e.color?` style="border-color:${_(e.color)}"`:``}>
                ${e.color?`<i class="st-d-tag-dot" style="background:${_(e.color)}"></i>`:``}
                <span>${_(e.name)}</span>
                ${t?`<button type="button" class="st-d-tag-rm" data-rm-tag-id="${_(e.id)}" title="移除标签"><i class="fa-solid fa-xmark"></i></button>`:``}
            </span>`}).join(``);y.tags.innerHTML=`${o}<button type="button" class="st-d-tag-add" data-head-act="tags"><i class="fa-solid fa-plus"></i> 标签</button>`,y.favBtn.classList.toggle(`is-fav`,r),y.favBtn.title=r?`取消收藏`:`加入收藏`,y.favBtn.innerHTML=`<i class="${r?`fa-solid`:`fa-regular`} fa-star"></i><span>${r?`已收藏`:`收藏`}</span>`;let s=dn(),l=er(),d=!(!n.world||l&&!s.includes(n.world)),p=V()?String(e?.chatMetadata?.world_info??``):``,m=!(!p||l&&!s.includes(p));y.worldBtn.classList.toggle(`is-bound`,d||m);let g=document.body.classList.contains(`st-shelf-open`);y.openBtn.textContent=g?`进入最新对话`:`返回阅读`}async function ts(e){let n=e.avatar;tt=!0,S=[],Z();try{let t=await p(e);if(B()?.avatar!==n)return;S=t}catch{S=[]}finally{tt=!1,b!==null&&x===`chats`&&Z()}let r=t(n);(!r||r.totalChars===0)&&S.length>0&&!C&&await ns(e)}async function ns(e){if(!C&&e){C=!0,x===`chats`&&Z();try{await ue(e,S.length?S:null)}finally{C=!1,b!==null&&x===`chats`&&Z()}}}async function rs(e,{tab:t=`chats`}={}){if(!y)return;let r=Number(e),i=u()?.characters?.[r];Number.isFinite(r)&&i&&(await W(),U(`idle`),b=r,x=t,T=nt=``,D=E=!1,k=O=null,j=A=!1,N=M=null,X(null),Y(),K(),J(),q(),v.classList.add(`is-open`),v.setAttribute(`aria-hidden`,`false`),n(),P=i.shallow?i.avatar:null,Q(),Z(),i.shallow&&tr(r,i.avatar).then(()=>{b===r&&os()&&(Q(),Z(),w===`more`&&eo())}),L().then(()=>{b===r&&os()&&(Q(),x===`world`&&Z(),E&&Y())}).catch(()=>{}),ts(i))}function is(e={}){let t=Number(u()?.characterId);Number.isFinite(t)&&u()?.characters?.[t]&&rs(t,e)}function $(){v&&(W(),U(`idle`),X(null),D=E=!1,k=O=null,j=A=!1,P=N=M=null,Y(),K(),J(),q(),v.classList.remove(`is-open`),v.setAttribute(`aria-hidden`,`true`),n(),b=null)}function as(){return os()?A?(A=!1,q(),!0):O&&!O.busy?(O=null,K(),!0):k&&!k.busy?(k=null,J(),!0):E&&!D?(E=!1,Y(),!0):w?(X(null),!0):($(),!0):!1}function os(){return!!v?.classList.contains(`is-open`)}function ss({onOpenChat:e,onNewChat:t,onOpenTimeline:n,onOpenWorldInfo:r,onOpenNativeChars:i,onChanged:a}={}){if(!(v||document.getElementById(de))){en=e??null,tn=t??null,nn=n??null,rn=r??null,an=i??null,on=a??null,v=document.createElement(`div`),v.id=de,v.className=`st-shell-root`,v.setAttribute(`aria-hidden`,`true`),v.innerHTML=`
        <div class="st-d-veil"></div>
        <div class="st-d-modal" role="dialog" aria-label="角色卡详情与管理">
            <header class="st-d-head">
                <div class="st-d-head-main">
                    <div class="st-d-cover"></div>
                    <div class="st-d-id">
                        <div class="st-d-title-row">
                            <div class="st-d-title-main">
                                <h3 class="st-d-name"></h3>
                                <button type="button" class="st-icon-btn st-d-rename-btn" data-head-act="rename" title="重命名角色卡" aria-label="重命名角色卡">
                                    <i class="fa-solid fa-pen"></i>
                                </button>
                            </div>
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
                ${et.map(e=>`<button type="button" class="st-d-tab" data-tab="${e.id}">${e.label}</button>`).join(``)}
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
            <div class="st-del-overlay st-ren-overlay" hidden></div>
            <div class="st-del-overlay st-rep-overlay" hidden></div>
        </div>
        <div class="st-d-avatar-overlay" hidden></div>`,document.body.appendChild(v),y={modal:v.querySelector(`.st-d-modal`),head:v.querySelector(`.st-d-head`),body:v.querySelector(`.st-d-body`),cover:v.querySelector(`.st-d-cover`),title:v.querySelector(`.st-d-name`),sub:v.querySelector(`.st-d-sub`),tags:v.querySelector(`.st-d-tags`),favBtn:v.querySelector(`.st-d-fav-btn`),worldBtn:v.querySelector(`.st-d-world-btn`),tagPop:v.querySelector(`.st-d-tag-pop`),exportPop:v.querySelector(`.st-d-export-pop`),morePop:v.querySelector(`.st-d-more-pop`),tabs:[...v.querySelectorAll(`.st-d-tab`)],openBtn:v.querySelector(`[data-act="open-chat"]`),saveStatusEl:v.querySelector(`.st-d-save-status`),delOverlay:v.querySelector(`.st-del-overlay:not(.st-rep-overlay):not(.st-ren-overlay)`),renOverlay:v.querySelector(`.st-ren-overlay`),repOverlay:v.querySelector(`.st-rep-overlay`),avatarOverlay:v.querySelector(`.st-d-avatar-overlay`)},v.querySelector(`.st-d-veil`).addEventListener(`click`,$),v.querySelector(`.st-d-close`).addEventListener(`click`,$),v.querySelector(`[data-act="close"]`).addEventListener(`click`,$),y.openBtn.addEventListener(`click`,async()=>{let e=b;await W(),$(),e!==null&&document.body.classList.contains(`st-shelf-open`)&&en?.(e,null)}),y.modal.addEventListener(`click`,e=>{w&&(e.target.closest(`.st-d-pop, [data-head-act="tags"], [data-head-act="export"], [data-head-act="more"]`)||X(null))}),it=()=>{w&&os()&&ua()},window.addEventListener(`resize`,it,{passive:!0}),v.querySelector(`.st-d-head`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-avatar-act]`)?.dataset.avatarAct;if(t===`view`){e.stopPropagation(),si();return}if(t===`replace`){e.stopPropagation(),ci();return}let n=e.target.closest(`[data-rm-tag-id]`);if(n){e.stopPropagation();let t=(u()?.tags??[]).find(e=>e?.id===n.dataset.rmTagId);t&&dr(t,!0);return}let r=e.target.closest(`[data-head-act]`)?.dataset.headAct;if(r===`rename`)return void ai();if(r===`fav`)return void or();if(r===`world-tab`)X(null),x=`world`,Z();else if(r===`duplicate`)X(null),ni();else if(r===`delete`)X(null),E=!0,L().then(()=>Y()).catch(()=>Y());else if(r===`tags`||r===`export`||r===`more`){e.stopPropagation();let t=e.target.closest(`[data-head-act]`);X(w===r?null:r,t)}}),y.head?.querySelector(`.st-d-actions`)?.addEventListener(`scroll`,()=>{(w===`export`||w===`more`)&&X(null)},{passive:!0}),y.tagPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-create-tag]`);if(t){ei(t.dataset.createTag);return}let n=e.target.closest(`[data-toggle-tag-id]`);if(n){let e=u(),t=B(),r=(e?.tags??[]).find(e=>e?.id===n.dataset.toggleTagId),i=!!e?.tagMap?.[t?.avatar]?.includes(n.dataset.toggleTagId);r&&dr(r,i)}}),y.exportPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-export-fmt]`);t&&ti(t.dataset.exportFmt)}),y.morePop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-more-act]`)?.dataset.moreAct;if(t){if(t===`view-avatar`)si();else if(t===`edit-avatar`)ci();else if(t===`world-tab`)X(null),x=`world`,Z();else if(t===`personas-tab`)X(null),x=`personas`,Z();else if(t===`rename`)ai();else if(t===`duplicate`)X(null),ni();else if(t===`replace-file`)ui();else if(t===`replace-url`)di();else if(t===`convert-persona`)ia();else if(t===`import-tags`)ta();else if(t===`import-lore`)na();else if(t===`assistant`)ra();else if(t===`source`){let e=ea(B());X(null),e&&window.open(e,`_blank`,`noopener`)}else(t===`overrides`||t===`gallery`||t===`native-edit`)&&sa(t)}}),y.delOverlay.addEventListener(`change`,e=>{e.target.matches(`input[type="checkbox"]`)&&ca()}),y.delOverlay.addEventListener(`click`,e=>{if(e.target===y.delOverlay&&!D){E=!1,Y();return}let t=e.target.closest(`[data-del-act]`)?.dataset.delAct;t===`cancel`&&!D?(E=!1,Y()):t===`confirm`&&la()}),y.renOverlay.addEventListener(`input`,e=>{if(O&&!O.busy&&e.target.matches(`input[name="ren-name"]`)&&(O.name=e.target.value,O.error)){O.error=``;let e=y.renOverlay.querySelector(`.st-ren-err`);e&&e.remove()}}),y.renOverlay.addEventListener(`change`,e=>{O&&!O.busy&&e.target.matches(`input[name="ren-chats"]`)&&(O.renameChats=!!e.target.checked)}),y.renOverlay.addEventListener(`keydown`,e=>{O&&!O.busy&&e.key===`Enter`&&e.target.matches(`input[name="ren-name"]`)&&(e.preventDefault(),ii())}),y.renOverlay.addEventListener(`click`,e=>{if(e.target===y.renOverlay&&O&&!O.busy){O=null,K();return}let t=e.target.closest(`[data-ren-act]`)?.dataset.renAct;t===`cancel`&&O&&!O.busy?(O=null,K()):t===`confirm`&&ii()}),y.repOverlay.addEventListener(`change`,e=>{if(!k||k.busy)return;let t=e.target;t.matches(`input[name="rep-backup"]`)?(k.backupOld=!!t.checked,J()):t.matches(`input[name="rep-world"]`)&&(k.worldPolicy=t.value===`import-new`?`import-new`:`keep`,J())}),y.repOverlay.addEventListener(`input`,e=>{k&&!k.busy&&e.target.matches(`input[name="rep-url"]`)&&(k.url=e.target.value)}),y.repOverlay.addEventListener(`click`,e=>{if(e.target===y.repOverlay&&k&&!k.busy){k=null,J();return}let t=e.target.closest(`[data-rep-act]`)?.dataset.repAct;t===`cancel`&&k&&!k.busy?(k=null,J()):t===`confirm`&&li()}),y.avatarOverlay.addEventListener(`click`,e=>{if(e.target===y.avatarOverlay){A=!1,q();return}let t=e.target.closest(`[data-av-act]`)?.dataset.avAct;t===`close`?(A=!1,q()):t===`replace`&&ci()});for(let e of y.tabs)e.addEventListener(`click`,()=>{x=e.dataset.tab,Z()});y.body.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rename-chat]`);if(t&&b!==null){e.stopPropagation(),ro(t.dataset.renameChat);return}let n=e.target.closest(`[data-del-chat]`);if(n&&b!==null){e.stopPropagation(),io(n.dataset.delChat);return}let r=e.target.closest(`[data-chat-file]`);if(r&&b!==null){let e=b,t=r.dataset.chatFile;$(),en?.(e,t);return}let i=e.target.closest(`[data-open-world]`);if(i){let e=i.dataset.openWorld;$(),rn?.(e);return}let a=e.target.closest(`[data-rm-aux]`);if(a){let e=B();e&&lr(nr(e).filter(e=>e!==a.dataset.rmAux));return}let o=e.target.closest(`[data-toggle-persona]`);if(o){aa(o.dataset.togglePersona);return}let s=e.target.closest(`[data-use-persona]`);if(s){oa(s.dataset.usePersona);return}let c=e.target.closest(`[data-alt-act]`);if(c){let e=B();if(!e)return;let t=c.dataset.altAct,n=[...H(e).greetings],r=Number(c.dataset.altIdx);if(t===`add`){n.push(``),G(`alternate_greetings`,n,{immediate:!0}),Z();let e=y.body.querySelectorAll(`[data-alt-greeting-idx]`);e[e.length-1]?.focus();return}if(!Number.isInteger(r)||r<0||r>=n.length)return;t===`delete`?n.splice(r,1):t===`up`&&r>0?[n[r-1],n[r]]=[n[r],n[r-1]]:t===`down`&&r<n.length-1&&([n[r],n[r+1]]=[n[r+1],n[r]]),G(`alternate_greetings`,n,{immediate:!0}),Z();return}let l=e.target.closest(`[data-act]`)?.dataset.act;if(l===`recalc-stats`&&b!==null){let e=B();e&&ns(e)}else if(l===`open-timeline`&&b!==null){let e=b;W().then(()=>{$(),nn?.(e)})}else if(l===`new-chat`&&b!==null){let e=b;W().then(()=>{$(),tn?.(e)})}else if(l===`new-primary-world`)cr();else if(l===`import-embed-lore`)na();else if(l===`enter-for-chat-world`&&b!==null){let e=b;W().then(()=>{$(),en?.(e,null)})}else l===`convert-to-persona`&&ia()}),y.body.addEventListener(`input`,e=>{let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement){if(t.dataset.editField)G(t.dataset.editField,t.value);else if(t.dataset.altGreetingIdx!==void 0){let e=B(),n=Number(t.dataset.altGreetingIdx);if(!e||!Number.isInteger(n)||n<0)return;let r=[...H(e).greetings];r[n]=t.value;let i=t.closest(`.st-d-alt-card`)?.querySelector(`.st-d-alt-len`);i&&(i.textContent=`${t.value.length} 字`),G(`alternate_greetings`,r)}else if(t.dataset.editDp===`prompt`)G(`depth_prompt`,{prompt:t.value});else if(t.dataset.editDp===`depth`){let e=Number(t.value);Number.isFinite(e)&&e>=0&&G(`depth_prompt`,{depth:Math.round(e)})}}}),y.body.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `||e.target.closest(`button, input, select, textarea, a`))return;let t=e.target.closest(`[data-chat-file]`);if(t&&b!==null){e.preventDefault();let n=b,r=t.dataset.chatFile;$(),en?.(n,r)}}),y.body.addEventListener(`change`,e=>{let t=e.target.closest(`[data-edit-dp="role"]`);if(t instanceof HTMLSelectElement){G(`depth_prompt`,{role:t.value},{immediate:!0});return}let n=e.target.closest(`[data-bind]`);if(!n)return;let r=n.dataset.bind;if(r===`primary-world`)sr(n.value);else if(r===`add-aux-world`){let e=n.value,t=B();if(e&&t){let n=nr(t);n.includes(e)||lr([...n,e])}}else r===`chat-world`&&ur(n.value)})}}function cs(){it&&(window.removeEventListener(`resize`,it),it=null),rt=w=null,v?.remove(),v=null,n(),N=M=b=y=null,S=[]}export{$ as close,H as getField,as as handleBack,os as isOpen,ss as mount,rs as open,is as openCurrent,cs as unmount};