/**
 * 界面设置页 —— 直接渲染在统一现代多级工作台（#st-workspace）中
 *   - 支持 4 套外观：跟随主题 / 阅读器浅色 / 文库纸（日间）/ 暮色纸（深色）
 *   - 文库纸 / 暮色纸支持两档生效范围：仅书架 / 全开启（全开启复用酒馆原生主题切换，不叠盖旧主题）
 *   - 电脑端 / 手机端封面墙单卡宽度独立设置
 */

import { DEFAULTS, getPrefs, setPref, resetPrefs } from '../shelf/prefs.js';
import { esc, syncPopupSkinState } from '../shelf/util.js';
import { getUpdateState, onUpdateStateChange, checkForUpdate, openUpdateModal } from './updater.js';
import { syncNativeBuiltinTheme } from './builtin-themes.js';
import { solveMobileReaderLayout, normalizeBarPlacement, MOBILE_SIM_VIEWPORT } from './reader-layout.js';

const BUILTIN_READ_SKINS = new Set(['paper', 'dusk']);

const SKIN_DESCRIPTIONS = {
    theme: '跟随酒馆当前主题与社区自定义 CSS 配色；已自动锁定插件侧栏结构，防止社区顶栏规则破坏布局',
    light: '仅作用于非阅读页（书架、工作台与酒馆原生弹窗），阅读页保持酒馆主题及自定义 CSS',
    paper: '内置「文库纸 / 日轻风格-日间」燕麦再生纸主题，可选「仅书架」或「全开启」（全开启直接切换酒馆原生主题，不叠盖旧主题）',
    dusk: '内置「暮色纸 / 日轻风格-深色」夜色纸面主题，可选「仅书架」或「全开启」（全开启直接切换酒馆原生主题，不叠盖旧主题）',
};

export function removeBuiltinThemeStyles() {
    for (const link of document.head.querySelectorAll('link[data-st-modern-theme]')) {
        link.remove();
    }
    delete document.body.dataset.shSkin;
    delete document.body.dataset.rdSkin;
    delete document.body.dataset.popupSkin;
    document.body.classList.remove('st-skin-popup');
}

export function applySkin({ onThemeReady, syncNative = false } = {}) {
    const { skin, skinScope } = getPrefs();
    const scope = skinScope === 'shell' ? 'shell' : 'all';
    const isDual = BUILTIN_READ_SKINS.has(skin);

    // 清除旧版本可能残留的叠加式主题样式表
    for (const link of document.head.querySelectorAll('link[data-st-modern-theme]')) {
        link.remove();
    }

    const shSkin = skin === 'light' ? 'light' : isDual ? skin : '';
    const rdSkin = isDual && scope === 'all' ? skin : '';

    if (document.body.dataset.shSkin !== shSkin) document.body.dataset.shSkin = shSkin;
    if (document.body.dataset.rdSkin !== rdSkin) document.body.dataset.rdSkin = rdSkin;
    syncPopupSkinState();

    if (syncNative) {
        void syncNativeBuiltinTheme({ skin, skinScope: scope, userAction: true }).finally(() => {
            onThemeReady?.();
        });
    } else {
        onThemeReady?.();
    }
}

const MOB_LAYOUT_PREF_KEYS = [
    'mobReadTabSide',
    'mobReadTabOffset',
    'mobReadNavDir',
    'mobReadNavV',
    'mobReadNavH',
    'mobReadSetDir',
    'mobReadSetV',
    'mobReadSetH',
    'mobReadDoubleTap',
];

function pct(val, total) {
    return `${((val / total) * 100).toFixed(2)}%`;
}

function buildPlaceSegHtml(role, place) {
    const vOpts =
        place.dir === 'horizontal'
            ? [
                  ['top', '顶部'],
                  ['bottom', '底部'],
              ]
            : [
                  ['top', '偏上'],
                  ['middle', '居中'],
                  ['bottom', '靠下'],
              ];
    const hOpts =
        place.dir === 'horizontal'
            ? [
                  ['left', '靠左'],
                  ['center', '居中'],
                  ['right', '靠右'],
              ]
            : [
                  ['left', '左侧'],
                  ['right', '右侧'],
              ];

    return `
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">排列方向</span>
            <div class="st-seg">
                <button type="button" data-mob-bar="${role}" data-mob-dir="vertical"${place.dir === 'vertical' ? ' class="is-active"' : ''}>纵向</button>
                <button type="button" data-mob-bar="${role}" data-mob-dir="horizontal"${place.dir === 'horizontal' ? ' class="is-active"' : ''}>横向</button>
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">上下位置</span>
            <div class="st-seg">
                ${vOpts
                    .map(
                        ([val, label]) =>
                            `<button type="button" data-mob-bar="${role}" data-mob-v="${val}"${place.v === val ? ' class="is-active"' : ''}>${label}</button>`,
                    )
                    .join('')}
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">左右位置</span>
            <div class="st-seg">
                ${hOpts
                    .map(
                        ([val, label]) =>
                            `<button type="button" data-mob-bar="${role}" data-mob-h="${val}"${place.hAlign === val ? ' class="is-active"' : ''}>${label}</button>`,
                    )
                    .join('')}
            </div>
        </div>`;
}

function buildTabOffsetSectionHtml(p) {
    const side = p.mobReadTabSide || 'left';
    const offset = Math.min(100, Math.max(0, Math.round(Number(p.mobReadTabOffset ?? 4))));
    const horizontalEdge = side === 'top' || side === 'bottom';
    const presets = horizontalEdge
        ? [
              [6, '靠左'],
              [50, '居中'],
              [94, '靠右'],
          ]
        : [
              [4, '靠上'],
              [50, '居中'],
              [92, '靠下'],
          ];

    return `
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">停靠边（上下左右）</span>
            <div class="st-seg">
                ${[
                    ['left', '左侧'],
                    ['right', '右侧'],
                    ['top', '顶部'],
                    ['bottom', '底部'],
                ]
                    .map(
                        ([val, label]) =>
                            `<button type="button" data-mob-tab-side="${val}"${side === val ? ' class="is-active"' : ''}>${label}</button>`,
                    )
                    .join('')}
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">沿边位置</span>
            <div class="st-phone-offset-box">
                <input type="range" class="st-mob-tab-offset" min="0" max="100" step="1" value="${offset}">
                <span class="st-set-range-val st-mob-tab-offset-val">${offset}%</span>
            </div>
        </div>
        <div class="st-phone-ctrl-row">
            <span class="st-phone-ctrl-label">快捷微调</span>
            <div class="st-phone-presets">
                ${presets
                    .map(
                        ([v, label]) =>
                            `<button type="button" class="st-phone-preset-btn${Math.abs(offset - v) <= 2 ? ' is-active' : ''}" data-mob-tab-preset="${v}">${label}</button>`,
                    )
                    .join('')}
            </div>
        </div>`;
}

function initMobileReaderLayoutCard(card) {
    if (!card) return;
    let simMode = 'expanded'; // expanded | collapsed

    const liveDrawerCount = document.querySelectorAll('#top-settings-holder > .drawer').length;
    const setCount = Math.max(8, liveDrawerCount > 0 ? liveDrawerCount + 1 : 10);

    card.innerHTML = `
        <header class="st-set-card-head">
            <div class="st-phone-card-head-row">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-mobile-screen-button" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">手机端阅读页布局与快捷操作</h3>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-phone-reset-btn">
                    <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> 恢复默认布局
                </button>
            </div>
            <p class="st-set-card-desc">自定义手机/窄屏阅读页的耳标、导航栏与设置栏位置及横纵排布，内建自动防重叠避让并支持可选双击唤醒</p>
        </header>

        <div class="st-set-group-list">
            <label class="st-set-row st-set-check-row">
                <div class="st-set-row-info">
                    <span class="st-set-row-t">双击阅读区展开设置</span>
                    <span class="st-set-row-s">收起状态下快速双击聊天阅读区即可展开工具栏（已自动避开按钮、输入框与文本选区）</span>
                </div>
                <input type="checkbox" class="st-set-mob-dbltap">
            </label>
        </div>

        <div class="st-phone-editor">
            <div class="st-phone-sim-col">
                <div class="st-seg st-phone-sim-tabs">
                    <button type="button" data-sim-mode="expanded">展开态（两栏）</button>
                    <button type="button" data-sim-mode="collapsed">收起态（耳标）</button>
                </div>
                <div class="st-phone-frame" aria-label="手机阅读页布局模拟器">
                    <div class="st-phone-notch" aria-hidden="true"></div>
                    <div class="st-phone-screen">
                        <div class="st-phone-safe-top" aria-hidden="true"></div>
                        <div class="st-phone-chat" aria-hidden="true">
                            <div class="st-phone-bubble is-user">
                                <span class="st-phone-line"></span>
                                <span class="st-phone-line is-short"></span>
                            </div>
                            <div class="st-phone-bubble is-char">
                                <span class="st-phone-line"></span>
                                <span class="st-phone-line"></span>
                                <span class="st-phone-line is-short"></span>
                            </div>
                            <div class="st-phone-bubble is-char">
                                <span class="st-phone-line"></span>
                                <span class="st-phone-line is-short"></span>
                            </div>
                        </div>
                        <div class="st-phone-input" aria-hidden="true">
                            <span class="st-phone-input-field">输入避让区…</span>
                            <span class="st-phone-input-btn"><i class="fa-solid fa-paper-plane"></i></span>
                        </div>
                        <button type="button" class="st-phone-ear" title="点击模拟展开工具栏" aria-label="模拟耳标">
                            <span class="st-phone-ear-bar"></span>
                        </button>
                        <div class="st-phone-nav" title="导航栏（角色卡/详情/消息顶/底部/收起）">
                            <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-left"></i></span>
                            <span class="st-phone-nav-chip"><i class="fa-regular fa-id-card"></i></span>
                            <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-up"></i></span>
                            <span class="st-phone-nav-chip"><i class="fa-solid fa-chevron-down"></i></span>
                            <span class="st-phone-nav-chip is-collapse" title="点击模拟收起"><i class="fa-solid fa-angles-left"></i></span>
                        </div>
                        <div class="st-phone-set" title="酒馆设置与工具栏"></div>
                    </div>
                </div>
                <div class="st-phone-legend">
                    <span class="st-phone-legend-item"><span class="st-phone-legend-swatch is-nav"></span>耳标 / 导航栏</span>
                    <span class="st-phone-legend-item"><span class="st-phone-legend-swatch"></span>设置栏</span>
                </div>
                <div class="st-phone-sim-status"></div>
                <div class="st-phone-sim-tip">可点耳标或屏幕测试收起/展开效果</div>
            </div>

            <div class="st-phone-ctrl-col">
                <div class="st-phone-sec" data-sec="ear">
                    <div class="st-phone-sec-head">
                        <span class="st-phone-sec-title">耳标位置（收起态触发条）</span>
                    </div>
                    <div class="st-phone-sec-body st-phone-ear-body"></div>
                </div>
                <div class="st-phone-sec" data-sec="nav">
                    <div class="st-phone-sec-head">
                        <span class="st-phone-sec-title">导航栏（返回 / 详情 / 跳顶 / 底部）</span>
                    </div>
                    <div class="st-phone-sec-body st-phone-nav-body"></div>
                </div>
                <div class="st-phone-sec" data-sec="set">
                    <div class="st-phone-sec-head">
                        <span class="st-phone-sec-title">设置栏（预设 / API / 世界书 / 扩展等）</span>
                    </div>
                    <div class="st-phone-sec-body st-phone-set-body"></div>
                </div>
            </div>
        </div>`;

    const dblTapInput = card.querySelector('.st-set-mob-dbltap');
    const earBody = card.querySelector('.st-phone-ear-body');
    const navBody = card.querySelector('.st-phone-nav-body');
    const setBody = card.querySelector('.st-phone-set-body');
    const earEl = card.querySelector('.st-phone-ear');
    const navEl = card.querySelector('.st-phone-nav');
    const setEl = card.querySelector('.st-phone-set');
    const statusEl = card.querySelector('.st-phone-sim-status');
    const tipEl = card.querySelector('.st-phone-sim-tip');
    const screenEl = card.querySelector('.st-phone-screen');

    const dotsHtml = Array.from({ length: setCount }, (_, i) =>
        `<span class="st-phone-set-dot${i === setCount - 1 ? ' is-gear' : ''}"></span>`,
    ).join('');
    if (setEl) setEl.innerHTML = dotsHtml;

    const updateSimulatorOnly = () => {
        const p = getPrefs();
        const layout = solveMobileReaderLayout(p, MOBILE_SIM_VIEWPORT, { navCount: 5, setCount });
        const { width: vw, height: vh } = layout.viewport;

        for (const btn of card.querySelectorAll('[data-sim-mode]')) {
            btn.classList.toggle('is-active', btn.dataset.simMode === simMode);
        }

        if (earEl) {
            earEl.hidden = simMode !== 'collapsed';
            earEl.dataset.edgeSide = layout.ear.side;
            earEl.style.left = pct(layout.ear.x, vw);
            earEl.style.top = pct(layout.ear.y, vh);
            earEl.style.width = pct(layout.ear.w, vw);
            earEl.style.height = pct(layout.ear.h, vh);
        }

        if (navEl) {
            navEl.hidden = simMode !== 'expanded';
            navEl.dataset.dir = layout.nav.dir;
            navEl.style.left = pct(layout.nav.x, vw);
            navEl.style.top = pct(layout.nav.y, vh);
            navEl.style.width = pct(layout.nav.w, vw);
            navEl.style.height = pct(layout.nav.h, vh);
        }

        if (setEl) {
            setEl.hidden = simMode !== 'expanded';
            setEl.dataset.dir = layout.set.dir;
            setEl.style.left = pct(layout.set.x, vw);
            setEl.style.top = pct(layout.set.y, vh);
            setEl.style.width = pct(layout.set.w, vw);
            setEl.style.height = pct(layout.set.h, vh);
        }

        if (statusEl) {
            statusEl.classList.toggle('is-adjusted', layout.adjusted);
            statusEl.innerHTML = layout.adjusted
                ? `<i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> ${esc(layout.conflictNote)}`
                : '<i class="fa-solid fa-check" aria-hidden="true"></i> 无重叠冲突 · 已自动避让底部输入区';
        }
        if (tipEl) {
            tipEl.textContent = p.mobReadDoubleTap
                ? '预览支持点耳标切换，收起态可双击模拟屏幕展开'
                : '可点击预览区切换「展开态 / 收起态」核对排布效果';
        }
    };

    const syncControlsDom = () => {
        const p = getPrefs();
        if (dblTapInput) dblTapInput.checked = Boolean(p.mobReadDoubleTap);
        if (earBody) earBody.innerHTML = buildTabOffsetSectionHtml(p);
        if (navBody) {
            navBody.innerHTML = buildPlaceSegHtml(
                'nav',
                normalizeBarPlacement(p.mobReadNavDir, p.mobReadNavV, p.mobReadNavH, 'left'),
            );
        }
        if (setBody) {
            setBody.innerHTML = buildPlaceSegHtml(
                'set',
                normalizeBarPlacement(p.mobReadSetDir, p.mobReadSetV, p.mobReadSetH, 'right'),
            );
        }
        updateSimulatorOnly();
    };

    syncControlsDom();

    dblTapInput?.addEventListener('change', () => {
        setPref('mobReadDoubleTap', dblTapInput.checked);
        updateSimulatorOnly();
    });

    card.addEventListener('click', event => {
        const target = event.target instanceof HTMLElement ? event.target : null;
        if (!target) return;

        const simBtn = target.closest('[data-sim-mode]');
        if (simBtn) {
            simMode = simBtn.dataset.simMode === 'collapsed' ? 'collapsed' : 'expanded';
            updateSimulatorOnly();
            return;
        }

        if (target.closest('.st-phone-ear')) {
            simMode = 'expanded';
            updateSimulatorOnly();
            return;
        }

        if (target.closest('.st-phone-nav-chip.is-collapse')) {
            simMode = 'collapsed';
            updateSimulatorOnly();
            return;
        }

        if (target.closest('.st-phone-reset-btn')) {
            for (const key of MOB_LAYOUT_PREF_KEYS) {
                setPref(key, DEFAULTS[key]);
            }
            syncControlsDom();
            return;
        }

        const sideBtn = target.closest('[data-mob-tab-side]');
        if (sideBtn) {
            setPref('mobReadTabSide', sideBtn.dataset.mobTabSide);
            simMode = 'collapsed';
            syncControlsDom();
            return;
        }

        const presetBtn = target.closest('[data-mob-tab-preset]');
        if (presetBtn) {
            const val = Number(presetBtn.dataset.mobTabPreset);
            setPref('mobReadTabOffset', val);
            simMode = 'collapsed';
            syncControlsDom();
            return;
        }

        const barBtn = target.closest('[data-mob-bar]');
        if (barBtn) {
            const role = barBtn.dataset.mobBar;
            const isNav = role === 'nav';
            const kDir = isNav ? 'mobReadNavDir' : 'mobReadSetDir';
            const kV = isNav ? 'mobReadNavV' : 'mobReadSetV';
            const kH = isNav ? 'mobReadNavH' : 'mobReadSetH';
            const defH = isNav ? 'left' : 'right';

            if (barBtn.dataset.mobDir) {
                const nextDir = barBtn.dataset.mobDir;
                const p = getPrefs();
                const norm = normalizeBarPlacement(nextDir, p[kV], p[kH], defH);
                setPref(kDir, norm.dir);
                setPref(kV, norm.v);
                setPref(kH, norm.hAlign);
            } else if (barBtn.dataset.mobV) {
                setPref(kV, barBtn.dataset.mobV);
            } else if (barBtn.dataset.mobH) {
                setPref(kH, barBtn.dataset.mobH);
            }
            simMode = 'expanded';
            syncControlsDom();
        }
    });

    card.addEventListener('input', event => {
        const range = event.target instanceof HTMLInputElement && event.target.classList.contains('st-mob-tab-offset')
            ? event.target
            : null;
        if (!range) return;
        const val = Number(range.value);
        setPref('mobReadTabOffset', val);
        const valEl = card.querySelector('.st-mob-tab-offset-val');
        if (valEl) valEl.textContent = `${val}%`;
        for (const pBtn of card.querySelectorAll('[data-mob-tab-preset]')) {
            pBtn.classList.toggle('is-active', Math.abs(val - Number(pBtn.dataset.mobTabPreset)) <= 2);
        }
        simMode = 'collapsed';
        updateSimulatorOnly();
    });

    screenEl?.addEventListener('click', event => {
        if (event.target.closest('.st-phone-ear, .st-phone-nav, .st-phone-set')) return;
        if (simMode === 'expanded') {
            simMode = 'collapsed';
            updateSimulatorOnly();
        }
    });

    screenEl?.addEventListener('dblclick', event => {
        if (event.target.closest('.st-phone-ear, .st-phone-nav, .st-phone-set')) return;
        if (getPrefs().mobReadDoubleTap && simMode === 'collapsed') {
            simMode = 'expanded';
            updateSimulatorOnly();
        }
    });
}

export function renderSettingsPage(host, { onSkinChange, onRerender } = {}) {
    if (!host) return;
    const p = getPrefs();
    const isMob = window.innerWidth <= 768;
    const isDual = BUILTIN_READ_SKINS.has(p.skin);
    const scope = p.skinScope === 'shell' ? 'shell' : 'all';
    const wsLayoutMode = p.wsLayoutMode === 'paged' ? 'paged' : 'scroll';
    const mobHubLayout = p.mobHubLayout === 'list' ? 'list' : 'grid';
    const skinDesc = SKIN_DESCRIPTIONS[p.skin] ?? SKIN_DESCRIPTIONS.theme;
    const skinTitle = p.skin === 'dusk' ? '暮色纸' : '文库纸';

    host.innerHTML = `
        <div class="st-set-page">
            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-palette" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">外观与内置主题</h3>
                    </div>
                    <p class="st-set-card-desc">选择书架与工作台皮肤，或启用内置「文库纸 / 暮色纸」直切酒馆原生主题</p>
                </header>
                <div class="st-set-group-list">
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
                            <span class="st-set-row-s">「仅书架」只影响书架/工作台外壳；「全开启」将直接切换酒馆原生主题，不与旧主题叠盖</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-skin-scope="shell"${scope === 'shell' ? ' class="is-active"' : ''}>仅书架</button>
                            <button type="button" data-skin-scope="all"${scope === 'all' ? ' class="is-active"' : ''}>全开启</button>
                        </div>
                    </div>`
                            : ''
                    }
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-table-columns" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">工作台与导航交互</h3>
                    </div>
                    <p class="st-set-card-desc">调整设置工作台的分组浏览方式，以及手机端底栏「酒馆」菜单的弹出样式</p>
                </header>
                <div class="st-set-group-list">
                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">设置页分组浏览模式</span>
                            <span class="st-set-row-s">「全量平铺」一次纵向展开并支持目录滚动联动；「每页一组」按所选分组单独聚焦显示（亦可在工作台右上角一键切换）</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-ws-layout="scroll"${wsLayoutMode === 'scroll' ? ' class="is-active"' : ''}>全量平铺</button>
                            <button type="button" data-ws-layout="paged"${wsLayoutMode === 'paged' ? ' class="is-active"' : ''}>每页一组</button>
                        </div>
                    </div>

                    <div class="st-set-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">手机端底栏「酒馆」弹窗样式</span>
                            <span class="st-set-row-s">「多行网格」一屏平铺全部模块与插件图标；「竖向列表」按完整名称纵向排列</span>
                        </div>
                        <div class="st-seg">
                            <button type="button" data-mob-hub="grid"${mobHubLayout === 'grid' ? ' class="is-active"' : ''}>多行网格</button>
                            <button type="button" data-mob-hub="list"${mobHubLayout === 'list' ? ' class="is-active"' : ''}>竖向列表</button>
                        </div>
                    </div>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-book-open" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">角色卡书架显示</h3>
                    </div>
                    <p class="st-set-card-desc">自定义首页书架的默认视图、双端封面卡宽、点击动作与卡片附属信息</p>
                </header>
                <div class="st-set-subhead">视图与卡片尺寸</div>
                <div class="st-set-group-list">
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
                </div>

                <div class="st-set-subhead">交互与卡片信息</div>
                <div class="st-set-group-list">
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

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示角色标签胶囊</span>
                            <span class="st-set-row-s">在封面墙与卡片底部展示角色绑定的标签</span>
                        </div>
                        <input type="checkbox" class="st-set-badge"${p.showBadge ? ' checked' : ''}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">显示最近阅读时间</span>
                            <span class="st-set-row-s">在卡底信息栏展示最近一次进入对话的时间</span>
                        </div>
                        <input type="checkbox" class="st-set-time"${p.showTime ? ' checked' : ''}>
                    </label>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-book-atlas" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">世界书书库与编辑器</h3>
                    </div>
                    <p class="st-set-card-desc">配置两层世界书工作室的默认展示形态、条目分组与长正文展开行为</p>
                </header>
                <div class="st-set-group-list">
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

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认隐藏已绑定角色卡的世界书</span>
                            <span class="st-set-row-s">方便在书库中快速挑选独立全局世界书</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-hide-bound"${p.wiHideBound ? ' checked' : ''}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">条目目录按注入位置与深度分组</span>
                            <span class="st-set-row-s">按角色定义前/后、@D 深度等注入槽位清晰归类条目</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-group-pos"${p.wiGroupByPos ? ' checked' : ''}>
                    </label>

                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">默认展开长条目正文</span>
                            <span class="st-set-row-s">打开或切换长条目时不折叠截断，直接完整展示正文（仍可随时手动收起）</span>
                        </div>
                        <input type="checkbox" class="st-set-wi-expand-default"${p.wiExpandContentByDefault ? ' checked' : ''}>
                    </label>
                </div>
            </section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-puzzle-piece" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">阅读页与社区扩展兼容</h3>
                    </div>
                    <p class="st-set-card-desc">管理社区扩展悬浮球与阅读页兼容策略，保持界面整洁且不干扰扩展原生功能</p>
                </header>
                <div class="st-set-group-list">
                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">自动收纳管理社区工具悬浮按钮</span>
                            <span class="st-set-row-s">互不重叠停靠，首页隐藏、窄屏阅读页随耳标同步显隐；如已用其他悬浮窗管理插件可关闭</span>
                        </div>
                        <input type="checkbox" class="st-set-manage-floats"${p.manageFloatingWidgets !== false ? ' checked' : ''}>
                    </label>
                </div>
            </section>

            <section class="st-set-card st-set-mob-layout-card"></section>

            <section class="st-set-card">
                <header class="st-set-card-head">
                    <div class="st-set-card-title-row">
                        <i class="fa-solid fa-flask" aria-hidden="true"></i>
                        <h3 class="st-set-card-h">实验性功能</h3>
                    </div>
                    <p class="st-set-card-desc">默认关闭；仅针对极端大批量操作（数百至上千张大卡）开启体验优化</p>
                </header>
                <div class="st-set-group-list">
                    <label class="st-set-row st-set-check-row">
                        <div class="st-set-row-info">
                            <span class="st-set-row-t">
                                极速大批量导入引擎
                                <span class="st-set-badge-now">实验性</span>
                            </span>
                            <span class="st-set-row-s">开启后对本地拖入启用 PNG 跳过图像切片解析（百卡内存直降）、3 路并发导入、整批结束统一刷新及进度条/暂停控制，队列超 50 项时默认以紧凑虚拟列表呈现（可随时切换完整视图）；关闭则保持原版经典逐卡完整交互方式</span>
                        </div>
                        <input type="checkbox" class="st-set-exp-batch-importer"${p.experimentalBatchImporter ? ' checked' : ''}>
                    </label>
                </div>
            </section>

            <section class="st-set-card st-set-upd-card"></section>
        </div>`;

    const mobLayoutCard = host.querySelector('.st-set-mob-layout-card');
    initMobileReaderLayoutCard(mobLayoutCard);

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
            <header class="st-set-card-head">
                <div class="st-set-card-title-row">
                    <i class="fa-solid fa-cloud-arrow-down" aria-hidden="true"></i>
                    <h3 class="st-set-card-h">版本与数据同步</h3>
                </div>
                <p class="st-set-card-desc">界面设定与世界书分组已自动写入酒馆原生设置，支持 VPS / 局域网 / TT 双端同步</p>
            </header>
            <div class="st-set-group-list">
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
                </div>
                <div class="st-set-row">
                    <div class="st-set-row-info">
                        <span class="st-set-row-t">恢复默认设置</span>
                        <span class="st-set-row-s">将外观皮肤、卡宽、世界书视图与工作台浏览模式重置为出厂默认值</span>
                    </div>
                    <button type="button" class="st-btn st-btn-ghost st-set-reset">恢复默认设置</button>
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
        updCard.querySelector('.st-set-reset')?.addEventListener('click', () => {
            resetPrefs();
            commitSkin();
        });
    };

    renderUpdateCard(getUpdateState());

    const rerender = () => {
        renderSettingsPage(host, { onSkinChange, onRerender });
        onRerender?.();
    };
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
        applySkin({
            syncNative: true,
            onThemeReady: () => onSkinChange?.(),
        });
        onSkinChange?.();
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
    for (const btn of host.querySelectorAll('[data-ws-layout]')) {
        btn.addEventListener('click', () => {
            setPref('wsLayoutMode', btn.dataset.wsLayout);
            rerender();
        });
    }
    for (const btn of host.querySelectorAll('[data-mob-hub]')) {
        btn.addEventListener('click', () => {
            setPref('mobHubLayout', btn.dataset.mobHub);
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
    host.querySelector('.st-set-wi-expand-default')?.addEventListener('change', e => setPref('wiExpandContentByDefault', e.target.checked));
    host.querySelector('.st-set-manage-floats')?.addEventListener('change', e => setPref('manageFloatingWidgets', e.target.checked));
    host.querySelector('.st-set-exp-batch-importer')?.addEventListener('change', e => setPref('experimentalBatchImporter', e.target.checked));
}
