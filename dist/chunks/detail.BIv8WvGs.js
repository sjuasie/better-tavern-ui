import{$ as e,$t as t,Gt as n,Ht as r,Kt as i,Qt as a,Ut as o,Wt as s,Yt as c,at as l,et as u,it as d,k as f,nt as p,ot as m,qt as h,rt as g,tn as _,tt as ee}from"../index.js";var te=`st-detail`,ne=[{id:`chats`,label:`存档与统计`},{id:`world`,label:`世界书`},{id:`personas`,label:`用户设定`},{id:`overview`,label:`概览`},{id:`greetings`,label:`开场白`},{id:`example`,label:`示例`},{id:`notes`,label:`作者注释`}],v=null,y=null,b=null,x=`chats`,S=[],C=!1,w=!1,T=``,E=null,D=``,O=!1,k=!1,A=null,j=null,M=null,N=null,P=0,re=`idle`,ie=0,ae=Promise.resolve(),F=null,oe=null,se=null,ce=null,I=null,le=null,ue=null,de=null,et=null,tt=null;async function L(){return F||(F=await _(()=>import(`/scripts/world-info.js`),[],import.meta.url)),F}async function nt(){return oe||(oe=await _(()=>import(`/scripts/tags.js`),[],import.meta.url)),oe}async function rt(){return se||(se=await _(()=>import(`/scripts/personas.js`),[],import.meta.url)),se}async function R(){return ce||(ce=await _(()=>import(`/script.js`),[],import.meta.url)),ce}function z(e,t){try{globalThis.toastr?.[e]?.(t)}catch{}}function B(){tt?.()}function V(){return b===null?null:i()?.characters?.[b]??null}function it(e){return String(e?.avatar??``).replace(/\.[^.]+$/,``)}function H(e=b){let t=i()?.characterId;return t==null||t===``?!1:Number(t)===Number(e)}function U(e,t=i()){let r=e?.data??{},a=r.extensions?.depth_prompt&&typeof r.extensions.depth_prompt==`object`?r.extensions.depth_prompt:null,o=Number(a?.depth);return{name:e?.name??r.name??`未命名`,creator:r.creator??e?.creator??``,version:r.character_version??``,description:e?.description??r.description??``,personality:e?.personality??r.personality??``,scenario:e?.scenario??r.scenario??``,firstMes:e?.first_mes??r.first_mes??``,example:e?.mes_example??r.mes_example??``,notes:r.creator_notes??e?.creatorcomment??``,systemPrompt:r.system_prompt??``,postHistory:r.post_history_instructions??``,greetings:Array.isArray(r.alternate_greetings)?r.alternate_greetings:[],depthPrompt:{prompt:String(a?.prompt??``),depth:Number.isFinite(o)?o:4,role:String(a?.role||`system`)},tags:n(e,t),world:r.extensions?.world??``,characterBook:r.character_book??e?.character_book??null}}function at(){return Array.isArray(F?.world_names)?F.world_names:[]}function ot(){return Array.isArray(F?.world_names)}async function st(e,t){let n=i(),r=n?.characters?.[e];if(!r||r.avatar!==t||!r.shallow)return!1;M=t;try{let r=await R();typeof r?.unshallowCharacter==`function`&&await r.unshallowCharacter(e);let a=i()?.characters?.[e];if(a&&a.avatar===t&&a.shallow){let r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},a=await fetch(`/api/characters/get`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:t})});if(a.ok){let n=await a.json();n&&typeof n==`object`&&i()?.characters?.[e]?.avatar===t&&(i().characters[e]=n)}}return!0}catch(e){return console.warn(`[BetterTavern UI] 加载完整角色卡数据失败:`,e),!1}finally{M===t&&(M=null)}}function W(e){let t=it(e),n=F?.world_info?.charLore;if(!Array.isArray(n)||!t)return[];let r=n.find(e=>e?.name===t);return Array.isArray(r?.extraBooks)?[...r.extraBooks]:[]}function ct(e,t){if(!e)return[];let n=i()?.characters??[],r=Array.isArray(F?.world_info?.charLore)?F.world_info.charLore:[],a=new Set;for(let t of r)t?.name&&Array.isArray(t.extraBooks)&&t.extraBooks.includes(e)&&a.add(t.name);let o=[];for(let r of n)r&&r.avatar!==t&&(r?.data?.extensions?.world===e||a.size>0&&a.has(it(r)))&&o.push(r.name||r.avatar);return o}async function G(e,t){let n=i(),r=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},a=await fetch(`/api/characters/merge-attributes`,{method:`POST`,headers:r,body:JSON.stringify({avatar:e,...t})});if(!a.ok)throw Error(`HTTP ${a.status}`)}function K(e,t=``){re=e,clearTimeout(ie),ie=0;let n=y?.saveStatusEl;n&&(n.className=`st-d-save-status is-${e}`,e===`pending`?n.innerHTML=`<i class="fa-regular fa-pen-to-square"></i><span>待保存…</span>`:e===`saving`?n.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i><span>正在保存…</span>`:e===`saved`?(n.innerHTML=`<i class="fa-solid fa-check"></i><span>已自动保存</span>`,ie=window.setTimeout(()=>{re===`saved`&&y?.saveStatusEl&&(y.saveStatusEl.className=`st-d-save-status is-idle`,y.saveStatusEl.innerHTML=``,re=`idle`)},2400)):n.innerHTML=e===`error`?`<i class="fa-solid fa-triangle-exclamation"></i><span>保存失败${t?`（${s(t)}）`:``}</span>`:``)}function lt(e,t){if(!H())return;let n=(e,t)=>{if(t===void 0)return;let n=document.getElementById(e);(n instanceof HTMLInputElement||n instanceof HTMLTextAreaElement||n instanceof HTMLSelectElement)&&(n.value=String(t))},r=t.data??{};n(`description_textarea`,r.description),n(`personality_textarea`,r.personality),n(`scenario_pole`,r.scenario),n(`firstmessage_textarea`,r.first_mes),n(`mes_example_textarea`,r.mes_example),n(`creator_notes_textarea`,r.creator_notes),n(`system_prompt_textarea`,r.system_prompt),n(`post_history_instructions_textarea`,r.post_history_instructions),n(`creator_textarea`,r.creator),n(`character_version_textarea`,r.character_version);let a=r.extensions?.depth_prompt;a&&(n(`depth_prompt_prompt`,a.prompt),n(`depth_prompt_depth`,a.depth),n(`depth_prompt_role`,a.role));try{let t=i();t?.eventSource?.emit&&t?.eventTypes?.CHARACTER_EDITED&&t.eventSource.emit(t.eventTypes.CHARACTER_EDITED,{detail:{id:b,character:e}})}catch{}}function q(){clearTimeout(P),P=0;let e=N;if(!e)return ae;N=null;let t={...e.top};return(Object.keys(e.data).length>0||e.depthPrompt)&&(t.data={...e.data},e.depthPrompt&&(t.data.extensions={...t.data.extensions??{},depth_prompt:{...e.depthPrompt}})),K(`saving`),ae=ae.catch(()=>{}).then(async()=>{try{await G(e.avatar,t);let n=i()?.characters?.find(t=>t?.avatar===e.avatar);n&&lt(n,t),N||K(`saved`),B()}catch(e){console.warn(`[BetterTavern UI] 自动保存角色卡字段失败:`,e),K(`error`,e?.message||`网络异常`),z(`error`,`自动保存失败：${e?.message||e}`)}})}function J(e,t,{immediate:n=!1}={}){let r=V();if(r&&r.avatar){if(N&&N.avatar!==r.avatar&&q(),r.data=r.data||{},N||(N={avatar:r.avatar,idx:b,top:{},data:{},depthPrompt:null}),new Set([`description`,`personality`,`scenario`,`first_mes`,`mes_example`]).has(e)){let n=String(t??``);r[e]=n,r.data[e]=n,N.top[e]=n,N.data[e]=n}else if(e===`creator_notes`){let e=String(t??``);r.creatorcomment=e,r.data.creator_notes=e,N.top.creatorcomment=e,N.data.creator_notes=e}else if(e===`creator`){let e=String(t??``);r.creator=e,r.data.creator=e,N.data.creator=e,Q()}else if(e===`character_version`){let e=String(t??``);r.data.character_version=e,N.data.character_version=e,Q()}else if(e===`system_prompt`||e===`post_history_instructions`){let n=String(t??``);r.data[e]=n,N.data[e]=n}else if(e===`alternate_greetings`){let e=Array.isArray(t)?t.map(e=>String(e??``)):[];r.data.alternate_greetings=e,N.data.alternate_greetings=e}else if(e===`depth_prompt`){r.data.extensions=r.data.extensions||{};let e={...r.data.extensions.depth_prompt&&typeof r.data.extensions.depth_prompt==`object`?r.data.extensions.depth_prompt:{prompt:``,depth:4,role:`system`},...t};r.data.extensions.depth_prompt=e,N.depthPrompt={...e}}else return;n?q():(K(`pending`),clearTimeout(P),P=window.setTimeout(()=>{q()},650))}}async function ut(){let e=V();if(!e)return;let t=!c(e);try{if(await G(e.avatar,{fav:t}),e.fav=t,H()){let e=document.getElementById(`favorite_button`);e?.classList.toggle(`fav_on`,t),e?.classList.toggle(`fav_off`,!t)}Q(),B(),z(`success`,t?`已收藏「${e.name}」`:`已取消收藏「${e.name}」`)}catch(e){z(`error`,`切换收藏失败：${e.message}`)}}async function dt(e,{silent:t=!1}={}){let n=V();if(n)try{await G(n.avatar,{data:{extensions:{world:e||``}}}),n.data=n.data||{},n.data.extensions=n.data.extensions||{},n.data.extensions.world=e||``,Q(),Z(),B(),t||z(`success`,e?`已绑定主世界书「${e}」`:`已解除主世界书绑定`)}catch(e){z(`error`,`绑定主世界书失败：${e.message}`)}}async function en(){let e=V();if(!e)return;let t=i(),n=`${e.name||`角色`} 世界书`,r=``;if(typeof t?.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(`输入要新建并绑定的世界书名称：`,t.POPUP_TYPE.INPUT,n,{okButton:`创建并绑定`,cancelButton:`取消`});r=typeof e==`string`?e.trim():``}else r=String(window.prompt(`输入要新建并绑定的世界书名称：`,n)??``).trim();if(r)try{let e=await L();typeof e.createNewWorldInfo==`function`&&await e.createNewWorldInfo(r,{interactive:!1}),typeof e.updateWorldInfoList==`function`&&await e.updateWorldInfoList(),await dt(r)}catch(e){z(`error`,`新建世界书失败：${e.message}`)}}async function tn(e){let t=V();if(t)try{let n=await L(),r=it(t);typeof n.charSetAuxWorlds==`function`&&n.charSetAuxWorlds(r,e),Z(),B()}catch(e){z(`error`,`更新附加世界书失败：${e.message}`)}}async function nn(e){let t=i();if(t&&H())try{let n=(await L()).METADATA_KEY||`world_info`;e?(t.chatMetadata[n]=e,document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.add(`world_set`))):(delete t.chatMetadata[n],document.querySelectorAll(`.chat_lorebook_button`).forEach(e=>e.classList.remove(`world_set`))),await t.saveMetadata?.(),Q(),Z(),z(`success`,e?`已绑定当前聊天世界书「${e}」`:`已解除当前聊天世界书绑定`)}catch(e){z(`error`,`绑定聊天世界书失败：${e.message}`)}}async function rn(e,t){let n=V();if(n&&e)try{let r=await nt();t?r.removeTagFromEntity?.(e,n.avatar):r.addTagsToEntity?.(e,n.avatar),Q(),ur(),B()}catch(e){z(`error`,`更新标签失败：${e.message}`)}}async function an(e){let t=String(e??``).trim(),n=V(),r=i();if(!t||!n||!r||!Array.isArray(r.tags))return;let a=r.tags.find(e=>e?.name?.toLowerCase()===t.toLowerCase());a||(a={id:typeof r.uuidv4==`function`?r.uuidv4():`tag-${Date.now()}`,name:t,folder_type:`NONE`,filter_state:`UNDEFINED`,sort_order:Math.max(0,...r.tags.map(e=>Number(e?.sort_order)||0))+1,is_hidden_on_character_card:!1,color:``,color2:``,create_date:Date.now()},r.tags.push(a));try{(await nt()).addTagsToEntity?.(a,n.avatar),r.saveSettingsDebounced?.(),D=``,Q(),ur(),B(),z(`success`,`已添加标签「${a.name}」`)}catch(e){z(`error`,`创建标签失败：${e.message}`)}}async function on(e){let t=V(),n=i();if(t&&n){X(null);try{let r=typeof n.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},i=await fetch(`/api/characters/export`,{method:`POST`,headers:r,body:JSON.stringify({format:e,avatar_url:t.avatar})});if(!i.ok)throw Error(`HTTP ${i.status}`);let a=await i.blob(),o=t.avatar.replace(/\.png$/i,`.${e}`),s=document.createElement(`a`);s.href=URL.createObjectURL(a),s.download=o,document.body.appendChild(s),s.click(),URL.revokeObjectURL(s.href),s.remove(),z(`success`,`已导出 ${o}`)}catch(e){z(`error`,`导出角色卡失败：${e.message}`)}}}async function sn(){let e=V();if(e)try{let t=await R();typeof t.duplicateCharacter==`function`&&(await t.duplicateCharacter({avatar:e.avatar}),B())}catch(e){z(`error`,`复制角色卡失败：${e.message}`)}}async function cn(){let e=V(),t=i();if(!e||!t)return;X(null);let n=``;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let r=await t.callGenericPopup(`重命名角色「${e.name}」：`,t.POPUP_TYPE.INPUT,e.name,{okButton:`确认重命名`,cancelButton:`取消`});n=typeof r==`string`?r.trim():``}else n=String(window.prompt(`输入新角色名称：`,e.name)??``).trim();if(n&&n!==e.name)try{let r=typeof t.getRequestHeaders==`function`?t.getRequestHeaders():{"Content-Type":`application/json`},a=await fetch(`/api/characters/rename`,{method:`POST`,headers:r,body:JSON.stringify({avatar_url:e.avatar,new_name:n})});if(!a.ok)throw Error(`HTTP ${a.status}`);let o=await a.json(),s=await R();typeof s.getCharacters==`function`&&await s.getCharacters();let c=(i()?.characters??[]).findIndex(t=>t?.avatar===(o?.avatar||e.avatar));c>=0&&(b=c),Q(),Z(),B(),z(`success`,`已重命名为「${n}」`)}catch(e){z(`error`,`重命名失败：${e.message}`)}}async function ln(){let e=V();if(!e)return;X(null);let t=document.createElement(`input`);t.type=`file`,t.accept=`.png,.json,.charx,.yaml,.yml`,t.addEventListener(`change`,async()=>{let n=t.files?.[0];if(n)try{let t=await R(),r=new Map([[n,e.avatar]]);await t.processDroppedFiles([n],r),typeof t.getCharacters==`function`&&await t.getCharacters(),Q(),Z(),B(),z(`success`,`已用新文件替换「${e.name}」`)}catch(e){z(`error`,`替换角色卡失败：${e.message}`)}}),t.click()}async function un(){let e=V(),t=i();if(!e||!t)return;X(null);let n=dn(e),r=``;if(typeof t.callGenericPopup==`function`&&t.POPUP_TYPE){let e=await t.callGenericPopup(`输入用于替换或更新此角色卡的链接（保留现有聊天记录）：`,t.POPUP_TYPE.INPUT,n,{okButton:`替换更新`,cancelButton:`取消`});r=typeof e==`string`?e.trim():``}else r=String(window.prompt(`输入角色卡 URL：`,n)??``).trim();if(r)try{let t=await R();await t.importFromExternalUrl(r,{preserveFileName:e.avatar}),typeof t.getCharacters==`function`&&await t.getCharacters(),Q(),Z(),B()}catch(e){z(`error`,`通过 URL 替换失败：${e.message}`)}}function dn(e){let t=e?.data?.extensions??{},n=t?.chub?.full_path;return n?`https://chub.ai/characters/${n}`:String(t?.source_url||t?.url||``).trim()}async function er(){let e=V();if(e){X(null);try{let t=await nt();typeof t.importTags==`function`&&(await t.importTags(e,{importSetting:t.tag_import_setting?.ASK??1}),Q(),B())}catch(e){z(`error`,`导入标签失败：${e.message}`)}}}async function tr(){let e=V(),t=i();if(!e||e.shallow&&b!==null&&(await st(b,e.avatar),!(e=V())))return;let n=e?.data?.character_book??e?.character_book;if(!n||!n.entries||(Array.isArray(n.entries)?n.entries.length===0:Object.keys(n.entries).length===0))z(`info`,`该角色卡没有内嵌世界书。`);else{X(null);try{let r=await L(),i=String(n.name||`${e.name} 内嵌世界书`).trim();if((Array.isArray(r.world_names)?r.world_names:[]).includes(i)){let e=!1;if(typeof t?.callGenericPopup==`function`&&t.POPUP_TYPE){let n=await t.callGenericPopup(`<p style="margin:0 0 6px;">已存在同名世界书 <strong>${s(i)}</strong>。</p><p style="margin:0;opacity:.75;">继续导入将覆盖同名世界书并绑定到当前角色，确定继续吗？</p>`,t.POPUP_TYPE.CONFIRM,``,{okButton:`覆盖并绑定`,cancelButton:`取消`});e=n===(t.POPUP_RESULT?.AFFIRMATIVE??1)||n===!0}else e=window.confirm(`已存在同名世界书「${i}」，是否覆盖并绑定到当前角色？`);if(!e)return}let a=Array.isArray(n.entries)?n:{...n,entries:Object.values(n.entries)},o=typeof r.convertCharacterBook==`function`?r.convertCharacterBook(a):{entries:{}};if(typeof r.saveWorldInfo==`function`){await r.saveWorldInfo(i,o,!0),await r.updateWorldInfoList?.(),await dt(i,{silent:!0});try{let{accountStorage:t}=await _(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);t.setItem(`AlertWI_${e.avatar}`,`true`)}catch{}z(`success`,`已导入内嵌世界书「${i}」并绑定为主世界书`)}}catch(e){z(`error`,`导入内嵌世界书失败：${e.message}`)}}}async function nr(){let e=V();if(e){X(null);try{let{accountStorage:t}=await _(async()=>{let{accountStorage:e}=await import(`/scripts/util/AccountStorage.js`);return{accountStorage:e}},[],import.meta.url);t.getItem(`assistant`)===e.avatar?(t.removeItem(`assistant`),z(`info`,`已取消「${e.name}」的欢迎页助理`)):(t.setItem(`assistant`,e.avatar),z(`success`,`已将「${e.name}」设为欢迎页助理`)),dr()}catch(e){z(`error`,`设置欢迎页助理失败：${e.message}`)}}}async function rr(){let e=b;if(e!==null){X(null);try{let t=await rt();typeof t.convertCharacterToPersona==`function`&&(await t.convertCharacterToPersona(e),Z())}catch(e){z(`error`,`转换为用户设定失败：${e.message}`)}}}async function ir(e){let t=V(),n=i();if(!t||!n?.powerUserSettings)return;let r=n.powerUserSettings;r.persona_descriptions=r.persona_descriptions||{},r.persona_descriptions[e]=r.persona_descriptions[e]||{description:``,position:0,depth:2,role:0,lorebook:``,title:``,connections:[]};let a=Array.isArray(r.persona_descriptions[e].connections)?r.persona_descriptions[e].connections:[];a.some(e=>e?.type===`character`&&e?.id===t.avatar)?r.persona_descriptions[e].connections=a.filter(e=>e?.type!==`character`||e?.id!==t.avatar):r.persona_descriptions[e].connections=[...a,{type:`character`,id:t.avatar}],n.saveSettingsDebounced?.(),Z()}async function ar(e){try{let t=await rt();typeof t.setUserAvatar==`function`&&(await t.setUserAvatar(e),Z())}catch(e){z(`error`,`切换用户设定失败：${e.message}`)}}async function or(e){let t=b,n=V();if(t!==null&&n){if(X(null),e===`native-edit`)$(),H(t)?et?.():(et?.(),z(`info`,`可在角色管理中点击「${n.name}」进行完整编辑`));else if(e===`overrides`||e===`gallery`){let n=i();if(!H(t)){z(`info`,`「${e===`overrides`?`角色设置覆盖`:`展示图库`}」需先进入该角色对话`);return}if($(),e===`overrides`){let e=document.getElementById(`char-management-dropdown`),t=document.getElementById(`set_chat_character_settings`);e&&t&&(e.value=t.value,e.dispatchEvent(new Event(`change`,{bubbles:!0})))}else await n?.eventSource?.emit?.(n.eventTypes?.CHARACTER_MANAGEMENT_DROPDOWN,`gallery`)}}}function sr(){if(!y?.delOverlay)return;let e=!!y.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,t=[...y.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)];for(let e of y.delOverlay.querySelectorAll(`.st-del-opt`)){let t=e.querySelector(`input[type="checkbox"]`);e.classList.toggle(`is-checked`,!!t?.checked)}let n=[`角色卡`];e&&n.push(`全部聊天记录`),t.length>0&&n.push(`${t.length} 本绑定世界书`);let r=y.delOverlay.querySelector(`.st-del-scope`);r&&(r.innerHTML=n.map(e=>`<span class="st-del-scope-pill">${s(e)}</span>`).join(``));let i=y.delOverlay.querySelector(`[data-del-act="confirm"]`);if(i&&!k){let n=[`角色卡`];e&&n.push(`聊天记录`),t.length>0&&n.push(`${t.length}本世界书`);let r=n.length===1?`仅删角色卡`:n.join(` + `);i.innerHTML=`<i class="fa-solid fa-trash-can"></i> 确认删除（${s(r)}）`}}function Y(){let e=V(),t=i();if(!y?.delOverlay)return;if(!O||!e){y.delOverlay.hidden=!0,y.delOverlay.innerHTML=``;return}let n=U(e),r=at(),a=new Set,o=[],c=(t,n)=>{t&&!a.has(t)&&r.includes(t)&&(a.add(t),o.push({name:t,kind:n,sharedWith:ct(t,e.avatar)}))};c(n.world,`主世界书`);for(let t of W(e))c(t,`附加世界书`);H()&&c(String(t?.chatMetadata?.world_info??``).trim(),`当前聊天世界书`),y.delOverlay.hidden=!1,y.delOverlay.innerHTML=`
        <div class="st-del-card" role="alertdialog" aria-label="确认删除角色卡">
            <div class="st-del-head">
                <span class="st-del-ico"><i class="fa-solid fa-triangle-exclamation"></i></span>
                <div class="st-del-head-txt">
                    <h4>删除角色卡「${s(n.name)}」？</h4>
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
                    ${o.length>0?o.map(e=>`
                        <label class="st-del-opt">
                            <input type="checkbox" name="del-world" value="${s(e.name)}">
                            <div>
                                <span class="st-del-opt-t">同步删除${e.kind}「${s(e.name)}」</span>
                                ${e.sharedWith.length>0?`<span class="st-del-opt-warn"><i class="fa-solid fa-circle-exclamation"></i> 注意：另有 ${e.sharedWith.length} 张角色卡（${s(e.sharedWith.slice(0,3).join(`、`))}${e.sharedWith.length>3?` 等`:``}）也绑定了此世界书</span>`:`<span class="st-del-opt-s">仅此角色使用 · 不勾选则保留</span>`}
                            </div>
                        </label>`).join(``):`<div class="st-del-note">该角色卡未绑定独立世界书。</div>`}
                </div>
            </div>

            <div class="st-del-summary">
                <span class="st-del-summary-lab">本次将删除：</span>
                <div class="st-del-scope"></div>
            </div>

            <div class="st-del-acts">
                <button type="button" class="st-btn st-btn-ghost" data-del-act="cancel"${k?` disabled`:``}>取消</button>
                <button type="button" class="st-btn st-btn-danger" data-del-act="confirm"${k?` disabled`:``}>
                    <i class="fa-solid ${k?`fa-spinner fa-spin`:`fa-trash-can`}"></i>
                    ${k?`正在删除…`:`确认删除（仅删角色卡）`}
                </button>
            </div>
        </div>`,sr()}async function cr(){let e=V();if(!e||k)return;let t=!!y.delOverlay.querySelector(`input[name="del-chats"]`)?.checked,n=[...y.delOverlay.querySelectorAll(`input[name="del-world"]:checked`)].map(e=>e.value).filter(Boolean);k=!0;let r=y.delOverlay.querySelector(`[data-del-act="confirm"]`),i=y.delOverlay.querySelector(`[data-del-act="cancel"]`);r&&(r.disabled=!0,r.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在删除…`),i&&(i.disabled=!0);try{let{deleted:i,failed:a}=await o([e.avatar],{deleteChats:t});if(i.length===0)throw Error(a[0]?.error||`删除失败，请稍后重试`);let s=0,c=0;if(n.length>0){let e=await f(n,{onProgress:(e,t)=>{r&&(r.innerHTML=`<i class="fa-solid fa-spinner fa-spin"></i> 正在清理世界书 ${e+1} / ${t}…`)}});s=e.deleted.length,c=e.failed.length,e.failed.length>0&&console.warn(`[BetterTavern UI] 删除绑定世界书部分失败:`,e.failed),e.syncError&&console.warn(`[BetterTavern UI] 删除绑定世界书后同步失败:`,e.syncError)}let l=[];l.push(t?`已清理聊天记录`:`已保留聊天记录`),s>0&&l.push(`已删除 ${s} 本绑定世界书`),c>0&&l.push(`${c} 本绑定世界书删除失败`),z(c>0?`warning`:`success`,`已删除角色「${e.name}」（${l.join(`，`)}）`),O=k=!1,$(),B()}catch(e){k=!1,Y(),z(`error`,`删除角色失败：${e.message}`)}}function lr(e,t){if(!(e instanceof HTMLElement)||!(t instanceof HTMLElement))return;let n=t.getBoundingClientRect(),r=window.innerWidth,i=window.innerHeight,a=e.getBoundingClientRect(),o=Math.min(Math.max(a.width||184,168),r-16),s=Math.min(a.height||180,Math.round(i*.56)),c=n.left;c+o>r-8&&(c=Math.max(8,n.right-o)),c=Math.max(8,Math.min(r-o-8,c));let l=n.bottom+6;l+s>i-12&&n.top-s-6>=8&&(l=n.top-s-6),e.style.left=`${Math.round(c)}px`,e.style.top=`${Math.round(Math.max(8,l))}px`,e.style.right=`auto`,e.style.bottom=`auto`}function X(e,t=null){if(E=e,!y)return;y.tagPop.hidden=e!==`tags`,y.exportPop.hidden=e!==`export`,y.morePop.hidden=e!==`more`,e===`tags`&&ur(),e===`more`&&dr();let n=e===`export`?y.exportPop:e===`more`?y.morePop:null;n&&(window.innerWidth<=768?lr(n,t||y.head?.querySelector(`[data-head-act="${e}"]`)):(n.style.removeProperty(`left`),n.style.removeProperty(`top`),n.style.removeProperty(`right`),n.style.removeProperty(`bottom`)))}function ur(){let e=V(),t=i();if(!e||!t||!y?.tagPop||y.tagPop.hidden)return;let n=Array.isArray(t.tags)?t.tags:[],r=new Set(Array.isArray(t.tagMap?.[e.avatar])?t.tagMap[e.avatar]:[]),a=D.trim().toLowerCase(),o=a?n.filter(e=>e?.name?.toLowerCase().includes(a)):n,c=a&&n.some(e=>e?.name?.toLowerCase()===a);y.tagPop.innerHTML=`
        <div class="st-tpop-head">
            <input type="search" class="st-tpop-in" placeholder="搜索或输入新标签名回车创建…" value="${s(D)}" autocomplete="off" spellcheck="false">
        </div>
        ${a&&!c?`<button type="button" class="st-tpop-create" data-create-tag="${s(D.trim())}">
                       <i class="fa-solid fa-plus"></i> 新建并添加标签「${s(D.trim())}」
                   </button>`:``}
        <div class="st-tpop-list">
            ${o.length===0?`<div class="st-tpop-empty">暂无标签，输入名称后按回车创建</div>`:o.map(e=>{let t=r.has(e.id);return`
                                <button type="button" class="st-tpop-item${t?` is-on`:``}" data-toggle-tag-id="${s(e.id)}">
                                    <span class="st-tpop-dot"${e.color?` style="background:${s(e.color)}"`:``}></span>
                                    <span class="st-tpop-name">${s(e.name)}</span>
                                    <i class="fa-solid ${t?`fa-check`:`fa-plus`} st-tpop-ico"></i>
                                </button>`}).join(``)}
        </div>`;let l=y.tagPop.querySelector(`.st-tpop-in`);l?.focus(),l?.setSelectionRange(l.value.length,l.value.length),l?.addEventListener(`input`,()=>{D=l.value,ur()}),l?.addEventListener(`keydown`,e=>{e.key===`Enter`&&D.trim()&&(e.preventDefault(),an(D.trim()))})}function dr(){let e=V();if(!e||!y?.morePop||y.morePop.hidden)return;let t=e?.data?.character_book??e?.character_book,n=!!(t?.entries&&(Array.isArray(t.entries)?t.entries.length>0:Object.keys(t.entries).length>0)),r=dn(e),i=h(e).length,a=H();y.morePop.innerHTML=`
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
        <button type="button" data-more-act="native-edit"><i class="fa-solid fa-address-card"></i>打开完整编辑</button>`}function ei(e){let t=g(e.avatar),n=ee(t?.playSeconds)||`0分钟`,r=p(t?.totalChars)||`未统计`,i=t?.msgCount?`${t.msgCount} 条消息`:`—`,a=(t?.totalChars??0)>0,o=t?.charPct??0,c=t?.userPct??0;return`
        <div class="st-stats-box">
            <div class="st-stats-head">
                <span class="st-stats-title"><i class="fa-solid fa-chart-simple"></i> 游玩与字数统计</span>
                <button type="button" class="st-d-link" data-act="recalc-stats"${w?` disabled`:``}>
                    <i class="fa-solid fa-rotate${w?` fa-spin`:``}"></i>
                    ${w?`统计中…`:`扫描统计`}
                </button>
            </div>
            <div class="st-stats-kpis">
                <div class="st-kpi">
                    <span class="st-kpi-val">${s(n)}</span>
                    <span class="st-kpi-lab">累计游玩时长</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${s(r)}</span>
                    <span class="st-kpi-lab">聊天总字数</span>
                </div>
                <div class="st-kpi">
                    <span class="st-kpi-val">${s(i)}</span>
                    <span class="st-kpi-lab">互动消息数</span>
                </div>
            </div>
            ${a?`
            <div class="st-ratio">
                <div class="st-ratio-bar" title="角色 ${o}% / 用户 ${c}%">
                    <span class="st-ratio-char" style="width:${o}%"></span>
                    <span class="st-ratio-user" style="width:${c}%"></span>
                </div>
                <div class="st-ratio-legend">
                    <span><i class="st-r-dot is-char"></i>角色 ${o}%（${s(p(t.charChars)||`0字`)}）</span>
                    <span><i class="st-r-dot is-user"></i>用户 ${c}%（${s(p(t.userChars)||`0字`)}）</span>
                </div>
            </div>`:`<div class="st-ratio-empty">点击右上角「扫描统计」或进入对话后，将自动汇总角色/用户消息字数与占比。</div>`}
        </div>`}function ti(e){if(e==null||e===``)return``;let n=String(e).trim();if(!n)return``;if(/^\d{10,13}$/.test(n)){let e=n.length===10?Number(n)*1e3:Number(n),r=t(e);if(r)return r;try{return new Date(e).toLocaleString()}catch{return n}}return n}async function ni(e){let t=V(),n=i();if(!t||!e||A||j)return;let r=String(e).replace(/\.jsonl$/i,``).trim();if(!r)return;let o=``;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(`
        <h3 style="margin:0 0 8px;">输入聊天的新名称：</h3>
        <p style="margin:0 0 4px;opacity:.82;font-size:.92em;">注意：与其他聊天记录重名会导致失败。</p>
        <p style="margin:0;opacity:.72;font-size:.88em;">此举会将此聊天与标记为“检查点”的聊天解绑（无需添加 .jsonl 后缀）。</p>`,n.POPUP_TYPE.INPUT,r,{okButton:`确定`,cancelButton:`取消`});o=typeof e==`string`?e:``}else o=String(window.prompt(`输入聊天的新名称（无需添加 .jsonl 后缀）：`,r)??``);let s=o.trim().replace(/\.jsonl$/i,``).trim();if(!s||s===r)return;if(r.localeCompare(s,void 0,{sensitivity:`base`})===0){z(`warning`,`新名称与原名称相同（忽略大小写），未作修改`);return}if(S.some(e=>e.fileName!==r&&e.fileName.localeCompare(s,void 0,{sensitivity:`base`})===0)){z(`warning`,`已存在名为「${s}」的聊天记录，请换一个名称`);return}let c=t.avatar,u=b,d=H(u),f=String(n?.chatId??``).replace(/\.jsonl$/i,``).trim(),p=d&&f===r,m=String(t.chat??``).replace(/\.jsonl$/i,``).trim()===r;j=r,x===`chats`&&Z();try{let e=await R(),i=``;if(a()&&typeof e?.renameGroupOrCharacterChat==`function`){let t=await e.renameGroupOrCharacterChat({characterId:u,groupId:null,oldFileName:r,newFileName:s,loader:!1});if(!t){j=null,b!==null&&x===`chats`&&Z();return}i=String(t).replace(/\.jsonl$/i,``).trim()}else{p&&typeof e?.saveChatConditional==`function`&&await e.saveChatConditional();let a=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},o=await fetch(`/api/chats/rename`,{method:`POST`,headers:a,body:JSON.stringify({is_group:!1,avatar_url:c,original_file:`${r}.jsonl`,renamed_file:`${s}.jsonl`})}),l=null;try{l=await o.json()}catch{l=null}if(!o.ok||l?.error)throw Error(l?.details||(typeof l?.error==`string`?l.error:`HTTP ${o.status}`));if(i=String(l?.sanitizedFileName||s).replace(/\.jsonl$/i,``).trim(),m){if(t.chat=i,d){let e=document.getElementById(`selected_chat_pole`);(e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement)&&(e.value=i)}await G(c,{chat:i})}p&&typeof e?.reloadCurrentChat==`function`&&await e.reloadCurrentChat(),await n?.eventSource?.emit?.(n?.eventTypes?.CHAT_RENAMED,{avatarId:c,groupId:null,oldFileName:`${r}.jsonl`,newFileName:`${i}.jsonl`})}l(c,r,i),j=null,z(`success`,`已将聊天记录重命名为「${i}」`);let o=V();o&&o.avatar===c&&(await di(o),Q(),Z()),B()}catch(e){j=null,b!==null&&x===`chats`&&Z(),z(`error`,`重命名聊天记录失败：${e?.message||e}`)}}async function ri(e){let t=V(),n=i();if(!t||!e||A||j)return;let r=String(e).replace(/\.jsonl$/i,``).trim();if(!r)return;let a=r===String(t.chat??``).replace(/\.jsonl$/i,``).trim(),o=`
        <p style="margin:0 0 6px;">确定要删除聊天记录 <strong>${s(r)}</strong> 吗？</p>
        <p style="margin:0;opacity:.72;">${a?`这是该角色当前的默认最新存档，删除后酒馆会自动切换到下一条存档或新建空白对话，此操作不可撤销。`:`删除后该聊天记录文件将被永久移除，此操作不可撤销。`}</p>`,c=!1;if(typeof n?.callGenericPopup==`function`&&n.POPUP_TYPE){let e=await n.callGenericPopup(o,n.POPUP_TYPE.CONFIRM,``,{okButton:`确认删除`,cancelButton:`取消`});c=e===(n.POPUP_RESULT?.AFFIRMATIVE??1)||e===!0}else c=window.confirm(`确定要删除聊天记录「${r}」吗？此操作不可撤销。`);if(!c)return;let l=t.avatar,u=b;A=r,x===`chats`&&Z();try{let e=await R();if(typeof e?.deleteCharacterChat==`function`)await e.deleteCharacterChat(l,r);else if(typeof e?.deleteCharacterChatByName==`function`)await e.deleteCharacterChatByName(u,r);else{let e=typeof n?.getRequestHeaders==`function`?n.getRequestHeaders():{"Content-Type":`application/json`},t=await fetch(`/api/chats/delete`,{method:`POST`,headers:e,body:JSON.stringify({chatfile:`${r}.jsonl`,avatar_url:l})});if(!t.ok)throw Error(`HTTP ${t.status}`);await n?.eventSource?.emit?.(n?.eventTypes?.CHAT_DELETED,r)}d(l,r),A=null,z(`success`,`已删除聊天记录「${r}」`);let t=V();t&&t.avatar===l&&(await di(t),S.length>0&&!w&&ea(t),Q(),Z()),B()}catch(e){A=null,b!==null&&x===`chats`&&Z(),z(`error`,`删除聊天记录失败：${e?.message||e}`)}}function ii(e){let t=String(e.chat??``).replace(/\.jsonl$/i,``),n=g(e.avatar),r=T.trim().toLowerCase(),i=r?S.filter(e=>e.fileName.toLowerCase().includes(r)||e.preview.toLowerCase().includes(r)):S,a=``;return a=C?`<div class="st-d-empty st-chats-loading"><i class="fa-solid fa-spinner fa-spin"></i> 正在加载历史聊天与分支…</div>`:i.length===0?`<div class="st-d-empty">${S.length===0?`该角色还没有保存的聊天记录，点击下方「进入最新对话」自动新建。`:`没有匹配的聊天记录。`}</div>`:i.map(e=>{let r=e.fileName===t,i=n?.chats?.[e.fileName],a=i?.totalChars?`<span>${s(p(i.totalChars))}</span>`:``,o=ti(e.lastMes),c=A===e.fileName,l=j===e.fileName,u=!!(A||j);return`
                    <div class="st-chat-item${r?` is-active`:``}" role="button" tabindex="0" data-chat-file="${s(e.fileName)}">
                        <div class="st-chat-top">
                            <span class="st-chat-name">
                                ${e.isBranch?`<i class="fa-solid fa-code-branch st-branch-ico" title="分支/检查点"></i>`:`<i class="fa-regular fa-comments st-chat-ico"></i>`}
                                <span>${s(e.fileName)}</span>
                            </span>
                            ${r?`<span class="st-chat-pill">默认最新</span>`:``}
                            ${e.isBranch?`<span class="st-chat-pill is-branch">分支</span>`:``}
                            <button type="button" class="st-chat-rename-btn" data-rename-chat="${s(e.fileName)}" title="重命名此聊天记录" aria-label="重命名聊天记录 ${s(e.fileName)}"${u?` disabled`:``}>
                                <i class="${l?`fa-solid fa-spinner fa-spin`:`fa-solid fa-pen`}"></i>
                            </button>
                            <button type="button" class="st-chat-del-btn" data-del-chat="${s(e.fileName)}" title="删除此聊天记录" aria-label="删除聊天记录 ${s(e.fileName)}"${u?` disabled`:``}>
                                <i class="${c?`fa-solid fa-spinner fa-spin`:`fa-regular fa-trash-can`}"></i>
                            </button>
                        </div>
                        ${e.preview?`<div class="st-chat-preview">${s(e.preview)}</div>`:``}
                        <div class="st-chat-meta">
                            <span>${e.messageCount} 条消息</span>
                            ${a}
                            ${e.fileSize?`<span>${s(e.fileSize)}</span>`:``}
                            ${o?`<span class="st-chat-date">${s(o)}</span>`:``}
                        </div>
                    </div>`}).join(``),`
        ${ei(e)}
        <section class="st-d-section st-chats-sec">
            <div class="st-chats-head">
                <h4 class="st-d-h">全部聊天记录 / 分支（${S.length}）</h4>
                <div class="st-chats-head-ops">
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="open-timeline" title="查看分支与存档时间线"${S.length===0&&!C?` disabled`:``}>
                        <i class="fa-solid fa-diagram-project"></i> 时间线
                    </button>
                    <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-chat">
                        <i class="fa-solid fa-plus"></i> 新开对话
                    </button>
                </div>
            </div>
            ${S.length>3?`<input type="search" class="st-chat-search" placeholder="筛选存档名或消息预览…" value="${s(T)}">`:``}
            <div class="st-chat-list">${a}</div>
        </section>`}function ai(e){let t=U(e),n=i(),r=H(),a=r?String(n?.chatMetadata?.world_info??``):``,o=at(),c=ot(),l=W(e),u=o.filter(e=>!l.includes(e)&&e!==t.world),d=!(!t.world||c&&!o.includes(t.world)),f=!!(t.world&&c&&!o.includes(t.world)),p=!(!a||c&&!o.includes(a)),m=!!(e.shallow&&M===e.avatar),h=Array.isArray(t.characterBook?.entries)?t.characterBook.entries.length:t.characterBook?.entries&&typeof t.characterBook.entries==`object`?Object.keys(t.characterBook.entries).length:0,g=e=>`<option value="">（未绑定）</option>`+(e&&c&&!o.includes(e)?`<option value="${s(e)}" selected>${s(e)}（世界书已不存在）</option>`:``)+o.map(t=>`<option value="${s(t)}"${t===e?` selected`:``}>${s(t)}</option>`).join(``),_=String(t.characterBook?.name||`未命名`).trim();return`
        <div class="st-d-world-wrap">
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-globe"></i> 角色主世界书</h4>
                        <span class="st-d-card-s">${f?`原绑定世界书已不存在，可重新选择或导入内嵌`:`对话时自动激活`}</span>
                    </div>
                    <div class="st-d-card-ops">
                        ${h>0?`<button type="button" class="st-btn ${d?`st-btn-ghost`:`st-btn-primary`} st-btn-xs" data-act="import-embed-lore" title="内嵌世界书「${s(_)}」（共 ${h} 条），点击导入并绑定为主世界书"><i class="fa-solid fa-download"></i> 导入内嵌</button>`:``}
                        ${d?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${s(t.world)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                        <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="new-primary-world"><i class="fa-solid fa-plus"></i> 新建并绑定</button>
                    </div>
                </div>
                <select class="st-d-select" data-bind="primary-world">
                    ${g(t.world)}
                </select>
                ${h>0?`<div class="st-d-embed-meta">
                               <i class="fa-solid fa-book-bookmark"></i>
                               <span>角色卡内嵌世界书：<strong>${s(_)}</strong> · 共 ${h} 条</span>
                           </div>`:m?`<div class="st-d-embed-meta">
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
                ${l.length>0?`<div class="st-d-aux-chips">
                               ${l.map(e=>`
                               <span class="st-d-aux-chip">
                                   <button type="button" class="st-d-aux-open" data-open-world="${s(e)}" title="打开世界书">${s(e)}</button>
                                   <button type="button" class="st-d-aux-rm" data-rm-aux="${s(e)}" title="移除绑定"><i class="fa-solid fa-xmark"></i></button>
                               </span>`).join(``)}
                           </div>`:``}
                ${u.length>0?`<select class="st-d-select" data-bind="add-aux-world">
                               <option value="">+ 选择并添加一本附加世界书…</option>
                               ${u.map(e=>`<option value="${s(e)}">${s(e)}</option>`).join(``)}
                           </select>`:l.length===0?`<span class="st-d-empty-inline">暂未绑定附加世界书</span>`:``}
            </div>

            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-passport"></i> 当前聊天世界书</h4>
                        <span class="st-d-card-s">仅对当前存档生效</span>
                    </div>
                    ${r&&p?`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-open-world="${s(a)}"><i class="fa-solid fa-book-open"></i> 打开编辑</button>`:``}
                </div>
                ${r?`<select class="st-d-select" data-bind="chat-world">${g(a)}</select>`:`<div class="st-d-inline-note">
                               <span>进入该角色对话后即可直接切换或解绑当前聊天世界书。</span>
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="enter-for-chat-world">进入最新对话</button>
                           </div>`}
            </div>
        </div>`}function oi(e){let t=i(),n=t?.powerUserSettings,r=n?.personas&&typeof n.personas==`object`?Object.entries(n.personas):[],a=n?.persona_descriptions??{},o=t?.userAvatar||``;return r.length===0?`<div class="st-d-empty">还没有用户设定，可在「用户设定」中添加，或点击上方「更多 → 转换为用户设定」。</div>`:`
        <section class="st-d-section">
            <div class="st-chats-head">
                <h4 class="st-d-h">关联用户设定（关联后进入该角色对话将自动切换）</h4>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="convert-to-persona">
                    <i class="fa-solid fa-user-plus"></i> 转为新用户设定
                </button>
            </div>
            <div class="st-p-list">${r.map(([t,n])=>{let r=a[t]??{},i=(Array.isArray(r.connections)?r.connections:[]).some(t=>t?.type===`character`&&t?.id===e.avatar),c=t===o,l=r.title?` · ${r.title}`:``,u=String(r.description??``).trim();return`
                <div class="st-p-row${i?` is-linked`:``}">
                    <img class="st-p-avatar" src="/User Avatars/${encodeURIComponent(t)}" alt="" loading="lazy">
                    <div class="st-p-info">
                        <div class="st-p-name">
                            <span>${s(n)}${s(l)}</span>
                            ${c?`<span class="st-chat-pill">当前使用</span>`:``}
                            ${i?`<span class="st-chat-pill is-branch">已关联此卡</span>`:``}
                        </div>
                        ${u?`<div class="st-p-desc">${s(u)}</div>`:``}
                    </div>
                    <div class="st-p-ops">
                        <button type="button" class="st-btn ${i?`st-btn-primary`:`st-btn-ghost`} st-btn-xs" data-toggle-persona="${s(t)}">
                            ${i?`取消关联`:`关联到此卡`}
                        </button>
                        ${c?``:`<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-use-persona="${s(t)}">立即使用</button>`}
                    </div>
                </div>`}).join(``)}</div>
        </section>`}function si(e){let t=U(e);return`
        <div class="st-d-edit-form">
            <div class="st-d-meta-grid">
                <label class="st-d-field">
                    <span class="st-d-h">创作者（Creator）</span>
                    <input type="text" class="st-d-input" data-edit-field="creator" value="${s(t.creator)}" placeholder="作者名（可选）">
                </label>
                <label class="st-d-field">
                    <span class="st-d-h">版本号（Version）</span>
                    <input type="text" class="st-d-input" data-edit-field="character_version" value="${s(t.version)}" placeholder="如 1.0.0（可选）">
                </label>
            </div>
            <label class="st-d-field">
                <span class="st-d-h">角色描述（Description）</span>
                <textarea class="st-d-textarea" rows="7" data-edit-field="description" placeholder="输入角色的外貌、背景与人设描述…">${s(t.description)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">性格摘要（Personality）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="personality" placeholder="输入简短性格摘要（可选）…">${s(t.personality)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">情景（Scenario）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="scenario" placeholder="输入当前对话背景情景（可选）…">${s(t.scenario)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">系统提示词覆盖（System Prompt）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="system_prompt" placeholder="留空则使用全局预设系统提示词…">${s(t.systemPrompt)}</textarea>
            </label>
            <label class="st-d-field">
                <span class="st-d-h">后置历史指令（Post-History Instructions）</span>
                <textarea class="st-d-textarea" rows="3" data-edit-field="post_history_instructions" placeholder="插入在聊天历史之后的指令（可选）…">${s(t.postHistory)}</textarea>
            </label>
        </div>`}function ci(e){let t=U(e),n=t.greetings.length===0?`<div class="st-d-empty">暂无备选开场白，点击右上角「新增备选开场白」添加。</div>`:t.greetings.map((e,n)=>`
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
                    <textarea class="st-d-textarea" rows="4" data-alt-greeting-idx="${n}" placeholder="输入第 ${n+1} 条备选开场白…">${s(e)}</textarea>
                </div>`).join(``);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">默认开场白（First Message）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="first_mes" placeholder="输入角色的默认第一条开场白…">${s(t.firstMes)}</textarea>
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
        </div>`}function li(e){let t=U(e);return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">示例对话（Messages Example）</span>
                <textarea class="st-d-textarea is-code" rows="13" data-edit-field="mes_example" placeholder="<START>&#10;{{user}}: ...&#10;{{char}}: ...">${s(t.example)}</textarea>
            </label>
        </div>`}function ui(e){let t=U(e),n=t.depthPrompt;return`
        <div class="st-d-edit-form">
            <label class="st-d-field">
                <span class="st-d-h">创作者备注（Creator Notes，不发送给模型）</span>
                <textarea class="st-d-textarea" rows="6" data-edit-field="creator_notes" placeholder="记录角色卡用法说明、推荐预设或游玩备注…">${s(t.notes)}</textarea>
            </label>
            <div class="st-d-card is-compact">
                <div class="st-d-card-head">
                    <div class="st-d-card-head-text">
                        <h4 class="st-d-card-t"><i class="fa-solid fa-note-sticky"></i> 角色深度注释（Character's Note）</h4>
                        <span class="st-d-card-s">按指定深度注入上下文</span>
                    </div>
                </div>
                <textarea class="st-d-textarea" rows="4" data-edit-dp="prompt" placeholder="留空则不注入角色深度注释…">${s(n.prompt)}</textarea>
                <div class="st-d-dp-row">
                    <label class="st-d-dp-item">
                        <span>注入深度（Depth）</span>
                        <input type="number" class="st-d-input st-d-dp-num" min="0" max="999" step="1" data-edit-dp="depth" value="${s(n.depth)}">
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
        </div>`}function Z(){let e=V();if(!e||!y)return;let t={chats:ii,world:ai,personas:oi,overview:si,greetings:ci,example:li,notes:ui};y.body.innerHTML=(t[x]??ii)(e);for(let e of y.tabs)e.classList.toggle(`is-active`,e.dataset.tab===x);let n=y.body.querySelector(`.st-chat-search`);n&&n.addEventListener(`input`,()=>{T=n.value,Z();let e=y.body.querySelector(`.st-chat-search`);e&&(e.focus(),e.setSelectionRange(e.value.length,e.value.length))})}function Q(){let e=i(),n=V();if(!n||!y)return;let a=U(n,e),o=c(n),l=[a.creator?`作者 ${a.creator}`:``,a.version?`v${a.version}`:``,t(n.date_last_chat)].filter(Boolean).join(` · `);y.cover.innerHTML=`<img src="${s(r(n))}" alt="">`,y.title.textContent=a.name,y.sub.textContent=l||`未开始阅读`;let u=new Set(Array.isArray(e?.tagMap?.[n.avatar])?e.tagMap[n.avatar]:[]),d=a.tags.map(e=>{let t=u.has(e.id);return`<span class="st-d-tag"${e.color?` style="border-color:${s(e.color)}"`:``}>
                ${e.color?`<i class="st-d-tag-dot" style="background:${s(e.color)}"></i>`:``}
                <span>${s(e.name)}</span>
                ${t?`<button type="button" class="st-d-tag-rm" data-rm-tag-id="${s(e.id)}" title="移除标签"><i class="fa-solid fa-xmark"></i></button>`:``}
            </span>`}).join(``);y.tags.innerHTML=`${d}<button type="button" class="st-d-tag-add" data-head-act="tags"><i class="fa-solid fa-plus"></i> 标签</button>`,y.favBtn.classList.toggle(`is-fav`,o),y.favBtn.title=o?`取消收藏`:`加入收藏`,y.favBtn.innerHTML=`<i class="${o?`fa-solid`:`fa-regular`} fa-star"></i><span>${o?`已收藏`:`收藏`}</span>`;let f=at(),p=ot(),m=!(!a.world||p&&!f.includes(a.world)),h=H()?String(e?.chatMetadata?.world_info??``):``,g=!(!h||p&&!f.includes(h));y.worldBtn.classList.toggle(`is-bound`,m||g);let _=document.body.classList.contains(`st-shelf-open`);y.openBtn.textContent=_?`进入最新对话`:`返回阅读`}async function di(e){let t=e.avatar;C=!0,S=[],Z();try{let n=await u(e);if(V()?.avatar!==t)return;S=n}catch{S=[]}finally{C=!1,b!==null&&x===`chats`&&Z()}let n=g(t);(!n||n.totalChars===0)&&S.length>0&&!w&&await ea(e)}async function ea(t){if(!w&&t){w=!0,x===`chats`&&Z();try{await e(t,S.length?S:null)}finally{w=!1,b!==null&&x===`chats`&&Z()}}}async function ta(e,{tab:t=`chats`}={}){if(!y)return;let n=Number(e),r=i()?.characters?.[n];Number.isFinite(n)&&r&&(await q(),K(`idle`),b=n,x=t,D=T=``,k=O=!1,j=A=null,X(null),Y(),v.classList.add(`is-open`),v.setAttribute(`aria-hidden`,`false`),m(),M=r.shallow?r.avatar:null,Q(),Z(),r.shallow&&st(n,r.avatar).then(()=>{b===n&&ra()&&(Q(),Z(),E===`more`&&dr())}),L().then(()=>{b===n&&ra()&&(Q(),x===`world`&&Z(),O&&Y())}).catch(()=>{}),di(r))}function na(e={}){let t=Number(i()?.characterId);Number.isFinite(t)&&i()?.characters?.[t]&&ta(t,e)}function $(){v&&(q(),K(`idle`),X(null),k=O=!1,M=j=A=null,Y(),v.classList.remove(`is-open`),v.setAttribute(`aria-hidden`,`true`),m(),b=null)}function ra(){return!!v?.classList.contains(`is-open`)}function ia({onOpenChat:e,onNewChat:t,onOpenTimeline:n,onOpenWorldInfo:r,onOpenNativeChars:a,onChanged:o}={}){if(!(v||document.getElementById(te))){I=e??null,le=t??null,ue=n??null,de=r??null,et=a??null,tt=o??null,v=document.createElement(`div`),v.id=te,v.className=`st-shell-root`,v.setAttribute(`aria-hidden`,`true`),v.innerHTML=`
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
                ${ne.map(e=>`<button type="button" class="st-d-tab" data-tab="${e.id}">${e.label}</button>`).join(``)}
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
        </div>`,document.body.appendChild(v),y={modal:v.querySelector(`.st-d-modal`),head:v.querySelector(`.st-d-head`),body:v.querySelector(`.st-d-body`),cover:v.querySelector(`.st-d-cover`),title:v.querySelector(`.st-d-name`),sub:v.querySelector(`.st-d-sub`),tags:v.querySelector(`.st-d-tags`),favBtn:v.querySelector(`.st-d-fav-btn`),worldBtn:v.querySelector(`.st-d-world-btn`),tagPop:v.querySelector(`.st-d-tag-pop`),exportPop:v.querySelector(`.st-d-export-pop`),morePop:v.querySelector(`.st-d-more-pop`),tabs:[...v.querySelectorAll(`.st-d-tab`)],openBtn:v.querySelector(`[data-act="open-chat"]`),saveStatusEl:v.querySelector(`.st-d-save-status`),delOverlay:v.querySelector(`.st-del-overlay`)},v.querySelector(`.st-d-veil`).addEventListener(`click`,$),v.querySelector(`.st-d-close`).addEventListener(`click`,$),v.querySelector(`[data-act="close"]`).addEventListener(`click`,$),y.openBtn.addEventListener(`click`,async()=>{let e=b;await q(),$(),e!==null&&document.body.classList.contains(`st-shelf-open`)&&I?.(e,null)}),y.modal.addEventListener(`click`,e=>{E&&(e.target.closest(`.st-d-pop, [data-head-act="tags"], [data-head-act="export"], [data-head-act="more"]`)||X(null))}),v.querySelector(`.st-d-head`).addEventListener(`click`,e=>{let t=e.target.closest(`[data-rm-tag-id]`);if(t){e.stopPropagation();let n=(i()?.tags??[]).find(e=>e?.id===t.dataset.rmTagId);n&&rn(n,!0);return}let n=e.target.closest(`[data-head-act]`)?.dataset.headAct;if(n===`fav`)return void ut();if(n===`world-tab`)X(null),x=`world`,Z();else if(n===`duplicate`)X(null),sn();else if(n===`delete`)X(null),O=!0,L().then(()=>Y()).catch(()=>Y());else if(n===`tags`||n===`export`||n===`more`){e.stopPropagation();let t=e.target.closest(`[data-head-act]`);X(E===n?null:n,t)}}),y.head?.querySelector(`.st-d-actions`)?.addEventListener(`scroll`,()=>{(E===`export`||E===`more`)&&X(null)},{passive:!0}),y.tagPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-create-tag]`);if(t){an(t.dataset.createTag);return}let n=e.target.closest(`[data-toggle-tag-id]`);if(n){let e=i(),t=V(),r=(e?.tags??[]).find(e=>e?.id===n.dataset.toggleTagId),a=!!e?.tagMap?.[t?.avatar]?.includes(n.dataset.toggleTagId);r&&rn(r,a)}}),y.exportPop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-export-fmt]`);t&&on(t.dataset.exportFmt)}),y.morePop.addEventListener(`click`,e=>{let t=e.target.closest(`[data-more-act]`)?.dataset.moreAct;if(t){if(t===`world-tab`)X(null),x=`world`,Z();else if(t===`personas-tab`)X(null),x=`personas`,Z();else if(t===`rename`)cn();else if(t===`duplicate`)X(null),sn();else if(t===`replace-file`)ln();else if(t===`replace-url`)un();else if(t===`convert-persona`)rr();else if(t===`import-tags`)er();else if(t===`import-lore`)tr();else if(t===`assistant`)nr();else if(t===`source`){let e=dn(V());X(null),e&&window.open(e,`_blank`,`noopener`)}else(t===`overrides`||t===`gallery`||t===`native-edit`)&&or(t)}}),y.delOverlay.addEventListener(`change`,e=>{e.target.matches(`input[type="checkbox"]`)&&sr()}),y.delOverlay.addEventListener(`click`,e=>{if(e.target===y.delOverlay&&!k){O=!1,Y();return}let t=e.target.closest(`[data-del-act]`)?.dataset.delAct;t===`cancel`&&!k?(O=!1,Y()):t===`confirm`&&cr()});for(let e of y.tabs)e.addEventListener(`click`,()=>{x=e.dataset.tab,Z()});y.body.addEventListener(`click`,e=>{let t=e.target.closest(`[data-rename-chat]`);if(t&&b!==null){e.stopPropagation(),ni(t.dataset.renameChat);return}let n=e.target.closest(`[data-del-chat]`);if(n&&b!==null){e.stopPropagation(),ri(n.dataset.delChat);return}let r=e.target.closest(`[data-chat-file]`);if(r&&b!==null){let e=b,t=r.dataset.chatFile;$(),I?.(e,t);return}let i=e.target.closest(`[data-open-world]`);if(i){let e=i.dataset.openWorld;$(),de?.(e);return}let a=e.target.closest(`[data-rm-aux]`);if(a){let e=V();e&&tn(W(e).filter(e=>e!==a.dataset.rmAux));return}let o=e.target.closest(`[data-toggle-persona]`);if(o){ir(o.dataset.togglePersona);return}let s=e.target.closest(`[data-use-persona]`);if(s){ar(s.dataset.usePersona);return}let c=e.target.closest(`[data-alt-act]`);if(c){let e=V();if(!e)return;let t=c.dataset.altAct,n=[...U(e).greetings],r=Number(c.dataset.altIdx);if(t===`add`){n.push(``),J(`alternate_greetings`,n,{immediate:!0}),Z();let e=y.body.querySelectorAll(`[data-alt-greeting-idx]`);e[e.length-1]?.focus();return}if(!Number.isInteger(r)||r<0||r>=n.length)return;t===`delete`?n.splice(r,1):t===`up`&&r>0?[n[r-1],n[r]]=[n[r],n[r-1]]:t===`down`&&r<n.length-1&&([n[r],n[r+1]]=[n[r+1],n[r]]),J(`alternate_greetings`,n,{immediate:!0}),Z();return}let l=e.target.closest(`[data-act]`)?.dataset.act;if(l===`recalc-stats`&&b!==null){let e=V();e&&ea(e)}else if(l===`open-timeline`&&b!==null){let e=b;q().then(()=>{$(),ue?.(e)})}else if(l===`new-chat`&&b!==null){let e=b;q().then(()=>{$(),le?.(e)})}else if(l===`new-primary-world`)en();else if(l===`import-embed-lore`)tr();else if(l===`enter-for-chat-world`&&b!==null){let e=b;q().then(()=>{$(),I?.(e,null)})}else l===`convert-to-persona`&&rr()}),y.body.addEventListener(`input`,e=>{let t=e.target;if(t instanceof HTMLInputElement||t instanceof HTMLTextAreaElement){if(t.dataset.editField)J(t.dataset.editField,t.value);else if(t.dataset.altGreetingIdx!==void 0){let e=V(),n=Number(t.dataset.altGreetingIdx);if(!e||!Number.isInteger(n)||n<0)return;let r=[...U(e).greetings];r[n]=t.value;let i=t.closest(`.st-d-alt-card`)?.querySelector(`.st-d-alt-len`);i&&(i.textContent=`${t.value.length} 字`),J(`alternate_greetings`,r)}else if(t.dataset.editDp===`prompt`)J(`depth_prompt`,{prompt:t.value});else if(t.dataset.editDp===`depth`){let e=Number(t.value);Number.isFinite(e)&&e>=0&&J(`depth_prompt`,{depth:Math.round(e)})}}}),y.body.addEventListener(`keydown`,e=>{if(e.key!==`Enter`&&e.key!==` `||e.target.closest(`button, input, select, textarea, a`))return;let t=e.target.closest(`[data-chat-file]`);if(t&&b!==null){e.preventDefault();let n=b,r=t.dataset.chatFile;$(),I?.(n,r)}}),y.body.addEventListener(`change`,e=>{let t=e.target.closest(`[data-edit-dp="role"]`);if(t instanceof HTMLSelectElement){J(`depth_prompt`,{role:t.value},{immediate:!0});return}let n=e.target.closest(`[data-bind]`);if(!n)return;let r=n.dataset.bind;if(r===`primary-world`)dt(n.value);else if(r===`add-aux-world`){let e=n.value,t=V();if(e&&t){let n=W(t);n.includes(e)||tn([...n,e])}}else r===`chat-world`&&nn(n.value)})}}function aa(){v?.remove(),v=null,m(),j=A=b=y=null,S=[]}export{$ as close,U as getField,ra as isOpen,ia as mount,ta as open,na as openCurrent,aa as unmount};