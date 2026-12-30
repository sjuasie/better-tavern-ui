/**
 * 首次使用 3 步快速引导弹窗（轻量化设计 · 可随时跳过 · 可在设置中重开）
 */

import { getPrefs, setPref } from '../shelf/prefs.js';
import { esc } from '../shelf/util.js';
import { getAllSkins, getSkinById, resolveSkinOptions } from '../themes/registry.js';
import { applySkin, refreshSkinTokens } from '../themes/engine.js';

const MODAL_ID = 'st-onboarding-modal';

const state = {
    open: false,
    step: 0,
    overlayEl: null,
    onDoneCb: null,
};

function getSkinPreviewPalette(skin, opts) {
    if (typeof skin?.getPreview === 'function') {
        const dyn = skin.getPreview(opts);
        if (dyn && typeof dyn === 'object') return dyn;
    }
    return skin?.preview || { bg: '#232630', card: '#2e3240', accent: '#4e94ff', style: 'flat' };
}

function renderModal() {
    const el = state.overlayEl;
    if (!el) return;
    const p = getPrefs();
    const skins = getAllSkins();
    const activeSkin = getSkinById(p.skin);
    const isDual = Boolean(activeSkin?.capabilities?.reader);
    const step = state.step;

    let bodyHtml = '';
    if (step === 0) {
        bodyHtml = `
            <div class="st-ob-hero">
                <div class="st-ob-badge"><i class="fa-solid fa-sparkles" aria-hidden="true"></i> 欢迎体验</div>
                <h2 class="st-ob-title">欢迎使用 BetterTavern UI</h2>
                <p class="st-ob-lead">全新设计的书架、世界书与阅读界面，先挑一个喜欢的风格吧。</p>
            </div>
            <div class="st-ob-features">
                <div class="st-ob-feat">
                    <span class="st-ob-feat-ico"><i class="fa-solid fa-book-open"></i></span>
                    <div>
                        <strong>流畅管理角色卡</strong>
                        <span>轻松管理大量角色卡，支持多种视图、标签筛选与存档直达</span>
                    </div>
                </div>
                <div class="st-ob-feat">
                    <span class="st-ob-feat-ico"><i class="fa-solid fa-palette"></i></span>
                    <div>
                        <strong>多款内置主题</strong>
                        <span>一键切换界面风格与配色，书架与聊天页轻松统一</span>
                    </div>
                </div>
                <div class="st-ob-feat">
                    <span class="st-ob-feat-ico"><i class="fa-solid fa-sliders"></i></span>
                    <div>
                        <strong>舒适阅读体验</strong>
                        <span>工具栏可随心排布与自动隐藏，支持划词高亮和笔记</span>
                    </div>
                </div>
            </div>`;
    } else if (step === 1) {
        bodyHtml = `
            <div class="st-ob-step-head">
                <h2 class="st-ob-title">挑选界面外观</h2>
                <p class="st-ob-lead">点击即可预览，后续可在「界面设置」中随时调整</p>
            </div>
            <div class="st-ob-skin-grid" role="group" aria-label="挑选界面外观">
                ${skins
                    .map(skin => {
                        const opts = resolveSkinOptions(skin, p.skinOptions?.[skin.id]);
                        const pv = getSkinPreviewPalette(skin, opts);
                        const locked = Boolean(skin.locked);
                        const active = !locked && skin.id === activeSkin?.id;
                        const styleKind = pv.style || 'flat';
                        const lockTitle = locked ? ` title="${esc(skin.lockedReason || '该主题尚未完成，敬请期待')}" aria-disabled="true"` : '';
                        return `
                            <button type="button" class="st-ob-skin-card${active ? ' is-active' : ''}${locked ? ' is-locked' : ''}" data-ob-skin="${esc(skin.id)}"${lockTitle}>
                                <span class="st-skin-preview is-${esc(styleKind)}" style="--pv-bg:${esc(pv.bg || '#232630')};--pv-card:${esc(pv.card || '#ffffff')};--pv-accent:${esc(pv.accent || '#4e94ff')}" aria-hidden="true">
                                    <span class="st-skin-pv-bar"></span>
                                    <span class="st-skin-pv-body">
                                        <span class="st-skin-pv-tile"></span>
                                        <span class="st-skin-pv-tile"></span>
                                    </span>
                                </span>
                                <span class="st-ob-skin-meta">
                                    <span class="st-ob-skin-name">${esc(skin.label)}</span>
                                    ${locked ? '<i class="fa-solid fa-lock st-ob-skin-lock" aria-hidden="true"></i>' : ''}
                                </span>
                            </button>`;
                    })
                    .join('')}
            </div>
            ${
                isDual
                    ? `<label class="st-ob-toggle-row">
                           <div>
                               <strong>同时应用到聊天阅读页</strong>
                               <span>开启后，聊天页也会切换为相同风格</span>
                           </div>
                           <input type="checkbox" class="st-ob-sync-reader"${p.skinScope !== 'shell' ? ' checked' : ''}>
                       </label>`
                    : `<p class="st-ob-note">当前主题「${esc(activeSkin?.label || '')}」仅美化书架与设置页，聊天页保持原有风格。</p>`
            }`;
    } else {
        const fxLevel = p.fxLevel || 'dynamic';
        bodyHtml = `
            <div class="st-ob-step-head">
                <h2 class="st-ob-title">顺手设定操作习惯</h2>
                <p class="st-ob-lead">再确认两项常用习惯，马上就能开始</p>
            </div>
            <div class="st-ob-prefs">
                <div class="st-ob-pref-row">
                    <div>
                        <strong>点击角色卡时</strong>
                        <span>设置点击书架卡片后的默认操作</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-ob-click="open"${p.clickAction === 'open' ? ' class="is-active"' : ''}>直接进对话</button>
                        <button type="button" data-ob-click="detail"${p.clickAction === 'detail' ? ' class="is-active"' : ''}>先看存档详情</button>
                    </div>
                </div>
                <div class="st-ob-pref-row">
                    <div>
                        <strong>书架氛围特效</strong>
                        <span>控制书架背景的雨滴、飘雪等动态效果</span>
                    </div>
                    <div class="st-seg">
                        <button type="button" data-ob-fx="dynamic"${fxLevel === 'dynamic' ? ' class="is-active"' : ''}>动态特效</button>
                        <button type="button" data-ob-fx="static"${fxLevel === 'static' ? ' class="is-active"' : ''}>静态氛围</button>
                        <button type="button" data-ob-fx="off"${fxLevel === 'off' ? ' class="is-active"' : ''}>关闭</button>
                    </div>
                </div>
            </div>`;
    }

    el.innerHTML = `
        <div class="st-ob-dialog st-shell-root" role="dialog" aria-modal="true" aria-label="BetterTavern UI 快速引导">
            <header class="st-ob-head">
                <div class="st-ob-dots" aria-label="引导进度">
                    ${[0, 1, 2]
                        .map(i => `<span class="st-ob-dot${i === step ? ' is-active' : i < step ? ' is-done' : ''}"></span>`)
                        .join('')}
                </div>
                <button type="button" class="st-ob-skip" data-ob-act="skip">跳过引导</button>
            </header>
            <div class="st-ob-body">${bodyHtml}</div>
            <footer class="st-ob-foot">
                ${
                    step > 0
                        ? `<button type="button" class="st-btn st-btn-ghost" data-ob-act="prev">上一步</button>`
                        : '<span></span>'
                }
                <div class="st-ob-foot-right">
                    ${
                        step < 2
                            ? `<button type="button" class="st-btn st-btn-primary" data-ob-act="next">下一步 <i class="fa-solid fa-arrow-right"></i></button>`
                            : `<button type="button" class="st-btn st-btn-primary" data-ob-act="finish"><i class="fa-solid fa-check"></i> 开始使用</button>`
                    }
                </div>
            </footer>
        </div>`;
}

function finishOnboarding() {
    setPref('onboardingDone', true);
    const cb = state.onDoneCb;
    closeOnboardingModal();
    cb?.();
}

function handleClick(e) {
    const target = e.target;
    if (!(target instanceof Element)) return;
    if (target === state.overlayEl) {
        finishOnboarding();
        return;
    }
    const actBtn = target.closest('[data-ob-act]');
    if (actBtn) {
        const act = actBtn.dataset.obAct;
        if (act === 'skip' || act === 'finish') {
            finishOnboarding();
        } else if (act === 'next') {
            state.step = Math.min(2, state.step + 1);
            renderModal();
        } else if (act === 'prev') {
            state.step = Math.max(0, state.step - 1);
            renderModal();
        }
        return;
    }
    const skinBtn = target.closest('[data-ob-skin]');
    if (skinBtn) {
        const targetSkin = getSkinById(skinBtn.dataset.obSkin, { includeLocked: true });
        if (targetSkin?.locked) {
            globalThis.toastr?.info?.(targetSkin.lockedReason || '该主题尚未完成，敬请期待');
            return;
        }
        setPref('skin', skinBtn.dataset.obSkin);
        void applySkin({ syncNative: true });
        renderModal();
        return;
    }
    const clickBtn = target.closest('[data-ob-click]');
    if (clickBtn) {
        setPref('clickAction', clickBtn.dataset.obClick);
        renderModal();
        return;
    }
    const fxBtn = target.closest('[data-ob-fx]');
    if (fxBtn) {
        setPref('fxLevel', fxBtn.dataset.obFx);
        refreshSkinTokens(getPrefs().skin);
        renderModal();
    }
}

function handleChange(e) {
    const target = e.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.classList.contains('st-ob-sync-reader')) {
        setPref('skinScope', target.checked ? 'all' : 'shell');
        void applySkin({ syncNative: true });
    }
}

export function openOnboardingModal({ step = 0, onDone = null } = {}) {
    state.step = Math.max(0, Math.min(2, Number(step) || 0));
    state.onDoneCb = typeof onDone === 'function' ? onDone : null;
    if (!state.overlayEl || !state.overlayEl.isConnected) {
        document.getElementById(MODAL_ID)?.remove();
        const wrap = document.createElement('div');
        wrap.id = MODAL_ID;
        wrap.addEventListener('click', handleClick);
        wrap.addEventListener('change', handleChange);
        document.body.appendChild(wrap);
        state.overlayEl = wrap;
    }
    state.open = true;
    renderModal();
}

export function closeOnboardingModal() {
    state.open = false;
    state.onDoneCb = null;
    if (state.overlayEl) {
        state.overlayEl.remove();
        state.overlayEl = null;
    }
}

export function handleOnboardingBack() {
    if (!state.open) return false;
    finishOnboarding();
    return true;
}
