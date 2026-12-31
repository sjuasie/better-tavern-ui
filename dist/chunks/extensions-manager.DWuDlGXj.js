import{Cn as e,Dt as t,On as n,_n as r,mn as i}from"../index.js";var a=`st-ext-manager`,o=`extensions_sortByName`,s=5,c=5e3,l=null,u=!1,d=[],f=``,p=`all`,m=!1,h=!1,g=0,_=0,ee=0,v=!1,y=``,b=null,x=null,S=null,C=``,w=null;function T(...e){console.log(`%c[BetterTavern UI / Extensions]`,`color:#4f8cff`,...e)}async function E(){if(w)return w;try{w=await n(()=>import(`/scripts/extensions.js`),[],import.meta.url)}catch(e){T(`加载酒馆扩展模块失败:`,e),w=null}return w}async function D(){try{let e=await n(()=>import(`/script.js`),[],import.meta.url);if(typeof e?.saveSettings==`function`){await e.saveSettings();return}}catch{}try{let e=r();typeof e?.saveSettingsDebounced==`function`&&e.saveSettingsDebounced()}catch{}}function O(){let e=r();return typeof e?.getRequestHeaders==`function`?e.getRequestHeaders():{"Content-Type":`application/json`}}function k(){let e=r();return e?.currentUser&&typeof e.currentUser.admin==`boolean`?e.currentUser.admin:!0}function A(){let e=globalThis.window?.__TAURI__?.core?.invoke;return typeof e==`function`?e:null}async function te(){if(C)return C;if(!e())return``;let t=A();return t?(S||(S=t(`get_runtime_paths`).then(e=>{let t=String(e?.data_root??e?.dataRoot??``).trim();return C=t,t}).catch(()=>``)),S):``}function ne(e,t){let n=e.includes(`\\`)?`\\`:`/`;return[e.replace(/[\\/]+$/,``),...t.map(e=>String(e||``).replace(/^[\\/]+|[\\/]+$/g,``)).filter(Boolean)].join(n)}async function re(e){if(e.extensionPath)return e.extensionPath;let t=await te();return t?e.type===`global`?ne(t,[`extensions`,`third-party`,e.folderName]):ne(t,[`default-user`,`extensions`,e.folderName]):e.type===`global`?`public/scripts/extensions/third-party/${e.folderName}`:`data/${function(){let e=r();return String(e?.currentUser?.handle??``).trim()||`default-user`}()}/extensions/${e.folderName}`}async function ie(e){try{if(navigator.clipboard?.writeText)return await navigator.clipboard.writeText(e),!0}catch{}try{let t=document.createElement(`textarea`);t.value=e,t.style.position=`fixed`,t.style.opacity=`0`,t.style.pointerEvents=`none`,document.body.appendChild(t),t.select();let n=document.execCommand(`copy`);return t.remove(),n}catch{return!1}}async function ae(t){let n=j(t);if(!n)return;let r=e()?A():null;if(r)try{await r(`plugin:opener|open_url`,{url:n});return}catch{}window.open(n,`_blank`,`noopener,noreferrer`)}async function oe(t){let n=await re(t),r=e()?A():null;if(r&&C){try{await r(`plugin:opener|open_path`,{path:n});return}catch{}try{await r(`plugin:opener|reveal_item_in_dir`,{paths:[n]});return}catch{}}await ie(n)?globalThis.toastr?.info?.(n,`已复制目录路径`):globalThis.toastr?.info?.(n,`扩展目录路径`)}function j(e){let t=String(e||``).trim();if(!t)return``;let n=t.match(/^git@([^:]+):(.+?)(?:\.git)?$/i);if(n)return`https://${n[1]}/${n[2].replace(/^\/+/,``)}`;let r=t.match(/^ssh:\/\/(?:[^@]+@)?([^/]+)\/(.+?)(?:\.git)?$/i);if(r)return`https://${r[1]}/${r[2].replace(/^\/+/,``)}`;try{let e=new URL(t);return[`http:`,`https:`].includes(e.protocol)?(e.pathname.endsWith(`.git`)&&(e.pathname=e.pathname.slice(0,-4)),e.href):``}catch{return``}}function M(e){try{let t=new URL(e).hostname.toLowerCase();return t===`github.com`||t.endsWith(`.github.com`)}catch{return!1}}function N(e,t){if(!e)return``;try{let n=t?.getAuthorFromUrl?.(e);if(n?.name)return String(n.name)}catch{}try{let t=new URL(e).pathname.split(`/`).filter(Boolean);if(t.length>=2)return t[0]}catch{}return``}function se(e){return String(e?.folderName||``).toLowerCase()===`better-tavern-ui`}async function ce(e){let t=!!e,n=document.getElementById(`extensions_notify_updates`);if(n instanceof HTMLInputElement){n.checked=t,n.dispatchEvent(new Event(`input`,{bubbles:!0}));return}let r=await E();r?.extension_settings&&(r.extension_settings.notifyUpdates=t,await D())}async function P(e,t){let n=e?.manifest?.hooks?.[t],r=e?.manifest?.js;if(typeof n!=`string`||!n||typeof r!=`string`||!r)return;let i=`/scripts/extensions/${e.fullName}/${r}`;try{let e=await import(i);if(typeof e?.[n]!=`function`)return;let t=e[n]();await Promise.race([t instanceof Promise?t:Promise.resolve(t),new Promise(e=>window.setTimeout(e,c))])}catch(n){T(`执行扩展钩子 ${t} 失败 (${e.fullName}):`,n)}}async function le(e){try{let t=await fetch(`/scripts/extensions/${e}/manifest.json`,{cache:`no-store`});if(!t.ok)return null;let n=await t.json();return n&&typeof n==`object`?n:null}catch{return null}}async function F(){let e=await E(),t=Array.isArray(e?.extension_settings?.disabledExtensions)?e.extension_settings.disabledExtensions:[],n=new Set(t),r=[];try{let e=await fetch(`/api/extensions/discover`,{cache:`no-store`});if(e.ok){let t=await e.json();Array.isArray(t)&&(r=t)}}catch{}if(r.length===0&&Array.isArray(e?.extensionNames)){let t=e?.extensionTypes||{};r=e.extensionNames.map(e=>({name:e,type:String(t[e]||(e.startsWith(`third-party`)?`local`:`system`))}))}let i=r.filter(e=>e&&typeof e.name==`string`&&(e.name.startsWith(`third-party`)||e.type===`local`||e.type===`global`)),a=new Map(d.map(e=>[e.fullName,e]));d=await Promise.all(i.map(async t=>{let r=t.name,i=r.replace(/^third-party/,``),o=r.replace(/^third-party[\\/]+/,``),s=t.type===`global`?`global`:`local`,c=e?.getExtensionManifest?.(r)||null;c||(c=await le(r));let l=c&&typeof c==`object`?c:{},u=a.get(r),d=j(l.homePage||``),f=u?.remoteUrl||``,p=j(f)||d,m=Number.parseInt(l.loading_order,10);return{fullName:r,externalId:i,folderName:o,type:s,manifest:l,displayName:String(l.display_name||o).trim()||o,version:String(l.version||``).trim(),author:String(l.author||``).trim(),homePage:d,loadingOrder:Number.isFinite(m)?m:999,autoUpdate:!!l.auto_update,hasCleanHook:typeof l?.hooks?.clean==`string`&&l.hooks.clean.length>0,disabled:n.has(r),busy:!1,updating:!1,versionStatus:u?.versionStatus===`done`?`done`:`pending`,isGitRepo:u?.isGitRepo??!1,branch:u?.branch||``,commit:u?.commit||``,isUpToDate:u?.isUpToDate??!0,remoteUrl:f,repoUrl:p,repoAuthor:u?.repoAuthor||N(p,e)||String(l.author||``).trim(),extensionPath:u?.extensionPath||``}})),ue()}function ue(){d.sort((e,t)=>m?e.displayName.localeCompare(t.displayName,`zh-CN`)||e.loadingOrder-t.loadingOrder:e.loadingOrder-t.loadingOrder||e.displayName.localeCompare(t.displayName,`zh-CN`))}function de(){b&&(b.abort(),b=null),g=0}async function I(e,t,n){let r=await fetch(`/api/extensions/version`,{method:`POST`,headers:O(),body:JSON.stringify({extensionName:e.externalId,global:e.type===`global`}),signal:n});if(!r.ok)return e.versionStatus=`error`,!1;let i=await r.json(),a=String(i?.currentBranchName??``).trim(),o=String(i?.currentCommitHash??``).trim(),s=String(i?.remoteUrl??``).trim(),c=!!(o||a);return e.branch=a,e.commit=o?o.slice(0,7):``,e.isGitRepo=c,e.isUpToDate=!c||!!i?.isUpToDate,e.remoteUrl=s,e.repoUrl=j(s)||e.homePage,e.repoAuthor=N(e.repoUrl,t)||e.author,e.versionStatus=`done`,!0}async function et(e){if(!e||e.versionStatus===`checking`||e.updating)return;let t=await E();e.versionStatus=`checking`,G(e);try{if(!await I(e,t)){globalThis.toastr?.error?.(`检查「${e.displayName}」更新失败`);return}e.isGitRepo?e.isUpToDate?globalThis.toastr?.success?.(`「${e.displayName}」已是最新版本`):globalThis.toastr?.info?.(`「${e.displayName}」有新版本，可点击「更新」升级`):globalThis.toastr?.info?.(`「${e.displayName}」不是 Git 仓库`)}catch(t){T(`单独检查扩展更新失败:`,e.fullName,t),e.versionStatus=`error`,globalThis.toastr?.error?.(`检查「${e.displayName}」更新失败`)}finally{G(e),K(),q(),p===`updatable`&&Y()}}async function L({force:e=!1}={}){de();let t=e?[...d]:d.filter(e=>e.versionStatus!==`done`);if(t.length===0){K();return}let n=new AbortController;b=n;let r=await E();ee=t.length,_=0,g=t.length;for(let e of t)e.versionStatus=`checking`;K(),Y();let i=0,a=async()=>{for(;i<t.length;){if(n.signal.aborted)return;let e=t[i++];try{await I(e,r,n.signal)}catch(t){if(t?.name===`AbortError`)return;e.versionStatus=`error`}finally{n.signal.aborted||(_+=1,g=Math.max(0,g-1),G(e),K(),q())}}},o=Array.from({length:Math.min(s,t.length)},()=>a());await Promise.allSettled(o),b===n&&(b=null,g=0,K(),q(),p===`updatable`&&Y())}async function tt(e,t){if(!e||e.busy)return;let n=await E();if(!n)globalThis.toastr?.error?.(`无法读取扩展状态`);else{e.busy=!0,G(e);try{if(se(e)&&!t){let t=n.extension_settings?.disabledExtensions;Array.isArray(t)&&!t.includes(e.fullName)&&t.push(e.fullName),await D(),e.disabled=!0,h=!0,globalThis.toastr?.info?.(`已标记停用 BetterTavern UI，刷新页面后生效`)}else if(t){if(typeof n.enableExtension==`function`)await n.enableExtension(e.fullName,!1);else{let t=n.extension_settings?.disabledExtensions;Array.isArray(t)&&(n.extension_settings.disabledExtensions=t.filter(t=>t!==e.fullName)),await D()}e.disabled=!1,h=!0}else{if(typeof n.disableExtension==`function`){let t=n.extension_settings?.disabledExtensions;Array.isArray(t)&&t.includes(e.fullName)||await n.disableExtension(e.fullName,!1)}else{let t=n.extension_settings?.disabledExtensions;Array.isArray(t)&&!t.includes(e.fullName)&&t.push(e.fullName),await D()}e.disabled=!0,h=!0}}catch(t){T(`切换扩展状态失败:`,e.fullName,t),globalThis.toastr?.error?.(`切换「${e.displayName}」失败`)}finally{e.busy=!1,G(e),q(),J(),X()}}}async function R(e,{quiet:t=!1}={}){if(!e||e.updating)return{updated:!1,ok:!1};if(e.type===`global`&&!k())return t||globalThis.toastr?.error?.(`没有权限更新全局扩展`),{updated:!1,ok:!1};e.updating=!0,G(e);try{let n=await fetch(`/api/extensions/update`,{method:`POST`,headers:O(),body:JSON.stringify({extensionName:e.externalId,global:e.type===`global`})});if(!n.ok){let r=await n.text().catch(()=>``);return t||globalThis.toastr?.error?.(r||n.statusText||`更新失败`,`更新「${e.displayName}」失败`),{updated:!1,ok:!1}}let r=await n.json();r?.extensionPath&&(e.extensionPath=String(r.extensionPath)),r?.shortCommitHash&&(e.commit=String(r.shortCommitHash).slice(0,7)),r?.remoteUrl&&(e.remoteUrl=String(r.remoteUrl),e.repoUrl=j(e.remoteUrl)||e.homePage),e.isUpToDate=!0,e.isGitRepo=!0,e.versionStatus=`done`;let i=await le(e.fullName);if(i&&(e.manifest=i,i.version&&(e.version=String(i.version).trim()),i.display_name&&(e.displayName=String(i.display_name).trim())),r?.isUpToDate)return t||globalThis.toastr?.success?.(`「${e.displayName}」已是最新版本`),{updated:!1,ok:!0};if(await P(e,`update`),h=!0,!t){let t=e.commit?` (${e.commit})`:``;globalThis.toastr?.success?.(`「${e.displayName}」已更新${t}，刷新后生效`)}return{updated:!0,ok:!0}}catch(n){return T(`更新扩展失败:`,e.fullName,n),t||globalThis.toastr?.error?.(`更新「${e.displayName}」失败`),{updated:!1,ok:!1}}finally{e.updating=!1,G(e),K(),q(),X()}}async function z(e){if(v)return;let t=k(),n=d.filter(n=>!(e&&n.disabled||n.type===`global`&&!t||n.versionStatus===`done`&&!n.isGitRepo));if(n.length===0){globalThis.toastr?.info?.(`没有可更新的扩展`);return}v=!0;let r=0,i=0,a=0;y=`正在更新 0/${n.length}…`,J(),K();let o=0,s=async()=>{for(;o<n.length;){let e=await R(n[o++],{quiet:!0});r+=1,e.updated&&(i+=1),e.ok||(a+=1),y=`正在更新 ${r}/${n.length}…`,K()}};await Promise.allSettled(Array.from({length:Math.min(3,n.length)},()=>s())),v=!1,y=``,J(),K(),q(),X(),i>0?(h=!0,X(),globalThis.toastr?.success?.(a>0?`已更新 ${i} 个扩展，${a} 个失败，刷新页面后生效`:`已更新 ${i} 个扩展，刷新页面后生效`)):a>0?globalThis.toastr?.warning?.(`检查完成，有 ${a} 个扩展更新失败`):globalThis.toastr?.success?.(`所有扩展均已是最新版本`)}async function nt(e){await P(e,`clean`),await D(),globalThis.toastr?.success?.(`已清除「${e.displayName}」的数据，即将刷新页面`),window.setTimeout(()=>location.reload(),900)}async function rt(e,t){t&&e.hasCleanHook&&await P(e,`clean`),await P(e,`delete`);let n=await fetch(`/api/extensions/delete`,{method:`POST`,headers:O(),body:JSON.stringify({extensionName:e.externalId,global:e.type===`global`})});if(!n.ok){let e=await n.text().catch(()=>``);throw Error(e||n.statusText||`删除失败`)}let r=await E();Array.isArray(r?.extension_settings?.disabledExtensions)&&(r.extension_settings.disabledExtensions=r.extension_settings.disabledExtensions.filter(t=>t!==e.fullName)),await D(),d=d.filter(t=>t.fullName!==e.fullName),h=!0,globalThis.toastr?.success?.(`已删除「${e.displayName}」`),U(),Q()}async function it(e){let t=e.type,n=t===`global`?`local`:`global`,r=await fetch(`/api/extensions/move`,{method:`POST`,headers:O(),body:JSON.stringify({extensionName:e.externalId,source:t,destination:n})});if(!r.ok){let e=await r.text().catch(()=>``);throw Error(e||r.statusText||`移动失败`)}e.type=n,e.extensionPath=``,h=!0;let i=await E();i?.extensionTypes&&Object.prototype.hasOwnProperty.call(i.extensionTypes,e.fullName)&&(i.extensionTypes[e.fullName]=n),globalThis.toastr?.success?.(`已将「${e.displayName}」移至${n===`global`?`全局`:`本地`}目录`),U(),G(e),X()}async function at({url:e,branch:t,global:n}){let i=j(e);if(!i)throw Error(`请输入有效的 HTTP 或 HTTPS 仓库地址`);let a=await fetch(`/api/extensions/install`,{method:`POST`,headers:O(),body:JSON.stringify({url:i,global:!!n,branch:String(t||``).trim()})});if(!a.ok){let e=await a.text().catch(()=>``);throw Error(e||a.statusText||`安装失败`)}let o=await a.json(),s=String(o?.display_name||o?.folderName||i),c=await E();try{await c?.loadExtensionSettings?.({},!1,!1)}catch{}try{let e=r();e?.eventSource&&e?.eventTypes?.EXTENSION_SETTINGS_LOADED&&await e.eventSource.emit(e.eventTypes.EXTENSION_SETTINGS_LOADED,o)}catch{}h=!0,globalThis.toastr?.success?.(`已安装「${s}」`),U(),await F(),Q(),L({force:!1})}function B(){x={kind:`install`,url:``,branch:``,installingScope:``,busy:!1,error:``},Z(),window.setTimeout(()=>{l?.querySelector(`.st-em-sub-url`)?.focus()},30)}function V(e){if(!x||x.kind!==`install`||x.busy)return;let t=!!e&&k(),n=String(x.url||``).trim();n?(x.busy=!0,x.installingScope=t?`global`:`local`,x.error=``,Z(),at({url:n,branch:x.branch,global:t}).catch(e=>{x&&x.kind===`install`&&(x.busy=!1,x.installingScope=``,x.error=e?.message||`安装失败`,Z())})):(x.error=`请输入 Git 仓库地址`,Z(),l?.querySelector(`.st-em-sub-url`)?.focus())}async function ot(e){if(e.type===`global`&&!k())globalThis.toastr?.error?.(`没有权限切换全局扩展的分支`);else{x={kind:`branch`,item:e,loading:!0,switching:!1,branches:[],selected:e.branch||``,query:``,error:``},Z();try{let t=await fetch(`/api/extensions/branches`,{method:`POST`,headers:O(),body:JSON.stringify({extensionName:e.externalId,global:e.type===`global`})});if(!t.ok){let e=await t.text().catch(()=>``);throw Error(e||t.statusText||`获取分支列表失败`)}let n=await t.json();if(!x||x.kind!==`branch`||x.item!==e)return;let r=Array.isArray(n)?n:[];x.branches=r;let i=r.find(e=>e.current);x.selected=i?.name||r[0]?.name||``,x.loading=!1,Z()}catch(t){if(!x||x.kind!==`branch`||x.item!==e)return;x.loading=!1,x.error=t?.message||`获取分支列表失败`,Z()}}}async function st(){if(!x||x.kind!==`branch`||x.switching)return;let{item:e,selected:t}=x;if(t){x.switching=!0,x.error=``,Z();try{let n=await fetch(`/api/extensions/switch`,{method:`POST`,headers:O(),body:JSON.stringify({extensionName:e.externalId,branch:t,global:e.type===`global`})});if(!n.ok){let e=await n.text().catch(()=>``);throw Error(e||n.statusText||`切换分支失败`)}e.branch=t.replace(/^origin\//,``),e.versionStatus=`pending`,h=!0,globalThis.toastr?.success?.(`「${e.displayName}」已切换至 ${e.branch}，刷新后生效`),U(),G(e),X(),L({force:!1})}catch(e){x&&x.kind===`branch`&&(x.switching=!1,x.error=e?.message||`切换分支失败`,Z())}}}function H({mode:e,item:t}){e===`delete`&&t.type===`global`&&!k()?globalThis.toastr?.error?.(`没有权限删除全局扩展`):e===`move`&&!k()?globalThis.toastr?.error?.(`没有权限移动扩展范围`):(x={kind:`confirm`,mode:e,item:t,alsoClean:!1,busy:!1,error:``},Z())}function U(){x&&(x=null,Z())}function ct(){let e=f.trim().toLowerCase();return d.filter(t=>p===`enabled`&&t.disabled||p===`disabled`&&!t.disabled||p===`updatable`&&(t.isUpToDate||!t.isGitRepo)?!1:!e||t.displayName.toLowerCase().includes(e)||t.folderName.toLowerCase().includes(e)||t.repoAuthor.toLowerCase().includes(e)||t.author.toLowerCase().includes(e)||t.branch.toLowerCase().includes(e))}function W(t){let n=k(),r=t.type===`global`,a=t.isGitRepo&&t.isUpToDate===!1,o=t.versionStatus===`checking`,s=t.isGitRepo||t.versionStatus!==`done`,c=e()&&C?`打开本地目录`:`复制目录路径`,l=[];if(t.repoAuthor&&l.push(`<span class="st-em-meta-chip"><i class="fa-solid fa-at" aria-hidden="true"></i>${i(t.repoAuthor)}</span>`),o)l.push(`<span class="st-em-meta-chip is-muted"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i>检查版本中…</span>`);else if(t.isGitRepo){let e=t.branch&&t.commit?`${t.branch} · ${t.commit}`:t.branch||t.commit;l.push(`<span class="st-em-meta-chip"><i class="fa-solid fa-code-branch" aria-hidden="true"></i>${i(e)}</span>`)}else t.versionStatus===`done`&&l.push(`<span class="st-em-meta-chip is-muted">本地扩展</span>`);t.folderName&&t.folderName!==t.displayName&&l.push(`<span class="st-em-meta-chip is-folder" title="${i(t.folderName)}">${i(t.folderName)}</span>`);let u=t.repoUrl&&M(t.repoUrl)?`fa-brands fa-github`:`fa-solid fa-arrow-up-right-from-square`,d=t.repoUrl&&M(t.repoUrl)?`打开 GitHub 仓库`:`打开项目主页`;return`
        <div class="st-em-item${t.disabled?` is-disabled`:``}${a?` has-update`:``}" data-ext-id="${i(t.fullName)}">
            <label class="st-em-switch" title="${t.disabled?`点击启用`:`点击禁用`}">
                <input type="checkbox" class="st-em-toggle-in" ${t.disabled?``:`checked`} ${t.busy?`disabled`:``}>
                <span class="st-em-slider" aria-hidden="true"></span>
            </label>
            <div class="st-em-info">
                <div class="st-em-title-row">
                    <span class="st-em-name" title="${i(t.displayName)}">${i(t.displayName)}</span>
                    ${t.version?`<span class="st-em-ver">v${i(t.version.replace(/^v/i,``))}</span>`:``}
                    ${a?`<span class="st-em-badge-upd">可更新</span>`:``}
                    <span class="st-em-scope${r?` is-global`:``}" title="${r?`所有用户可用`:`仅当前用户可用`}">
                        <i class="fa-solid ${r?`fa-server`:`fa-user`}" aria-hidden="true"></i>${r?`全局`:`本地`}
                    </span>
                </div>
                <div class="st-em-meta-row">${l.join(``)}</div>
            </div>
            <div class="st-em-acts">
                ${a&&(!r||n)?`<button type="button" class="st-em-act-btn is-primary" data-em-act="update" title="更新此扩展" ${t.updating?`disabled`:``}>
                               <i class="fa-solid ${t.updating?`fa-spinner fa-spin`:`fa-download`}" aria-hidden="true"></i>
                               <span>${t.updating?`更新中`:`更新`}</span>
                           </button>`:s?`<button type="button" class="st-em-act-btn" data-em-act="check-version" title="检查此扩展更新" ${o||t.updating?`disabled`:``}>
                                 <i class="fa-solid fa-arrows-rotate${o?` fa-spin`:``}" aria-hidden="true"></i>
                             </button>`:``}
                ${t.repoUrl?`<button type="button" class="st-em-act-btn" data-em-act="open-repo" title="${i(d)}">
                               <i class="${u}" aria-hidden="true"></i>
                           </button>`:``}
                <button type="button" class="st-em-act-btn" data-em-act="open-dir" title="${i(c)}">
                    <i class="fa-solid fa-folder-open" aria-hidden="true"></i>
                </button>
                ${n&&s?`<button type="button" class="st-em-act-btn" data-em-act="branch" title="切换分支">
                               <i class="fa-solid fa-code-branch" aria-hidden="true"></i>
                           </button>`:``}
                ${t.hasCleanHook?`<button type="button" class="st-em-act-btn" data-em-act="clean" title="清除扩展数据">
                               <i class="fa-solid fa-broom" aria-hidden="true"></i>
                           </button>`:``}
                ${n?`<button type="button" class="st-em-act-btn" data-em-act="move" title="${r?`移至本地目录`:`移至全局目录`}">
                               <i class="fa-solid fa-folder-tree" aria-hidden="true"></i>
                           </button>`:``}
                ${!r||n?`<button type="button" class="st-em-act-btn is-danger" data-em-act="delete" title="删除扩展">
                               <i class="fa-solid fa-trash-can" aria-hidden="true"></i>
                           </button>`:``}
            </div>
        </div>`}function G(e){if(!l||!u)return;let t=l.querySelector(`.st-em-list`);if(!t)return;let n=t.querySelector(`[data-ext-id="${CSS.escape(e.fullName)}"]`);if(!n)return;let r=document.createElement(`template`);r.innerHTML=W(e).trim();let i=r.content.firstElementChild;i&&n.replaceWith(i)}function K(){if(!l)return;let e=l.querySelector(`.st-em-count`);e&&(e.textContent=String(d.length));let t=l.querySelector(`.st-em-status-pill`);if(t){if(v&&y)t.hidden=!1,t.className=`st-em-status-pill is-checking`,t.innerHTML=`<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>${i(y)}</span>`;else if(g>0)t.hidden=!1,t.className=`st-em-status-pill is-checking`,t.innerHTML=`<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>检查更新 ${_}/${ee}</span>`;else{let e=d.filter(e=>e.isGitRepo&&e.isUpToDate===!1).length;e>0?(t.hidden=!1,t.className=`st-em-status-pill is-updatable`,t.innerHTML=`<i class="fa-solid fa-circle-arrow-up" aria-hidden="true"></i><span>${e} 个可更新</span>`):(t.hidden=!0,t.className=`st-em-status-pill`,t.innerHTML=``)}}let n=l.querySelector(`[data-em-head="refresh"] i`);n&&n.classList.toggle(`fa-spin`,g>0)}function q(){if(!l)return;let e=d.filter(e=>!e.disabled).length,t=d.length-e,n=d.filter(e=>e.isGitRepo&&e.isUpToDate===!1).length,r={all:d.length,enabled:e,disabled:t,updatable:n};for(let e of l.querySelectorAll(`.st-em-filter-btn`)){let t=e.dataset.emFilter;e.classList.toggle(`is-active`,t===p);let n=e.querySelector(`em`);n&&t in r&&(n.textContent=String(r[t]))}}function J(){if(!l)return;let e=l.querySelector(`[data-em-tool="sort"] span`);e&&(e.textContent=m?`按名称排序`:`按加载顺序`);let t=l.querySelector(`.st-em-notify-in`);t instanceof HTMLInputElement&&(t.checked=function(){let e=document.getElementById(`extensions_notify_updates`);return e instanceof HTMLInputElement?e.checked:!!w?.extension_settings?.notifyUpdates}());for(let e of l.querySelectorAll(`[data-em-tool="update-all"], [data-em-tool="update-enabled"]`))e.disabled=v}function Y(){if(!l)return;let e=l.querySelector(`.st-em-list`);if(!e)return;let t=ct();e.innerHTML=d.length===0?`
            <div class="st-em-empty">
                <i class="fa-solid fa-cubes" aria-hidden="true"></i>
                <p>尚未安装第三方扩展</p>
                <button type="button" class="st-em-btn is-primary" data-em-head="install">
                    <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                    <span>安装扩展</span>
                </button>
            </div>`:t.length===0?`
            <div class="st-em-empty">
                <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                <p>没有找到匹配的扩展</p>
            </div>`:t.map(W).join(``)}function X(){if(!l)return;let e=l.querySelector(`.st-em-foot`);e&&(h?(e.hidden=!1,e.innerHTML=`
        <div class="st-em-reload-hint">
            <i class="fa-solid fa-circle-info" aria-hidden="true"></i>
            <span>扩展更改将在刷新页面后生效</span>
        </div>
        <div class="st-em-foot-acts">
            <button type="button" class="st-em-btn is-primary" data-em-foot="reload">
                <i class="fa-solid fa-rotate-right" aria-hidden="true"></i>
                <span>立即刷新</span>
            </button>
        </div>`):(e.hidden=!0,e.innerHTML=``))}function Z(){if(!l)return;let e=l.querySelector(`.st-em-sub-layer`);if(e){if(!x)e.hidden=!0,e.innerHTML=``;else if(e.hidden=!1,x.kind===`install`){let t=k(),n=x.busy&&x.installingScope===`global`,r=x.busy&&x.installingScope===`local`;e.innerHTML=`
            <div class="st-em-sub-card" role="dialog" aria-modal="true" aria-label="安装第三方扩展">
                <div class="st-em-sub-head">
                    <h4><i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>安装第三方扩展</h4>
                    <button type="button" class="st-em-icon-btn" data-em-sub="close" title="关闭" ${x.busy?`disabled`:``}>
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
                <form class="st-em-sub-body st-em-install-form">
                    <label class="st-em-field">
                        <span>Git 仓库地址</span>
                        <input type="url" class="st-em-input st-em-sub-url" placeholder="https://github.com/用户名/仓库名" value="${i(x.url)}" required ${x.busy?`disabled`:``}>
                    </label>
                    <label class="st-em-field">
                        <span>分支或标签（可选）</span>
                        <input type="text" class="st-em-input st-em-sub-branch" placeholder="留空使用默认分支，如 main / dev" value="${i(x.branch)}" ${x.busy?`disabled`:``}>
                    </label>
                    ${x.error?`<div class="st-em-sub-err">${i(x.error)}</div>`:``}
                    <div class="st-em-sub-foot is-install">
                        ${t?`<button type="submit" class="st-em-btn is-primary" ${x.busy?`disabled`:``}>
                                       ${n?`<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>安装中…</span>`:`<span>为所有用户安装</span>`}
                                   </button>
                                   <button type="button" class="st-em-btn" data-em-sub="install-local" ${x.busy?`disabled`:``}>
                                       ${r?`<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>安装中…</span>`:`<span>仅为我安装</span>`}
                                   </button>`:`<button type="submit" class="st-em-btn is-primary" ${x.busy?`disabled`:``}>
                                       ${r?`<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>安装中…</span>`:`<span>仅为我安装</span>`}
                                   </button>`}
                        <button type="button" class="st-em-btn" data-em-sub="close" ${x.busy?`disabled`:``}>取消</button>
                    </div>
                </form>
            </div>`}else if(x.kind===`branch`){let t=x.query.trim().toLowerCase(),n=x.branches.filter(e=>!t||String(e.name||``).toLowerCase().includes(t)||String(e.label||``).toLowerCase().includes(t));e.innerHTML=`
            <div class="st-em-sub-card is-wide" role="dialog" aria-modal="true" aria-label="切换分支">
                <div class="st-em-sub-head">
                    <h4><i class="fa-solid fa-code-branch" aria-hidden="true"></i>切换分支 · ${i(x.item.displayName)}</h4>
                    <button type="button" class="st-em-icon-btn" data-em-sub="close" title="关闭" ${x.switching?`disabled`:``}>
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="st-em-sub-body">
                    ${x.loading?`<div class="st-em-sub-loading"><i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>正在读取远程分支列表…</span></div>`:x.error?`<div class="st-em-sub-err">${i(x.error)}</div>`:`
                                  ${x.branches.length>6?`<input type="search" class="st-em-input st-em-branch-search" placeholder="搜索分支名称…" value="${i(x.query)}">`:``}
                                  <div class="st-em-branch-list">
                                      ${n.length===0?`<div class="st-em-sub-empty">没有匹配的分支</div>`:n.map(e=>{let t=e.name===x.selected,n=String(e.commit||``).slice(0,7);return`
                                                            <button type="button" class="st-em-branch-opt${t?` is-selected`:``}" data-em-branch="${i(e.name)}">
                                                                <div class="st-em-branch-top">
                                                                    <span class="st-em-branch-name">${i(e.name)}</span>
                                                                    ${e.current?`<span class="st-em-branch-cur">当前</span>`:``}
                                                                    ${n?`<span class="st-em-branch-hash">${i(n)}</span>`:``}
                                                                </div>
                                                                ${e.label?`<div class="st-em-branch-lbl">${i(e.label)}</div>`:``}
                                                            </button>`}).join(``)}
                                  </div>`}
                    <div class="st-em-sub-foot">
                        <button type="button" class="st-em-btn" data-em-sub="close" ${x.switching?`disabled`:``}>取消</button>
                        <button type="button" class="st-em-btn is-primary" data-em-sub="confirm-branch" ${x.loading||x.switching||!x.selected?`disabled`:``}>
                            ${x.switching?`<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>切换中…</span>`:`<span>确认切换</span>`}
                        </button>
                    </div>
                </div>
            </div>`}else if(x.kind===`confirm`){let{mode:t,item:n,alsoClean:r,busy:a,error:o}=x,s=``,c=``,l=`fa-triangle-exclamation`,u=`确认`,d=!1;if(t===`delete`)s=`删除「${n.displayName}」？`,c=`删除后将移除该扩展的本地文件，操作不可撤销。`,l=`fa-trash-can`,u=`确认删除`,d=!0;else if(t===`clean`)s=`清除「${n.displayName}」的数据？`,c=`将清除该扩展保存的配置与本地数据并刷新页面，操作不可撤销。`,l=`fa-broom`,u=`确认清除`,d=!0;else if(t===`move`){let e=n.type!==`global`;s=e?`移至全局扩展？`:`移至本地扩展？`,c=e?`将「${n.displayName}」移至全局目录后，所有用户均可使用。`:`将「${n.displayName}」移至本地目录后，仅当前用户可用。`,l=`fa-folder-tree`,u=`确认移动`}e.innerHTML=`
            <div class="st-em-sub-card" role="dialog" aria-modal="true" aria-label="${i(s)}">
                <div class="st-em-sub-head">
                    <h4 class="${d?`is-danger`:``}"><i class="fa-solid ${l}" aria-hidden="true"></i>${i(s)}</h4>
                    <button type="button" class="st-em-icon-btn" data-em-sub="close" title="关闭" ${a?`disabled`:``}>
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
                <div class="st-em-sub-body">
                    <p class="st-em-sub-desc">${i(c)}</p>
                    ${t===`delete`&&n.hasCleanHook?`<label class="st-em-sub-chk">
                                   <input type="checkbox" class="st-em-also-clean" ${r?`checked`:``} ${a?`disabled`:``}>
                                   <span>同时清除扩展数据</span>
                               </label>`:``}
                    ${o?`<div class="st-em-sub-err">${i(o)}</div>`:``}
                    <div class="st-em-sub-foot">
                        <button type="button" class="st-em-btn" data-em-sub="close" ${a?`disabled`:``}>取消</button>
                        <button type="button" class="st-em-btn ${d?`is-danger`:`is-primary`}" data-em-sub="confirm-action" ${a?`disabled`:``}>
                            ${a?`<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>处理中…</span>`:`<span>${i(u)}</span>`}
                        </button>
                    </div>
                </div>
            </div>`}}}function Q(){K(),q(),J(),Y(),X(),Z()}function lt(){if(l&&l.isConnected)return;l=document.createElement(`div`),l.id=a,l.className=`st-shell-root`,l.setAttribute(`role`,`dialog`),l.setAttribute(`aria-modal`,`true`),l.setAttribute(`aria-label`,`第三方扩展管理`),l.setAttribute(`aria-hidden`,`true`),l.innerHTML=`
        <div class="st-em-card">
            <div class="st-em-head">
                <div class="st-em-title-wrap">
                    <i class="fa-solid fa-cubes" aria-hidden="true"></i>
                    <h3>第三方扩展</h3>
                    <span class="st-em-count">0</span>
                    <span class="st-em-status-pill" hidden></span>
                </div>
                <div class="st-em-head-acts">
                    <button type="button" class="st-em-btn is-primary" data-em-head="install" title="从 Git 仓库安装新扩展">
                        <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                        <span>安装<em class="st-em-btn-ext">扩展</em></span>
                    </button>
                    <button type="button" class="st-em-icon-btn" data-em-head="refresh" title="重新检查扩展更新">
                        <i class="fa-solid fa-arrows-rotate" aria-hidden="true"></i>
                    </button>
                    <button type="button" class="st-em-icon-btn" data-em-head="close" title="关闭">
                        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>
            </div>
            <div class="st-em-toolbar">
                <div class="st-em-search-row">
                    <div class="st-em-search-box">
                        <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
                        <input type="search" class="st-em-search-in" placeholder="搜索扩展名称、作者或目录…">
                        <button type="button" class="st-em-search-clear" data-em-tool="clear-search" title="清空搜索" hidden>
                            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
                        </button>
                    </div>
                    <button type="button" class="st-em-btn st-em-sort-btn" data-em-tool="sort" title="切换排序方式">
                        <i class="fa-solid fa-arrow-down-short-wide" aria-hidden="true"></i><span>按加载顺序</span>
                    </button>
                    <div class="st-em-filters" role="tablist" aria-label="扩展状态筛选">
                        <button type="button" class="st-em-filter-btn is-active" data-em-filter="all">全部<em>0</em></button>
                        <button type="button" class="st-em-filter-btn" data-em-filter="enabled">已启用<em>0</em></button>
                        <button type="button" class="st-em-filter-btn" data-em-filter="disabled">已禁用<em>0</em></button>
                        <button type="button" class="st-em-filter-btn" data-em-filter="updatable">可更新<em>0</em></button>
                    </div>
                </div>
                <div class="st-em-ops-row">
                    <div class="st-em-ops-left">
                        <button type="button" class="st-em-btn is-sm" data-em-tool="update-all" title="更新所有第三方扩展">
                            <i class="fa-solid fa-download" aria-hidden="true"></i><span>全部更新</span>
                        </button>
                        <button type="button" class="st-em-btn is-sm" data-em-tool="update-enabled" title="仅更新已启用的扩展">
                            <i class="fa-solid fa-bolt" aria-hidden="true"></i><span>更新已启用</span>
                        </button>
                    </div>
                    <div class="st-em-ops-right">
                        <label class="st-em-notify-lbl" title="有扩展更新时提醒我">
                            <input type="checkbox" class="st-em-notify-in">
                            <span>更新提醒</span>
                        </label>
                    </div>
                </div>
            </div>
            <div class="st-em-list"></div>
            <div class="st-em-foot" hidden></div>
            <div class="st-em-sub-layer" hidden></div>
        </div>`,document.body.appendChild(l),l.addEventListener(`click`,e=>{e.target===l&&(x?U():$())});let e=l.querySelector(`.st-em-search-in`),t=l.querySelector(`.st-em-search-clear`);e?.addEventListener(`input`,()=>{f=e.value||``,t&&(t.hidden=!f),Y()}),l.querySelector(`.st-em-notify-in`)?.addEventListener(`change`,e=>{ce(e.target instanceof HTMLInputElement&&e.target.checked)}),l.addEventListener(`change`,e=>{let t=e.target;if(t instanceof HTMLInputElement){if(t.classList.contains(`st-em-toggle-in`)){let e=t.closest(`.st-em-item`)?.dataset?.extId,n=d.find(t=>t.fullName===e);n&&tt(n,t.checked)}else t.classList.contains(`st-em-also-clean`)&&x?.kind===`confirm`&&(x.alsoClean=t.checked)}}),l.addEventListener(`input`,e=>{let t=e.target;if(t instanceof HTMLInputElement){if(t.classList.contains(`st-em-sub-url`)&&x?.kind===`install`)x.url=t.value;else if(t.classList.contains(`st-em-sub-branch`)&&x?.kind===`install`)x.branch=t.value;else if(t.classList.contains(`st-em-branch-search`)&&x?.kind===`branch`){x.query=t.value;let e=l.querySelector(`.st-em-branch-list`);if(e){let t=x.query.trim().toLowerCase(),n=x.branches.filter(e=>!t||String(e.name||``).toLowerCase().includes(t)||String(e.label||``).toLowerCase().includes(t));e.innerHTML=n.length===0?`<div class="st-em-sub-empty">没有匹配的分支</div>`:n.map(e=>{let t=e.name===x.selected,n=String(e.commit||``).slice(0,7);return`
                                      <button type="button" class="st-em-branch-opt${t?` is-selected`:``}" data-em-branch="${i(e.name)}">
                                          <div class="st-em-branch-top">
                                              <span class="st-em-branch-name">${i(e.name)}</span>
                                              ${e.current?`<span class="st-em-branch-cur">当前</span>`:``}
                                              ${n?`<span class="st-em-branch-hash">${i(n)}</span>`:``}
                                          </div>
                                          ${e.label?`<div class="st-em-branch-lbl">${i(e.label)}</div>`:``}
                                      </button>`}).join(``)}}}}),l.addEventListener(`submit`,e=>{let t=e.target;t instanceof HTMLFormElement&&t.classList.contains(`st-em-install-form`)&&(e.preventDefault(),V(k()))}),l.addEventListener(`click`,n=>{let r=n.target;if(!(r instanceof Element))return;if(r.classList.contains(`st-em-sub-layer`)){x&&!x.busy&&!x.switching&&U();return}let i=r.closest(`[data-em-sub]`);if(i){let e=i.dataset.emSub;if(e===`close`)U();else if(e===`install-local`)V(!1);else if(e===`confirm-branch`)st();else if(e===`confirm-action`&&x?.kind===`confirm`&&!x.busy){x.busy=!0,x.error=``,Z();let{mode:e,item:t,alsoClean:n}=x;(e===`delete`?rt(t,n):e===`clean`?nt(t):it(t)).catch(e=>{x&&x.kind===`confirm`&&(x.busy=!1,x.error=e?.message||`操作失败`,Z())})}return}let a=r.closest(`[data-em-branch]`);if(a&&x?.kind===`branch`&&!x.switching){x.selected=a.dataset.emBranch||``;for(let e of l.querySelectorAll(`.st-em-branch-opt`))e.classList.toggle(`is-selected`,e.dataset.emBranch===x.selected);let e=l.querySelector(`[data-em-sub="confirm-branch"]`);e instanceof HTMLButtonElement&&(e.disabled=!x.selected);return}let s=r.closest(`[data-em-head]`);if(s){let e=s.dataset.emHead;e===`close`?$():e===`install`?B():e===`refresh`&&F().then(()=>{Q(),L({force:!0})});return}let c=r.closest(`[data-em-filter]`);if(c){p=c.dataset.emFilter||`all`,q(),Y();return}let u=r.closest(`[data-em-tool]`);if(u){let n=u.dataset.emTool;n===`clear-search`?(f=``,e&&(e.value=``),t&&(t.hidden=!0),Y()):n===`update-all`?z(!1):n===`update-enabled`?z(!0):n===`sort`&&(m=!m,function(e){try{localStorage.setItem(o,e?`true`:`false`)}catch{}}(m),ue(),J(),Y());return}if(r.closest(`[data-em-foot]`)?.dataset.emFoot===`reload`){location.reload();return}let h=r.closest(`[data-em-act]`);if(h){let e=h.closest(`.st-em-item`)?.dataset?.extId,t=d.find(t=>t.fullName===e);if(!t)return;let n=h.dataset.emAct;n===`update`?R(t,{quiet:!1}):n===`check-version`?et(t):n===`open-repo`?ae(t.repoUrl):n===`open-dir`?oe(t):n===`branch`?ot(t):n===`clean`?H({mode:`clean`,item:t}):n===`move`?H({mode:`move`,item:t}):n===`delete`&&H({mode:`delete`,item:t})}})}function ut(e){u&&e.key===`Escape`&&(e.preventDefault(),e.stopPropagation(),x?!x.busy&&!x.switching&&U():$())}async function dt({openInstall:e=!1}={}){lt(),m=function(){try{return localStorage.getItem(o)===`true`}catch{return!1}}(),f=``,p=`all`,x=null;let n=l.querySelector(`.st-em-search-in`),r=l.querySelector(`.st-em-search-clear`);n&&(n.value=``),r&&(r.hidden=!0),u=!0,l.classList.add(`is-open`),l.setAttribute(`aria-hidden`,`false`),t(),document.addEventListener(`keydown`,ut,!0),await Promise.all([te(),F()]),u&&(Q(),e&&B(),L({force:!1}))}function $(){if(u){if(u=!1,x=null,de(),document.removeEventListener(`keydown`,ut,!0),l){l.classList.remove(`is-open`),l.setAttribute(`aria-hidden`,`true`);let e=l.querySelector(`.st-em-sub-layer`);e&&(e.hidden=!0,e.innerHTML=``)}t(),h&&globalThis.toastr?.info?.(`扩展更改将在刷新页面后生效`)}}function en(){return u}function tn(){return u?x?(!x.busy&&!x.switching&&U(),!0):($(),!0):!1}function nn(){$(),l?.remove(),l=null,d=[],h=!1}export{$ as closeExtensionsManager,tn as handleExtensionsManagerBack,en as isExtensionsManagerOpen,dt as openExtensionsManager,nn as unmountExtensionsManager};