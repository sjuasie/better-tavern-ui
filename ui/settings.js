/**
 * 界面设置页 —— 直接渲染在统一现代多级工作台（#st-workspace）中
 *   - 支持 4 套外观：跟随主题 / 阅读器浅色 / 文库纸（日间）/ 暮色纸（深色）
 *   - 文库纸 / 暮色纸内置完整阅读页排版样式，支持三档生效范围（仅非阅读页 / 仅阅读页 / 全部影响）
 *   - 电脑端 / 手机端封面墙单卡宽度独立设置
 */

import { getPrefs, setPref, resetPrefs } from '../shelf/prefs.js';
import { esc, syncPopupSkinState } from '../shelf/util.js';
import { getUpdateState, onUpdateStateChange, checkForUpdate, openUpdateModal } from './updater.js';

const THEME_BUST = Date.now().toString(36);
const BUILTIN_READ_SKINS = new Set(['paper', 'dusk']);

const SKIN_DESCRIPTIONS = {
    theme: '跟随酒馆当前主题与社区自定义 CSS 配色；已自动锁定插件侧栏结构，防止社区顶栏规则破坏布局',
    light: '仅作用于非阅读页（书架、工作台与酒馆原生弹窗），阅读页保持酒馆主题及自定义 CSS',
    paper: '内置自制「便签纸 / 日轻风格-日间」燕麦再生纸主题，可选仅非阅读页、仅阅读页或全部页面生效',
    dusk: '内置自制「暮色纸 / 日轻风格-深色」夜色纸面主题，可选仅非阅读页、仅阅读页或全部页面生效',
};

function syncBuiltinThemeLink(rdSkin, onThemeReady) {
    const existing = document.head.querySelector('link[data-st-modern-theme]');
    if (!rdSkin || !BUILTIN_READ_SKINS.has(rdSkin)) {
        existing?.remove();
        onThemeReady?.();
        return;
    }

    if (existing && existing.dataset.stModernTheme === rdSkin) {
        // 仅当酒馆 #custom-style 实际排在内置主题之后时才移动位置，避免重复触发样式表重解析
        const customStyle = document.getElementById('custom-style');
        if (customStyle && existing.compareDocumentPosition(customStyle) & Node.DOCUMENT_POSITION_FOLLOWING) {
            document.head.appendChild(existing);
        }
        onThemeReady?.();
        return;
    }

    existing?.remove();
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.dataset.stModernTheme = rdSkin;
    link.href = new URL(`../style/themes/${rdSkin}.css`, import.meta.url).href + '?b=' + THEME_BUST;
    link.onload = () => onThemeReady?.();
    link.onerror = () => onThemeReady?.();
    document.head.appendChild(link);
}

export function removeBuiltinThemeStyles() {
    for (const link of document.head.querySelectorAll('link[data-st-modern-theme]')) {
        link.remove();
    }
    delete document.body.dataset.shSkin;
    delete document.body.dataset.rdSkin;
    delete document.body.dataset.popupSkin;
    document.body.classList.remove('st-skin-popup');
}

export function applySkin({ onThemeReady } = {}) {
    const { skin, skinScope } = getPrefs();
    const scope = skinScope === 'shell' || skinScope === 'read' || skinScope === 'both' ? skinScope : 'both';
    const isDual = BUILTIN_READ_SKINS.has(skin);

    const shSkin =
        skin === 'light'
            ? 'light'
            : isDual && (scope === 'shell' || scope === 'both')
              ? skin
              : '';
    const rdSkin = isDual && (scope === 'read' || scope === 'both') ? skin : '';

    if (document.body.dataset.shSkin !== shSkin) document.body.dataset.shSkin = shSkin;
    if (document.body.dataset.rdSkin !== rdSkin) document.body.dataset.rdSkin = rdSkin;
    syncPopupSkinState();
    syncBuiltinThemeLink(rdSkin, onThemeReady);
}

export function renderSettingsPage(host, { onSkinChange } = {}) {
    if (!host) return;
    const p = getPrefs();
    const isMob = window.innerWidth <= 768;
    const isDual = BUILTIN_READ_SKINS.has(p.skin);
    const scope = p.skinScope === 'shell' || p.skinScope === 'read' || p.skinScope === 'both' ? p.skinScope : 'both';
    const skinDesc = SKIN_DESCRIPTIONS[p.skin] ?? SKIN_DESCRIPTIONS.theme;
    const skinTitle = p.skin === 'dusk' ? '暮色纸' : '文库纸';

    host.innerHTML = `
        <div class="st-set-page">
            <section class="st-set-card">
                <h3 class="st-set-card-h">外观与内置主题</h3>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">界面主题皮肤</span>
                        <span class="st-set-row-s">${skinDesc}</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-skin="theme"${p.skin === 'theme' ? ' class="is-active"' : ''}>跟随主题</button>
                        <button type="button" data-skin="light"${p.skin === 'light' ? ' class="is-active"' : ''}>阅读器浅色</button>
                        <button type="button" data-skin="paper"${p.skin === 'paper' ? ' class="is-active"' : ''}>文库纸</button>
                        <button type="button" data-skin="dusk"${p.skin === 'dusk' ? ' class="is-active"' : ''}>暮色纸</button>
                    </div>
                </div>
                ${
                    isDual
                        ? `<div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">${skinTitle}生效范围</span>
                        <span class="st-set-row-s">选择作用于非阅读页（书架/工作台/酒馆原生弹窗）、阅读页，或同时作用于全部页面</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-skin-scope="shell"${scope === 'shell' ? ' class="is-active"' : ''}>仅非阅读页</button>
                        <button type="button" data-skin-scope="read"${scope === 'read' ? ' class="is-active"' : ''}>仅阅读页</button>
                        <button type="button" data-skin-scope="both"${scope === 'both' ? ' class="is-active"' : ''}>全部影响</button>
                    </div>
                </div>`
                        : ''
                }
            </section>

            <section class="st-set-card">
                <h3 class="st-set-card-h">角色卡书架显示</h3>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">默认视图模式</span>
                        <span class="st-set-row-s">可在角色卡页右上角随时切换</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-view="cover"${p.view === 'cover' ? ' class="is-active"' : ''}>封面墙</button>
                        <button type="button" data-view="grid"${p.view === 'grid' ? ' class="is-active"' : ''}>详情网格</button>
                        <button type="button" data-view="list"${p.view === 'list' ? ' class="is-active"' : ''}>列表</button>
                    </div>
                </div>

                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            电脑端封面墙单卡宽度
                            ${!isMob ? '<span class="st-set-badge-now">当前设备</span>' : ''}
                        </span>
                        <span class="st-set-row-s">桌面与宽屏设备（&gt; 768px）下每张角色卡的最小宽度</span>
                    </div>
                    <div class="st-set-range-wrap">
                        <input type="range" class="st-set-width-pc" min="124" max="260" step="4" value="${p.cardWidthDesktop}">
                        <span class="st-set-range-val st-val-pc">${p.cardWidthDesktop}px</span>
                    </div>
                </div>

                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">
                            手机端封面墙单卡宽度
                            ${isMob ? '<span class="st-set-badge-now">当前设备</span>' : ''}
                        </span>
                        <span class="st-set-row-s">手机与窄屏设备（≤ 768px）下每张角色卡的最小宽度（默认约一行 3 张）</span>
                    </div>
                    <div class="st-set-range-wrap">
                        <input type="range" class="st-set-width-mob" min="86" max="186" step="4" value="${p.cardWidthMobile}">
                        <span class="st-set-range-val st-val-mob">${p.cardWidthMobile}px</span>
                    </div>
                </div>

                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">单击角色卡行为</span>
                        <span class="st-set-row-s">「直接进入阅读」会打开默认最新存档；历史分支与详情可点卡面右上角或底部存档按钮</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-click="open"${p.clickAction === 'open' ? ' class="is-active"' : ''}>直接进入阅读</button>
                        <button type="button" data-click="detail"${p.clickAction === 'detail' ? ' class="is-active"' : ''}>先看存档/详情</button>
                    </div>
                </div>

                <label class="st-set-check">
                    <input type="checkbox" class="st-set-badge"${p.showBadge ? ' checked' : ''}>
                    <span>封面底部显示角色标签胶囊</span>
                </label>

                <label class="st-set-check">
                    <input type="checkbox" class="st-set-time"${p.showTime ? ' checked' : ''}>
                    <span>卡底信息栏显示最近阅读时间</span>
                </label>
            </section>

            <section class="st-set-card">
                <h3 class="st-set-card-h">世界书书库与编辑器</h3>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">书库默认展示模式</span>
                        <span class="st-set-row-s">可在世界书顶栏随时切换卡片平铺或紧凑列表视图</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-wiview="grid"${p.wiBookView !== 'list' ? ' class="is-active"' : ''}>卡片平铺</button>
                        <button type="button" data-wiview="list"${p.wiBookView === 'list' ? ' class="is-active"' : ''}>紧凑列表</button>
                    </div>
                </div>

                <label class="st-set-check">
                    <input type="checkbox" class="st-set-wi-hide-bound"${p.wiHideBound ? ' checked' : ''}>
                    <span>书库默认隐藏已绑定角色卡的世界书（方便挑选独立全局世界书）</span>
                </label>

                <label class="st-set-check">
                    <input type="checkbox" class="st-set-wi-group-pos"${p.wiGroupByPos ? ' checked' : ''}>
                    <span>条目目录按注入位置与深度自动分组</span>
                </label>
            </section>

            <section class="st-set-card">
                <h3 class="st-set-card-h">阅读页与社区扩展兼容</h3>
                <label class="st-set-check">
                    <input type="checkbox" class="st-set-manage-floats"${p.manageFloatingWidgets !== false ? ' checked' : ''}>
                    <span>自动收纳管理社区工具悬浮按钮（互不重叠，首页隐藏、窄屏阅读页随左侧耳标同步显隐；如已用其他悬浮窗管理插件可关闭）</span>
                </label>
            </section>

            <section class="st-set-card st-set-upd-card"></section>

            <div class="st-set-foot">
                <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认设置</button>
                <span class="st-set-row-s">界面设定与世界书分组已写入酒馆设置，支持 VPS / 局域网 / TT 双端自动同步</span>
            </div>
        </div>`;

    const updCard = host.querySelector('.st-set-upd-card');
    const renderUpdateCard = snap => {
        if (!updCard || !updCard.isConnected) return;
        const upd = snap || getUpdateState();
        const curVerLabel = `v${String(upd.localVersion || '0.5.1').replace(/^v/i, '')}`;
        const updStatusText =
            upd.status === 'checking'
                ? '正在检查远端版本…'
                : upd.hasUpdate
                  ? `发现新版本 ${upd.remoteVersion === '新提交' ? '（远端最新提交）' : `v${String(upd.remoteVersion).replace(/^v/i, '')}`}，可点击右侧按钮确认更新`
                  : upd.status === 'latest'
                    ? '当前已是最新版本（每 6 小时自动静默检查一次）'
                    : upd.status === 'error'
                      ? upd.error || '检查更新失败，可稍后重试'
                      : '每 6 小时自动静默检查一次更新（需点击确认才会执行）';
        updCard.innerHTML = `
            <h3 class="st-set-card-h">版本与更新</h3>
            <div class="st-set-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">
                        BetterTavern UI · 当前 ${esc(curVerLabel)}
                        ${upd.hasUpdate ? '<span class="st-set-badge-now">有新版本</span>' : ''}
                    </span>
                    <span class="st-set-row-s">${esc(updStatusText)}</span>
                </div>
                <div class="st-set-upd-acts">
                    <button type="button" class="st-btn st-btn-ghost st-set-check-upd"${upd.status === 'checking' ? ' disabled' : ''}>
                        <i class="fa-solid ${upd.status === 'checking' ? 'fa-spinner fa-spin' : 'fa-rotate'}"></i>
                        ${upd.status === 'checking' ? '检测中…' : '检查更新'}
                    </button>
                    ${
                        upd.hasUpdate
                            ? `<button type="button" class="st-btn st-btn-primary st-set-do-upd">
                                   <i class="fa-solid fa-cloud-arrow-down"></i> 立即更新
                               </button>`
                            : ''
                    }
                </div>
            </div>`;
        updCard.querySelector('.st-set-check-upd')?.addEventListener('click', () => {
            void checkForUpdate({ force: true }).then(res => {
                if (res?.throttled) {
                    globalThis.toastr?.info?.('刚刚已检查过更新，请稍后再试');
                }
            });
        });
        updCard.querySelector('.st-set-do-upd')?.addEventListener('click', () => {
            openUpdateModal();
        });
    };

    renderUpdateCard(getUpdateState());

    const rerender = () => renderSettingsPage(host, { onSkinChange });
    if (typeof host._btuUnsubUpdater === 'function') {
        host._btuUnsubUpdater();
        host._btuUnsubUpdater = null;
    }
    host._btuUnsubUpdater = onUpdateStateChange(snap => {
        if (!host.isConnected || !updCard?.isConnected) {
            host._btuUnsubUpdater?.();
            host._btuUnsubUpdater = null;
            return;
        }
        renderUpdateCard(snap);
    });
    const commitSkin = () => {
        let called = false;
        const notify = () => {
            if (called) return;
            called = true;
            onSkinChange?.();
        };
        applySkin({ onThemeReady: notify });
        // 同步路径已通知一次；异步加载新内置主题 CSS 时，onload 后再补一次采样同步
        if (!called) {
            onSkinChange?.();
        }
        rerender();
    };

    for (const btn of host.querySelectorAll('[data-skin]')) {
        btn.addEventListener('click', () => {
            setPref('skin', btn.dataset.skin);
            commitSkin();
        });
    }
    for (const btn of host.querySelectorAll('[data-skin-scope]')) {
        btn.addEventListener('click', () => {
            setPref('skinScope', btn.dataset.skinScope);
            commitSkin();
        });
    }
    for (const btn of host.querySelectorAll('[data-view]')) {
        btn.addEventListener('click', () => {
            setPref('view', btn.dataset.view);
            rerender();
        });
    }
    for (const btn of host.querySelectorAll('[data-click]')) {
        btn.addEventListener('click', () => {
            setPref('clickAction', btn.dataset.click);
            rerender();
        });
    }
    for (const btn of host.querySelectorAll('[data-wiview]')) {
        btn.addEventListener('click', () => {
            setPref('wiBookView', btn.dataset.wiview);
            rerender();
        });
    }

    const pcIn = host.querySelector('.st-set-width-pc');
    const pcVal = host.querySelector('.st-val-pc');
    pcIn?.addEventListener('input', () => {
        const v = Number(pcIn.value);
        pcVal.textContent = `${v}px`;
        setPref('cardWidthDesktop', v);
    });

    const mobIn = host.querySelector('.st-set-width-mob');
    const mobVal = host.querySelector('.st-val-mob');
    mobIn?.addEventListener('input', () => {
        const v = Number(mobIn.value);
        mobVal.textContent = `${v}px`;
        setPref('cardWidthMobile', v);
    });

    host.querySelector('.st-set-badge')?.addEventListener('change', e => setPref('showBadge', e.target.checked));
    host.querySelector('.st-set-time')?.addEventListener('change', e => setPref('showTime', e.target.checked));
    host.querySelector('.st-set-wi-hide-bound')?.addEventListener('change', e => setPref('wiHideBound', e.target.checked));
    host.querySelector('.st-set-wi-group-pos')?.addEventListener('change', e => setPref('wiGroupByPos', e.target.checked));
    host.querySelector('.st-set-manage-floats')?.addEventListener('change', e => setPref('manageFloatingWidgets', e.target.checked));
    host.querySelector('.st-set-reset')?.addEventListener('click', () => {
        resetPrefs();
        commitSkin();
    });
}
