/**
 * 界面设置页 —— 直接渲染在统一现代多级工作台（#st-workspace）中
 *   - 电脑端 / 手机端封面墙单卡宽度独立设置
 *   - 支持一键重显手机阅读页贴边隐藏引导
 */

import { getPrefs, setPref, resetPrefs } from '../shelf/prefs.js';

export function applySkin() {
    const skin = getPrefs().skin;
    document.body.dataset.shSkin = skin === 'light' || skin === 'paper' ? skin : '';
}

export function renderSettingsPage(host, { onSkinChange } = {}) {
    if (!host) return;
    const p = getPrefs();
    const isMob = window.innerWidth <= 768;

    host.innerHTML = `
        <div class="st-set-page">
            <section class="st-set-card">
                <h3 class="st-set-card-h">外观与视觉皮肤</h3>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">界面主题皮肤</span>
                        <span class="st-set-row-s">仅作用于首页书架与设置工作台；阅读页与两侧阅读条始终跟随酒馆主题及自定义 CSS 配色</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-skin="theme"${p.skin === 'theme' ? ' class="is-active"' : ''}>跟随主题</button>
                        <button type="button" data-skin="light"${p.skin === 'light' ? ' class="is-active"' : ''}>阅读器浅色</button>
                        <button type="button" data-skin="paper"${p.skin === 'paper' ? ' class="is-active"' : ''}>羊皮纸</button>
                    </div>
                </div>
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

            <div class="st-set-foot">
                <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认设置</button>
                <span class="st-set-row-s">界面设定与世界书分组已写入酒馆设置，支持 VPS / 局域网 / TT 双端自动同步</span>
            </div>
        </div>`;

    const rerender = () => renderSettingsPage(host, { onSkinChange });

    for (const btn of host.querySelectorAll('[data-skin]')) {
        btn.addEventListener('click', () => {
            setPref('skin', btn.dataset.skin);
            applySkin();
            onSkinChange?.();
            rerender();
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
    host.querySelector('.st-set-reset')?.addEventListener('click', () => {
        resetPrefs();
        applySkin();
        onSkinChange?.();
        rerender();
    });
}
