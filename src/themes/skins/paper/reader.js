/**
 * 纸质 · 晴日窗边线圈笔记本阅读页主题预设（BetterTavern - 晴日笔记）
 *
 * 设计要点：
 *   1. 彻底去气泡化 + 段落基线自贴横线架构：#chat 保持纯净奶白手账纸底与顶部红蓝双眉线，将横线精准下沉到
 *      正文段落与文本行自身（整数倍行高 2em + 比例基线偏移），从架构上彻底根治图片/思维链/段距导致的横线劈字错位；
 *   2. 极轻单行手账眉签：取消双行卡片顶栏、通栏虚线与彩色楼层胶囊，压缩为 24px 单行印刷体眉签（小头像 + 姓名 +
 *      淡色时间戳与右侧无框编号），正文紧接下一条横线自然起笔；
 *   3. 晴日窗边微风场景：桌面端居中摊开暖牛皮硬壳 + 银色双环金属线圈 + 右侧 4 色索引贴签，外围衔接四层精准对齐的
 *      晴日窗边课桌与克制微动白纱窗帘/玻璃风铃；
 *   4. 手机端铺满屏幕 + 快速回复栏自动折叠：<= 1000px 自动卸载硬壳与金属线圈，正文满宽舒展；#qr--bar 采用纯 CSS
 *      自动折叠收纳，常态 0 高度隐匿，仅在聚焦输入框或悬停时向上平滑浮出；
 *   5. 锐利清晰排版 + 全量防漏黑：剔除点阵 SimSun、正文 font-weight: 400、零旋转、零聊天 DOM 侵入、
 *      滚动区零 backdrop-filter，完整兼容 TauriTavern 虚拟滚动与酒馆助手前端卡片。
 */

export const PAPER_NATIVE_THEME_NAME = 'BetterTavern - 文库纸';
export const DUSK_NATIVE_THEME_NAME = 'BetterTavern - 暮色纸';
export const PAPER_NATIVE_THEME_REV = 14;

const SPIRAL_COIL_SVG = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="32" height="28" viewBox="0 0 32 28">` +
        `<defs>` +
        `<linearGradient id="m" x1="0" y1="0" x2="1" y2="0">` +
        `<stop offset="0%" stop-color="#8b929b"/>` +
        `<stop offset="35%" stop-color="#f2f4f7"/>` +
        `<stop offset="70%" stop-color="#aeb5be"/>` +
        `<stop offset="100%" stop-color="#767d87"/>` +
        `</linearGradient>` +
        `</defs>` +
        `<circle cx="24" cy="14" r="4.2" fill="#8b7760" fill-opacity="0.34"/>` +
        `<circle cx="24" cy="14" r="3.4" fill="#6f5d49" fill-opacity="0.58"/>` +
        `<rect x="1" y="7.5" width="24" height="3.6" rx="1.8" fill="url(#m)" stroke="#68707a" stroke-opacity="0.45" stroke-width="0.6"/>` +
        `<rect x="1" y="16.9" width="24" height="3.6" rx="1.8" fill="url(#m)" stroke="#68707a" stroke-opacity="0.45" stroke-width="0.6"/>` +
        `</svg>`,
);

const MINI_CHIME_ICON_SVG = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="14" viewBox="0 0 12 16" fill="none">` +
        `<path d="M6 0.6 V2.8" stroke="#6d99ba" stroke-width="1" stroke-linecap="round"/>` +
        `<path d="M2.6 7.4 C2.6 4.7 4 3.1 6 3.1 C8 3.1 9.4 4.7 9.4 7.4 C9.4 8.5 8.8 9.1 8.4 9.3 H3.6 C3.2 9.1 2.6 8.5 2.6 7.4 Z" fill="#a9d4ee" fill-opacity="0.38" stroke="#5b8eb3" stroke-width="1"/>` +
        `<path d="M6 9.3 V11.4" stroke="#6d99ba" stroke-width="0.9"/>` +
        `<path d="M4.7 11.4 H7.3 L7.8 15.2 L5.1 15.5 Z" fill="#f7efe1" stroke="#b8a58c" stroke-width="0.8"/>` +
        `</svg>`,
);

const MINI_PETAL_ICON_SVG = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 12 12" fill="none">` +
        `<path d="M6 1.2 C8.8 2.4 10.6 5.4 9.5 8.5 C8.5 10.6 5.6 10.8 4.4 9.4 C2.6 7.6 2.1 4.2 4.6 1.7 C5.1 2.7 5.8 2.8 6 1.2 Z" fill="#f0a89b" fill-opacity="0.48" stroke="#d57b6b" stroke-width="0.9"/>` +
        `</svg>`,
);

const FOOTER_ORNAMENT_SVG = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="88" height="12" viewBox="0 0 88 12" fill="none">` +
        `<path d="M2 6 H33" stroke="#b8a790" stroke-opacity="0.52" stroke-width="0.8" stroke-linecap="round"/>` +
        `<path d="M55 6 H86" stroke="#b8a790" stroke-opacity="0.52" stroke-width="0.8" stroke-linecap="round"/>` +
        `<path d="M38 6 C40 3.6 42.5 3.6 44 6 C45.5 8.4 48 8.4 50 6" stroke="#6aa0c4" stroke-opacity="0.65" stroke-width="0.95" stroke-linecap="round"/>` +
        `<circle cx="44" cy="6" r="1.5" fill="#e69a8c" fill-opacity="0.72"/>` +
        `</svg>`,
);

const INPUT_BREEZE_CHARM_SVG = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="76" height="18" viewBox="0 0 76 18" fill="none">` +
        `<path d="M4 11 C13 8.2 21 13.5 30 10.2" stroke="#85adc9" stroke-opacity="0.52" stroke-width="0.9" stroke-linecap="round"/>` +
        `<path d="M46 10.2 C55 13.5 63 8.2 72 11" stroke="#85adc9" stroke-opacity="0.52" stroke-width="0.9" stroke-linecap="round"/>` +
        `<path d="M38 1 V3.2" stroke="#8d7a64" stroke-opacity="0.62" stroke-width="0.9" stroke-linecap="round"/>` +
        `<path d="M34.5 7.4 C34.5 4.8 36 3.3 38 3.3 C40 3.3 41.5 4.8 41.5 7.4 C41.5 8.4 40.9 9 40.5 9.2 H35.5 C35.1 9 34.5 8.4 34.5 7.4 Z" fill="#b7dff7" fill-opacity="0.45" stroke="#5f93b8" stroke-opacity="0.72" stroke-width="0.9"/>` +
        `<path d="M38 9.2 V11.4" stroke="#8d7a64" stroke-opacity="0.58" stroke-width="0.8"/>` +
        `<path d="M36.7 11.4 H39.3 L39.9 16.4 L37.2 16.8 Z" fill="#fffaf0" stroke="#c7b59c" stroke-width="0.8"/>` +
        `<circle cx="24" cy="6.2" r="1.3" fill="#f0a89b" fill-opacity="0.68"/>` +
        `<circle cx="52.5" cy="6.4" r="1.1" fill="#a7d2ec" fill-opacity="0.72"/>` +
        `</svg>`,
);

const MOBILE_CHIME_WATERMARK_SVG = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="52" height="114" viewBox="0 0 56 124" fill="none">` +
        `<g opacity="0.36">` +
        `<path d="M28 0 L28 18" stroke="#9b8268" stroke-width="1.2"/>` +
        `<circle cx="28" cy="18.5" r="2" fill="#9bcce8"/>` +
        `<path d="M12 40 C12 26 19 19 28 19 C37 19 44 26 44 40 C44 46 41 49 39 51 L17 51 C15 49 12 46 12 40 Z" fill="#b7dff7" fill-opacity="0.46" stroke="#6aa5cb" stroke-width="1.2"/>` +
        `<path d="M15 42 C18 37 23 36 27 38 C30 34 36 35 39 39 C41 38 43 39 44 42 Z" fill="#ffffff" fill-opacity="0.88"/>` +
        `<path d="M17 36 C17.5 28 21.5 23 27 22" stroke="#ffffff" stroke-width="2" stroke-linecap="round"/>` +
        `<ellipse cx="28" cy="51" rx="11.5" ry="2.2" fill="#d8effc" fill-opacity="0.42" stroke="#6aa5cb" stroke-width="1"/>` +
        `<path d="M28 21 L28 69" stroke="#9b8268" stroke-width="1"/>` +
        `<circle cx="28" cy="56" r="1.8" fill="#a7d2ec"/>` +
        `<path d="M21 68 L35 68 C35.5 85 37.5 102 40.5 117 L26.5 119.5 C23.5 104 21.5 86 21 68 Z" fill="#fffaf0" stroke="#cfbda2" stroke-width="1"/>` +
        `<circle cx="28" cy="72" r="1.3" fill="#ffffff" stroke="#c8b498" stroke-width="0.8"/>` +
        `<path d="M28 80 L28 100" stroke="#6f94b2" stroke-opacity="0.45" stroke-width="1" stroke-dasharray="2 3" stroke-linecap="round"/>` +
        `<circle cx="30.5" cy="108" r="2.2" fill="#efb2ba" fill-opacity="0.8"/>` +
        `</g>` +
        `</svg>`,
);

const MOBILE_HEADER_PRINT_SVG = encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="112" height="20" viewBox="0 0 112 20" fill="none">` +
        `<g opacity="0.46" font-family="ui-monospace,Consolas,sans-serif" font-size="8.5" fill="#8b7d6b">` +
        `<text x="0" y="9">No.</text>` +
        `<line x1="18" y1="9.5" x2="54" y2="9.5" stroke="#9a8a74" stroke-width="0.8"/>` +
        `<text x="60" y="9">Date</text>` +
        `<line x1="83" y1="9.5" x2="112" y2="9.5" stroke="#9a8a74" stroke-width="0.8"/>` +
        `</g>` +
        `</svg>`,
);

export const PAPER_FONT_STACKS = {
    modern: `'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei UI', 'Noto Sans SC', -apple-system, BlinkMacSystemFont, sans-serif`,
    serif: `'Source Han Serif SC', 'Noto Serif SC', 'Songti SC', 'STSong', 'LXGW WenKai', 'PingFang SC', 'Microsoft YaHei UI', serif`,
    tavern: `var(--mainFontFamily, 'PingFang SC', 'Microsoft YaHei UI', sans-serif)`,
};

export function buildPaperNativeTheme() {
    const customCss = `/* BetterTavern Built-in Theme: 晴日手账笔记本 (Paper Notebook) [btu-rev:${PAPER_NATIVE_THEME_REV}] */
:root {
    --pp-desk-bg: #ebe4d5;
    --pp-cover: #caa67e;
    --pp-cover-edge: #b38e66;
    --pp-page: #faf6ec;
    --pp-line-step: calc(var(--mainFontSize, 15px) * 2);
    --pp-line-pos: calc(var(--mainFontSize, 15px) * 1.72);
    --pp-page-line: rgba(154, 138, 116, 0.20);
    --pp-header-rule-1: rgba(226, 136, 122, 0.52);
    --pp-header-rule-2: rgba(74, 128, 168, 0.28);

    --pp-card-bg: #fffdf8;
    --pp-card-border: rgba(162, 145, 122, 0.30);
    --pp-user-line: rgba(210, 134, 114, 0.32);
    --pp-user-ink: #382d29;

    --pp-ink: #2a2f37;
    --pp-ink-soft: #5c6572;
    --pp-ink-muted: #828b97;
    --pp-accent: #4a80a8;
    --pp-accent-soft: rgba(74, 128, 168, 0.11);
    --pp-accent-border: rgba(74, 128, 168, 0.36);
    --pp-coral: #e68b78;
    --pp-coral-hover: #d87763;
    --pp-coral-soft: rgba(230, 139, 120, 0.15);
    --pp-mint: #58a682;
    --pp-rule: rgba(154, 138, 116, 0.26);
    --pp-rule-soft: rgba(154, 138, 116, 0.16);

    --pp-input-bg: #f4efe4;
    --pp-code-bg: rgba(244, 238, 226, 0.88);
    --pp-code-border: rgba(154, 138, 116, 0.28);
    --pp-draft-bg: rgba(246, 241, 231, 0.84);
    --pp-rd-font: ${PAPER_FONT_STACKS.modern};

    /* 彻底覆写酒馆原生硬编码暗色变量，杜绝任何浅色界面/编辑框/世界书漏黑 */
    --black30a: rgba(124, 108, 86, 0.07);
    --black50a: rgba(124, 108, 86, 0.12);
    --black60a: rgba(124, 108, 86, 0.16);
    --black70a: rgba(124, 108, 86, 0.20);
    --black90a: rgba(124, 108, 86, 0.28);
    --grey10: #ebe4d6;
    --grey30: #dfd6c6;
    --grey30a: rgba(124, 108, 86, 0.10);
    --grey50: #9da4af;
    --grey70: #666f7b;
    --grey7070a: rgba(124, 108, 86, 0.22);
    --greyCAIbg: #f3ede1;
    --white20a: rgba(74, 128, 168, 0.07);
    --white30a: rgba(74, 128, 168, 0.12);
    --white50a: rgba(42, 47, 55, 0.45);
    --white70a: rgba(42, 47, 55, 0.74);
    --white100: #2a2f37;
    --reasoning-body-color: #5c6572;
    --reasoning-em-color: #6b7482;
    --reasoning-saturation: 0.9;
}

/* 阅读页两侧/上下悬浮工具条（实心厚手账纸卡，零透字穿帮） */
body.st-modern :is(#st-read-left, #st-read-right, #st-read-hint, #st-read-jumps, #st-read-more) {
    --rd-surface: rgba(252, 248, 240, 0.96);
    --rd-blur: none;
    --rd-hover: rgba(240, 234, 222, 0.98);
    --rd-fg: #2a2f37;
    --rd-fg-muted: #656e7a;
    --rd-border: rgba(154, 138, 116, 0.34);
    --rd-accent: #4a80a8;
    --rd-accent-bg: rgba(74, 128, 168, 0.13);
    --rd-accent-border: rgba(74, 128, 168, 0.44);
    --rd-shadow: 0 4px 16px rgba(72, 58, 40, 0.12), inset 0 1px 0 rgba(255, 255, 255, 0.92);
}

/* ==================================================================
 * L0 晴日窗边课桌底景（静态五层合成兜底；特效开启时由 #st-paper-fx 接管微动）
 * ================================================================== */

body:not(.st-shelf-open) {
    background-color: var(--pp-desk-bg);
    color-scheme: light;
}

body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='desk']::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: 0;
    pointer-events: none;
    background-color: var(--pp-desk-bg);
    background-image:
        var(--pp-chimes-url, none),
        var(--pp-curtain-url, none),
        var(--pp-props-url, none),
        var(--pp-scene-url, none);
    background-size: cover;
    background-position: center center;
    background-repeat: no-repeat;
}

body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='desk'] #st-fast-blur-layer {
    display: none !important;
}

body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='wallpaper'] {
    background-color: transparent;
}

body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='plain'] {
    background-color: var(--pp-desk-bg);
    background-image: linear-gradient(155deg, #f3ede0 0%, #e7decb 100%);
}

/* ==================================================================
 * L1 学生横线双线圈笔记本外壳（#sheld + #chat）
 * ================================================================== */

#sheld,
#chat,
#form_sheld {
    color-scheme: light;
    color: var(--pp-ink);
    text-shadow: none !important;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;
}

#sheld {
    background: var(--pp-page) !important;
    border: none !important;
    box-shadow: none !important;
}

/* 桌面宽屏：暖牛皮硬壳 + 左侧双环金属线圈 + 右侧 4 枚莫兰迪索引贴签 */
@media screen and (min-width: 1001px) {
    #sheld {
        top: calc(var(--topBarBlockSize, 0px) + 14px);
        height: calc(100dvh - var(--topBarBlockSize, 0px) - 28px);
        max-height: calc(100dvh - var(--topBarBlockSize, 0px) - 28px);
        border-radius: 10px 14px 14px 10px !important;
        overflow: visible !important;
        border: 1px solid rgba(176, 152, 122, 0.45) !important;
        box-shadow:
            0 0 0 6px var(--pp-cover),
            0 0 0 7px var(--pp-cover-edge),
            0 18px 46px rgba(62, 48, 32, 0.22),
            0 4px 14px rgba(62, 48, 32, 0.10) !important;
    }

    /* 左侧银色双环金属线圈（纯 SVG 纵向循环，零拉伸锯齿） */
    #sheld::before {
        content: '';
        position: absolute;
        top: 16px;
        bottom: 16px;
        left: -15px;
        width: 32px;
        z-index: 45;
        pointer-events: none;
        background-image: url("data:image/svg+xml,${SPIRAL_COIL_SVG}");
        background-repeat: repeat-y;
        background-position: left top;
        background-size: 32px 28px;
        filter: drop-shadow(0 1px 1px rgba(48, 38, 28, 0.16));
    }

    /* 右外沿 4 枚莫兰迪彩色索引贴签（樱粉 / 薄荷 / 柠黄 / 晴蓝） */
    #sheld::after {
        content: '';
        position: absolute;
        top: 52px;
        right: -17px;
        width: 11px;
        height: 224px;
        z-index: 25;
        pointer-events: none;
        background:
            linear-gradient(#f2b4bc, #f2b4bc) 0 0 / 11px 46px no-repeat,
            linear-gradient(#b4dfc3, #b4dfc3) 0 58px / 11px 46px no-repeat,
            linear-gradient(#f5df98, #f5df98) 0 116px / 11px 46px no-repeat,
            linear-gradient(#a7d2ec, #a7d2ec) 0 174px / 11px 46px no-repeat;
        border-radius: 0 4px 4px 0;
        filter: drop-shadow(2px 2px 3px rgba(66, 52, 36, 0.14));
    }

    #chat {
        border-radius: 10px 14px 0 0 !important;
        padding: 24px 28px 20px 42px;
    }

    #form_sheld {
        border-radius: 0 0 14px 10px;
        padding: 4px 26px 10px 42px;
    }
}

/* 纯净手账内页纸底（仅保留页顶红蓝双眉线；正文横线精准下沉到段落自身，永不错位劈字） */
#chat {
    background-color: var(--pp-page) !important;
    background-image: linear-gradient(
        180deg,
        transparent 0 10px,
        var(--pp-header-rule-1) 10px 11px,
        transparent 11px 14px,
        var(--pp-header-rule-2) 14px 15px,
        transparent 15px
    ) !important;
    background-size: 100% 24px !important;
    background-repeat: no-repeat !important;
    background-position: 0 0 !important;
    background-attachment: local !important;
    border: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    color: var(--pp-ink) !important;
}

/* 清爽细纸卷滚动条 */
#sheld::-webkit-scrollbar,
#chat::-webkit-scrollbar,
#form_sheld::-webkit-scrollbar,
#chat *::-webkit-scrollbar {
    width: 9px;
    height: 9px;
    background: transparent !important;
}

#sheld::-webkit-scrollbar-button,
#chat::-webkit-scrollbar-button,
#form_sheld::-webkit-scrollbar-button,
#chat *::-webkit-scrollbar-button {
    display: none !important;
    width: 0 !important;
    height: 0 !important;
}

#sheld::-webkit-scrollbar-track,
#chat::-webkit-scrollbar-track,
#form_sheld::-webkit-scrollbar-track,
#chat *::-webkit-scrollbar-track {
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#sheld::-webkit-scrollbar-thumb,
#chat::-webkit-scrollbar-thumb,
#form_sheld::-webkit-scrollbar-thumb,
#chat *::-webkit-scrollbar-thumb {
    background-color: rgba(138, 126, 110, 0.34) !important;
    border-radius: 999px !important;
    border: 2px solid transparent !important;
    background-clip: padding-box !important;
    min-height: 32px;
}

#sheld::-webkit-scrollbar-thumb:hover,
#chat::-webkit-scrollbar-thumb:hover,
#form_sheld::-webkit-scrollbar-thumb:hover,
#chat *::-webkit-scrollbar-thumb:hover {
    background-color: rgba(74, 128, 168, 0.56) !important;
}

@supports (-moz-appearance: none) {
    #sheld,
    #chat,
    #form_sheld {
        scrollbar-color: rgba(138, 126, 110, 0.42) transparent;
        scrollbar-width: thin;
    }
}

/* ==================================================================
 * L2 方案 A · 完全去气泡化的横线笔记流 + 极轻单行手账眉签
 * ================================================================== */

#chat .mes {
    position: relative;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    padding: 12px 0 8px !important;
    margin: 0 !important;
    background: transparent !important;
    background-image: none !important;
    border: none !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    color: var(--pp-ink);
}

#chat .mes::before {
    display: none !important;
    content: none !important;
}

#chat .mes.selected {
    background: rgba(230, 139, 120, 0.12) !important;
    border-radius: 8px;
    box-shadow: inset 0 0 0 1.5px rgba(230, 139, 120, 0.44) !important;
}

#chat .mes[is_system='true']:not(.smallSysMes) .mes_text {
    opacity: 0.78;
}

/* 批量删除复选框：与左上小头像平滑错开 */
#chat .mes input[type='checkbox'].del_checkbox {
    flex: 0 0 auto;
    position: relative;
    z-index: 6;
    margin: 4px 8px 0 0 !important;
    appearance: auto !important;
    -webkit-appearance: checkbox !important;
    accent-color: var(--pp-accent);
    background: transparent !important;
    border: none !important;
    filter: none !important;
}

#chat .mes input[type='checkbox'].del_checkbox::before,
#chat .mes input[type='checkbox'].del_checkbox::after {
    display: none !important;
    content: none !important;
}

#chat .mes:not([is_user='true']):has(.del_checkbox[style*='block']) .mesAvatarWrapper {
    left: 26px;
}

/* 极轻单行手账眉签中的小头像与无框印刷体编号（零胶囊、零边框、零挤占） */
#chat .mes:not(.smallSysMes) .mesAvatarWrapper {
    position: absolute !important;
    top: 12px;
    left: 0;
    right: 0;
    z-index: 4;
    display: flex !important;
    flex-direction: row !important;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    height: 24px;
    margin: 0 !important;
    padding: 0 !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
    transform: none !important;
    pointer-events: none;
}

#chat .mes:not(.smallSysMes) .mesAvatarWrapper .avatar {
    order: 0;
    margin: 0 auto 0 0 !important;
    width: 24px;
    height: 24px;
    flex: none;
    border-radius: 50% !important;
    overflow: hidden;
    border: 1.5px solid rgba(255, 253, 248, 0.94);
    box-shadow: 0 0 0 1px rgba(154, 138, 116, 0.28);
    transform: none !important;
    pointer-events: auto;
}

#chat .mes:not(.smallSysMes) .mesAvatarWrapper .avatar img {
    width: 100%;
    height: 100%;
    border-radius: 50% !important;
    border: none !important;
    box-shadow: none !important;
    object-fit: cover;
    object-position: center top;
}

#chat .mes .mesAvatarWrapper .mesIDDisplay {
    order: 1;
    display: inline-flex;
    align-items: center;
    gap: 3px;
    height: auto;
    padding: 0;
    border-radius: 0;
    background: transparent !important;
    border: none !important;
    color: var(--pp-ink-muted);
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 11px;
    font-weight: 500;
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.02em;
    opacity: 0.72;
    pointer-events: auto;
}

/* 角色编号旁轻挂一枚迷你玻璃风铃简笔小图标，用户编号旁轻缀一枚樱瓣 */
#chat .mes:not(.smallSysMes):not([is_user='true']) .mesAvatarWrapper .mesIDDisplay::before {
    content: '';
    display: inline-block;
    width: 10px;
    height: 14px;
    flex: none;
    background: url("data:image/svg+xml,${MINI_CHIME_ICON_SVG}") center / contain no-repeat;
    opacity: 0.85;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .mesIDDisplay {
    color: #a86454;
    opacity: 0.76;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .mesIDDisplay::before {
    content: '';
    display: inline-block;
    width: 10px;
    height: 10px;
    flex: none;
    background: url("data:image/svg+xml,${MINI_PETAL_ICON_SVG}") center / contain no-repeat;
    opacity: 0.88;
}

#chat .mes .mesAvatarWrapper .tokenCounterDisplay,
#chat .mes .mesAvatarWrapper .mes_timer {
    order: 2;
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 11px;
    font-weight: 400;
    color: var(--pp-ink-muted);
    font-variant-numeric: tabular-nums;
    opacity: 0.62;
    pointer-events: auto;
}

#chat .mes .timestamp-icon {
    opacity: 0.56;
    font-size: 10.5px;
    color: var(--pp-ink-muted);
}

/* 角色消息：彻底去气泡框，透明直接铺于笔记本连续横线上，底栏中央缀极轻晴风分隔小纹饰 */
#chat .mes:not(.smallSysMes) .mes_block {
    position: relative;
    flex: 1 1 auto;
    display: flex;
    flex-direction: column;
    align-items: stretch;
    width: 100%;
    min-width: 0;
    margin: 0 !important;
    padding: 0 0 26px 0 !important;
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    overflow: visible !important;
}

#chat .mes:not(.smallSysMes):not([is_user='true']) .mes_block::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 6px;
    width: 88px;
    height: 12px;
    transform: translateX(-50%);
    pointer-events: none;
    background: url("data:image/svg+xml,${FOOTER_ORNAMENT_SVG}") center / contain no-repeat;
    opacity: 0.44;
}

/* 用户消息：与角色同纸同韵，零渐变底块、零硬竖墙，以右对齐排版 + 暖褐钢笔色与暖樱横线自然区分 */
#chat .mes[is_user='true']:not(.smallSysMes) {
    justify-content: flex-end;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper {
    top: 12px;
    left: auto;
    right: 0;
    flex-direction: row-reverse !important;
    justify-content: flex-start;
    gap: 7px;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .avatar {
    margin: 0 !important;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .tokenCounterDisplay,
#chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper .mes_timer {
    display: none;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mes_block {
    flex: 0 1 auto;
    width: fit-content;
    min-width: 0;
    max-width: min(82%, 680px);
    margin-left: auto !important;
    padding: 0 0 26px 0 !important;
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mes_block:has(.edit_textarea) {
    width: 100%;
    max-width: 100%;
}

/* 极轻单行手账眉签：无底色、无通栏虚线，姓名与淡色时间戳同排收束 */
#chat .mes:not(.smallSysMes) .ch_name {
    position: static !important;
    display: flex;
    align-items: center;
    min-height: 24px;
    margin: 0 !important;
    padding: 0 96px 4px 32px !important;
    border: none !important;
    background: transparent !important;
    box-sizing: border-box;
}

#chat .mes[is_user='true']:not(.smallSysMes) .ch_name {
    justify-content: flex-end;
    padding: 0 62px 4px 0 !important;
}

body.hideChatAvatars #chat .mes:not(.smallSysMes):not([is_user='true']) .ch_name {
    padding-left: 0 !important;
}

body.hideChatAvatars #chat .mes[is_user='true']:not(.smallSysMes) .ch_name {
    padding-right: 32px !important;
}

#chat .mes:not(.smallSysMes) .ch_name > .flex-container:first-child {
    min-width: 0;
}

#chat .mes:not(.smallSysMes) .ch_name > .flex-container:first-child > .flex-container {
    display: flex;
    flex-wrap: wrap;
    flex-direction: row;
    align-items: baseline;
    column-gap: 8px;
    row-gap: 2px;
    min-width: 0;
}

#chat .mes[is_user='true']:not(.smallSysMes) .ch_name > .flex-container:first-child > .flex-container {
    flex-direction: row-reverse;
    justify-content: flex-start;
    text-align: right;
}

#chat .mes .ch_name .name_text {
    display: inline-block !important;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--pp-rd-font);
    font-size: 13.5px;
    font-weight: 600;
    line-height: 1.3;
    color: #365f80;
    letter-spacing: 0.015em;
}

#chat .mes[is_user='true'] .ch_name .name_text {
    color: #8f5143;
}

#chat .mes .ch_name .mes_ghost {
    font-size: 11.5px;
    color: var(--pp-ink-muted);
}

#chat .mes .ch_name .timestamp {
    position: static !important;
    transform: none !important;
    flex-basis: auto;
    margin: 0;
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 11px;
    font-weight: 400;
    line-height: 1.25;
    color: var(--pp-ink-muted);
    opacity: 0.72;
    font-variant-numeric: tabular-nums;
}

#chat .mes[is_user='true']:not(.smallSysMes) .ch_name .timestamp {
    text-align: right;
}

/* 正文区：零内框边距，直接写在横线纸上，与笔记本左右版心完全齐平 */
#chat .mes:not(.smallSysMes) .mes_text {
    width: 100%;
    box-sizing: border-box;
    padding: 6px 0 4px !important;
    background: transparent !important;
    border: none !important;
}

#chat .mes .mes_text:empty {
    display: none;
}

/* 小型系统提示：居中轻淡印刷小条 */
#chat .mes.smallSysMes .mesAvatarWrapper {
    display: none !important;
}

#chat .mes.smallSysMes .mes_block {
    align-items: center;
    padding: 5px 14px !important;
    width: fit-content;
    max-width: 92%;
    margin: 0 auto !important;
    border-radius: 999px !important;
    background: rgba(255, 253, 248, 0.72) !important;
    border: 1px solid rgba(154, 138, 116, 0.24) !important;
    box-shadow: none !important;
}

#chat .mes.smallSysMes .ch_name {
    display: none;
}

#chat .mes.smallSysMes .mes_text {
    padding: 0 !important;
    font-size: calc(var(--mainFontSize, 15px) * 0.88);
    text-align: center;
    color: var(--pp-ink-soft) !important;
}

/* ==================================================================
 * 下置对称页脚操作栏与 Swipe（低存在感轻隐，悬停即显，零碰撞）
 * ================================================================== */

#chat .mes .ch_name .mes_buttons {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 5;
    align-items: center;
    gap: 2px;
    padding: 2px;
    border-radius: 8px;
    opacity: 0.34;
    transition: opacity 150ms ease, background-color 150ms ease, box-shadow 150ms ease;
}

#chat .mes[is_user='true'] .ch_name .mes_buttons {
    left: auto;
    right: 0;
}

#chat .mes:hover .ch_name .mes_buttons,
#chat .mes:focus-within .ch_name .mes_buttons,
#chat .mes .ch_name .mes_buttons:has(.extraMesButtons[style*='flex']) {
    opacity: 1;
}

#chat .mes .ch_name .mes_buttons:has(.extraMesButtons[style*='flex']) {
    background: rgba(255, 253, 248, 0.98);
    box-shadow: 0 0 0 1px var(--pp-card-border), 0 4px 12px rgba(72, 58, 40, 0.12);
    flex-wrap: wrap;
    max-width: calc(100% - 20px);
    z-index: 8;
}

#chat .mes .extraMesButtons {
    align-items: center;
    gap: 2px;
    flex-wrap: wrap;
}

#chat .mes .mes_button,
#chat .mes .extraMesButtons > div {
    width: 24px;
    height: 24px;
    line-height: 24px;
    text-align: center;
    padding: 0 !important;
    border-radius: 6px;
    font-size: 12px;
    color: var(--pp-ink-soft) !important;
    opacity: 0.88 !important;
    filter: none !important;
    text-shadow: none !important;
    transition: background-color 130ms ease, color 130ms ease;
}

#chat .mes .mes_button:hover,
#chat .mes .extraMesButtons > div:hover {
    background: var(--pp-accent-soft);
    color: var(--pp-accent) !important;
    opacity: 1 !important;
}

/* 编辑态按钮与编辑框（彻底杜绝 50% 黑底吃字） */
#chat .mes .ch_name .mes_edit_buttons {
    position: absolute;
    bottom: 0;
    left: 0;
    z-index: 7;
    align-items: center;
    gap: 4px;
    float: none;
    filter: none !important;
}

#chat .mes[is_user='true'] .ch_name .mes_edit_buttons {
    left: auto;
    right: 0;
}

#chat .mes .mes_edit_buttons .menu_button,
#chat .mes .mes_reasoning_actions .edit_button {
    width: 24px;
    height: 24px;
    min-width: 24px;
    padding: 0 !important;
    border-radius: 6px !important;
    background: var(--pp-card-bg) !important;
    border: 1px solid var(--pp-card-border) !important;
    color: var(--pp-ink) !important;
    opacity: 0.94 !important;
    font-size: 11.5px !important;
    filter: none !important;
    text-shadow: none !important;
}

#chat .mes .mes_edit_buttons .mes_edit_done.menu_button,
#chat .mes .mes_reasoning_actions .mes_reasoning_edit_done.edit_button {
    background: var(--pp-accent) !important;
    border-color: var(--pp-accent) !important;
    color: #ffffff !important;
}

#chat .mes .mes_edit_buttons .mes_edit_cancel.menu_button,
#chat .mes .mes_reasoning_actions .mes_reasoning_edit_cancel.edit_button {
    background: var(--pp-coral-soft) !important;
    border-color: rgba(230, 139, 120, 0.44) !important;
    color: #b44a3a !important;
}

#chat .mes .edit_textarea,
#chat .mes .reasoning_edit_textarea {
    width: 100%;
    padding: 10px 12px !important;
    border-radius: 8px !important;
    background: var(--pp-card-bg) !important;
    background-color: var(--pp-card-bg) !important;
    border: 1.5px solid var(--pp-accent-border) !important;
    color: var(--pp-ink) !important;
    font-family: var(--pp-rd-font) !important;
    font-size: var(--mainFontSize, 15px) !important;
    line-height: 1.75 !important;
    text-shadow: none !important;
    box-shadow: inset 0 1px 2px rgba(72, 58, 40, 0.06) !important;
}

#chat .mes .edit_textarea:focus,
#chat .mes .reasoning_edit_textarea:focus {
    border-color: var(--pp-accent) !important;
    box-shadow: 0 0 0 3px rgba(74, 128, 168, 0.16) !important;
}

/* Swipe 切回复控件停靠右下角，与左下操作栏完全对称零碰撞 */
#chat .mes .swipeRightBlock {
    position: absolute;
    right: 0;
    bottom: 6px;
    z-index: 5;
    display: flex;
    flex-direction: row-reverse !important;
    align-items: center;
    gap: 2px;
    height: 24px;
}

#chat .mes .swipe_left {
    position: absolute;
    left: auto !important;
    right: 72px !important;
    bottom: 6px !important;
    z-index: 5;
    width: 24px;
    height: 24px;
    border-radius: 6px;
    font-size: 12.5px;
    color: var(--pp-ink-soft);
    text-shadow: none;
    transition: opacity 150ms ease, background-color 130ms ease, color 130ms ease;
}

#chat .mes .swipe_right {
    position: static;
    width: 24px;
    height: 24px;
    border-radius: 6px;
    font-size: 12.5px;
    color: var(--pp-ink-soft);
    text-shadow: none;
    transition: opacity 150ms ease, background-color 130ms ease, color 130ms ease;
}

#chat .mes .swipe_left:hover,
#chat .mes .swipe_right:hover {
    background: var(--pp-accent-soft);
    color: var(--pp-accent);
    opacity: 1 !important;
}

#chat .mes .swipes-counter {
    min-width: 42px;
    height: 24px;
    margin: 0 !important;
    padding: 0 4px;
    align-items: center;
    font-family: ui-monospace, 'Cascadia Mono', Consolas, monospace;
    font-size: 11px;
    color: var(--pp-ink-muted);
    text-shadow: none;
}

/* ==================================================================
 * 锐利清晰的日轻阅读排版（整数倍行高 2em + 段落基线自贴横线，数学零错位）
 * ================================================================== */

#chat .mes .mes_text {
    font-family: var(--pp-rd-font);
    font-size: var(--mainFontSize, 15px);
    font-weight: 400;
    line-height: var(--pp-line-step);
    letter-spacing: 0.015em;
    color: var(--pp-ink) !important;
    text-align: left;
    text-shadow: none !important;
    -webkit-font-smoothing: auto;
    -moz-osx-font-smoothing: auto;
}

#chat .mes .mes_text p {
    margin: 0 0 0.85em;
    text-indent: 0;
    line-height: var(--pp-line-step);
}

#chat .mes .mes_text p:last-child {
    margin-bottom: 0;
}

/* 横线精准绑定在文本段落 / 列表项 / 裸文本容器自身，无论字号与前方元素高度如何变化均稳贴字脚 */
#chat .mes:not(.smallSysMes) .mes_text p:not(:has(img, video, iframe, canvas, svg)),
#chat .mes:not(.smallSysMes) .mes_text li:not(:has(ul, ol, pre, table, img, video, iframe)),
#chat .mes:not(.smallSysMes) .mes_text:not(:has(p, div, pre, table, ul, ol, blockquote, h1, h2, h3, h4, hr, img, video, iframe, details)) {
    background-image: linear-gradient(
        180deg,
        transparent 0 calc(var(--pp-line-pos) - 1px),
        var(--pp-page-line) calc(var(--pp-line-pos) - 1px) var(--pp-line-pos),
        transparent var(--pp-line-pos) var(--pp-line-step)
    );
    background-size: 100% var(--pp-line-step);
    background-repeat: repeat-y;
    background-origin: content-box;
    background-position: 0 0;
}

/* 用户正文：短句自然贴右齐平，长段自动保持左对齐易读，配以温润暖樱细横线与暖褐墨色 */
#chat .mes[is_user='true']:not(.smallSysMes) .mes_text {
    color: var(--pp-user-ink) !important;
}

#chat .mes[is_user='true']:not(.smallSysMes) .mes_text p:not(:has(img, video, iframe, canvas, svg)) {
    width: fit-content;
    max-width: 100%;
    margin-left: auto;
    background-image: linear-gradient(
        180deg,
        transparent 0 calc(var(--pp-line-pos) - 1px),
        var(--pp-user-line) calc(var(--pp-line-pos) - 1px) var(--pp-line-pos),
        transparent var(--pp-line-pos) var(--pp-line-step)
    );
}

#chat .mes[is_user='true']:not(.smallSysMes) .mes_text:not(:has(p, div, pre, table, ul, ol, blockquote, h1, h2, h3, h4, hr, img, video, iframe, details)) {
    width: fit-content;
    margin-left: auto;
    background-image: linear-gradient(
        180deg,
        transparent 0 calc(var(--pp-line-pos) - 1px),
        var(--pp-user-line) calc(var(--pp-line-pos) - 1px) var(--pp-line-pos),
        transparent var(--pp-line-pos) var(--pp-line-step)
    );
}

#chat .mes .mes_text sup,
#chat .mes .mes_text sub {
    line-height: 0;
}

#chat .mes .mes_text strong,
#chat .mes .mes_text b {
    color: #1c2128;
    font-weight: 600;
}

#chat .mes .mes_text q {
    color: #366990 !important;
}

#chat .mes .mes_text em,
#chat .mes .mes_text i {
    color: #616b78;
}

#chat .mes .mes_text h1,
#chat .mes .mes_text h2,
#chat .mes .mes_text h3,
#chat .mes .mes_text h4 {
    color: var(--pp-ink);
    font-weight: 600;
    line-height: 1.4;
    margin: 1.05em 0 0.48em;
}

#chat .mes .mes_text h1:first-child,
#chat .mes .mes_text h2:first-child,
#chat .mes .mes_text h3:first-child {
    margin-top: 0;
}

#chat .mes .mes_text h1::before,
#chat .mes .mes_text h2::before {
    content: '';
    display: inline-block;
    width: 3px;
    height: 0.9em;
    margin-right: 0.48em;
    vertical-align: -0.08em;
    border-radius: 2px;
    background: var(--pp-coral);
}

#chat .mes .mes_text ul,
#chat .mes .mes_text ol {
    margin: 0.45em 0 0.78em;
    padding-left: 1.5em;
}

#chat .mes .mes_text li {
    margin-bottom: 0.28em;
}

#chat .mes .mes_text blockquote {
    margin: 10px 0;
    padding: 9px 14px;
    border: 1px solid rgba(74, 128, 168, 0.20);
    border-left: 3px solid var(--pp-accent);
    border-radius: 0 8px 8px 0;
    background: rgba(248, 250, 252, 0.72);
    color: var(--pp-ink-soft);
}

#chat .mes .mes_text blockquote blockquote {
    background: rgba(254, 246, 243, 0.74);
    border-left-color: var(--pp-coral);
}

#chat .mes .mes_text hr {
    height: 1px;
    border: none;
    margin: 18px 8%;
    opacity: 0.75;
    background: linear-gradient(90deg, transparent, rgba(154, 138, 116, 0.45) 20%, rgba(154, 138, 116, 0.45) 80%, transparent);
}

#chat .mes .mes_text mark:not(.note-btu-hl) {
    background: rgba(246, 224, 146, 0.62);
    color: inherit;
    padding: 0.04em 0.2em;
    border-radius: 3px;
}

#chat .mes .mes_text u,
#chat .mes .mes_text ins {
    text-decoration-color: rgba(230, 139, 120, 0.72);
    text-underline-offset: 4px;
}

#chat .mes .mes_text a {
    color: var(--pp-accent);
    text-decoration-color: rgba(74, 128, 168, 0.42);
    text-underline-offset: 3px;
}

#chat .mes .mes_text code {
    padding: 0.05em 0.34em;
    border-radius: 5px;
    background: var(--pp-code-bg);
    border: 1px solid var(--pp-code-border);
    color: #355068;
    font-size: 0.88em;
    line-height: 1;
}

#chat .mes .mes_text pre {
    margin: 10px 0;
    padding: 12px 14px;
    border-radius: 8px;
    background: var(--pp-code-bg) !important;
    border: 1px solid var(--pp-code-border) !important;
    overflow-x: auto;
    max-width: 100%;
}

#chat .mes .mes_text pre code {
    background: transparent;
    border: none;
    padding: 0;
    color: var(--pp-ink);
    line-height: 1.65;
    white-space: pre;
}

#chat .mes .mes_text pre code .hljs-comment,
#chat .mes .mes_text pre code .hljs-quote { color: #8c877c; font-style: italic; }
#chat .mes .mes_text pre code .hljs-keyword,
#chat .mes .mes_text pre code .hljs-selector-tag,
#chat .mes .mes_text pre code .hljs-literal,
#chat .mes .mes_text pre code .hljs-name { color: #366990; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-string,
#chat .mes .mes_text pre code .hljs-regexp,
#chat .mes .mes_text pre code .hljs-addition { color: #3e7a56; }
#chat .mes .mes_text pre code .hljs-number,
#chat .mes .mes_text pre code .hljs-symbol,
#chat .mes .mes_text pre code .hljs-bullet,
#chat .mes .mes_text pre code .hljs-meta { color: #b86246; }
#chat .mes .mes_text pre code .hljs-title,
#chat .mes .mes_text pre code .hljs-section,
#chat .mes .mes_text pre code .hljs-built_in { color: #2b587a; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-type,
#chat .mes .mes_text pre code .hljs-class .hljs-title { color: #7a548e; }
#chat .mes .mes_text pre code .hljs-variable { color: #2a2f37; }
#chat .mes .mes_text pre code .hljs-deletion { color: #b84b49; }

#chat .mes .mes_text table {
    border-collapse: collapse;
    margin: 10px 0;
    max-width: 100%;
    overflow-x: auto;
    background: rgba(255, 253, 248, 0.72);
}

#chat .mes .mes_text th,
#chat .mes .mes_text td {
    border: 1px solid var(--pp-rule);
    padding: 6px 10px;
}

#chat .mes .mes_text th {
    background: var(--pp-accent-soft);
    color: var(--pp-ink);
    font-weight: 600;
}

#chat .mes .mes_text ::selection,
#chat .mes .mes_text::selection {
    background: rgba(74, 128, 168, 0.22);
}

/* 思维链折叠草稿纸条（正确命中真实类名 .mes_reasoning） */
#chat .mes .mes_reasoning_details {
    margin: 6px 0 4px !important;
    border-radius: 8px;
    background: var(--pp-draft-bg);
    border: 1px dashed rgba(146, 132, 112, 0.38);
    overflow: hidden;
}

#chat .mes .mes_reasoning_details .mes_reasoning_summary {
    margin: 0 !important;
    padding: 6px 10px;
    align-items: center;
}

#chat .mes .mes_reasoning_header {
    background: transparent !important;
    border: none !important;
    margin: 0 !important;
    padding: 2px 20px 2px 4px !important;
    color: var(--pp-ink-soft) !important;
    font-size: calc(var(--mainFontSize, 15px) * 0.88);
    text-shadow: none !important;
}

#chat .mes .mes_reasoning {
    margin: 0 !important;
    padding: 8px 12px 10px !important;
    border-left: none !important;
    border-top: 1px dashed rgba(146, 132, 112, 0.26);
    background: transparent !important;
    color: var(--pp-ink-soft) !important;
    font-family: var(--pp-rd-font);
    font-size: calc(var(--mainFontSize, 15px) * 0.92);
    font-weight: 400;
    line-height: 1.72;
    text-shadow: none !important;
}

/* 媒体附件与 TauriTavern 工具调用/生成信息条（轻隐融入纸面） */
#chat .mes .mes_media_wrapper,
#chat .mes .mes_file_wrapper {
    padding: 4px 0 6px;
}

#chat .mes .mes_media_wrapper img,
#chat .mes .mes_media_wrapper video {
    border-radius: 8px;
    border: 1px solid var(--pp-card-border);
}

#chat .mes .mes_generation_info {
    margin: 2px 0 2px;
    padding: 0;
    background: transparent;
    border: none;
    color: var(--pp-ink-muted);
    font-size: 11px;
    opacity: 0.72;
}

#chat .mes .mes_tool_calls {
    margin: 6px 0 4px;
    border-radius: 8px;
    background: var(--pp-draft-bg);
    border: 1px solid var(--pp-rule);
    color: var(--pp-ink-soft);
}

/* ==================================================================
 * L3 轻巧融纸型输入槽 + 纯 CSS 自动折叠快速回复栏（参考玻璃主题）
 * ================================================================== */

#form_sheld {
    position: relative;
    z-index: 40 !important;
    overflow: visible !important;
    background: linear-gradient(180deg, rgba(250, 246, 236, 0.72) 0%, var(--pp-page) 14px) !important;
    border-top: 1px solid rgba(154, 138, 116, 0.14);
    box-sizing: border-box;
    padding: 5px 10px 7px;
}

#send_form {
    position: relative;
    z-index: 2;
    overflow: visible !important;
    background: rgba(255, 253, 248, 0.56) !important;
    border: 1px solid rgba(154, 138, 116, 0.24) !important;
    border-radius: 10px !important;
    box-shadow: none !important;
    color: var(--pp-ink) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    transition: background-color 140ms ease, border-color 140ms ease, box-shadow 140ms ease;
}

#send_form:focus-within {
    background: rgba(255, 253, 248, 0.88) !important;
    border-color: var(--pp-accent-border) !important;
    box-shadow: 0 0 0 2.5px rgba(74, 128, 168, 0.11) !important;
}

#send_form::before {
    content: none !important;
    display: none !important;
}

/* 输入栏底排中央留白处轻印一枚迷你风铃与微风线稿，零干扰不挡输入与点击 */
#send_form::after {
    content: '';
    position: absolute;
    left: 50%;
    bottom: 6px;
    width: 76px;
    height: 18px;
    z-index: 0;
    pointer-events: none;
    transform: translateX(-50%);
    background: url("data:image/svg+xml,${INPUT_BREEZE_CHARM_SVG}") center / contain no-repeat;
    opacity: 0.44;
}

#nonQRFormItems {
    position: relative;
    z-index: 1;
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-rows: auto auto;
    align-items: center;
    row-gap: 2px;
    column-gap: 6px;
    padding: 5px 8px 5px !important;
    box-sizing: border-box;
}

#send_textarea {
    grid-column: 1 / -1;
    grid-row: 1;
    width: 100% !important;
    min-height: 28px !important;
    height: auto;
    padding: 2px 4px !important;
    margin: 0 !important;
    background: transparent !important;
    border: none !important;
    border-radius: 0 !important;
    box-shadow: none !important;
    color: var(--pp-ink) !important;
    font-family: var(--pp-rd-font) !important;
    font-size: var(--mainFontSize, 15px) !important;
    line-height: 1.5 !important;
    text-shadow: none !important;
    resize: none !important;
}

#send_textarea::placeholder {
    color: var(--pp-ink-muted) !important;
    text-align: left !important;
    opacity: 0.72;
}

#leftSendForm {
    grid-column: 1;
    grid-row: 2;
    display: flex;
    align-items: center;
    gap: 3px;
    padding: 0 !important;
}

#rightSendForm {
    grid-column: 2;
    grid-row: 2;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 4px;
    padding: 0 !important;
}

#leftSendForm > div,
#rightSendForm > div:not(.mes_stop):not(#send_but) {
    width: 26px !important;
    height: 26px !important;
    border-radius: 7px !important;
    color: var(--pp-ink-soft) !important;
    font-size: 14px !important;
    opacity: 0.84 !important;
    filter: none !important;
    text-shadow: none !important;
    transition: background-color 130ms ease, color 130ms ease;
}

#leftSendForm > div:hover,
#rightSendForm > div:not(.mes_stop):not(#send_but):hover {
    background: var(--pp-accent-soft) !important;
    color: var(--pp-accent) !important;
    opacity: 1 !important;
    filter: none !important;
}

/* 暖樱珊瑚粉圆角纸飞机发送键（更轻巧紧凑） */
#rightSendForm #send_but {
    width: 30px !important;
    height: 26px !important;
    border-radius: 8px !important;
    background: var(--pp-coral) !important;
    color: #ffffff !important;
    font-size: 13px !important;
    opacity: 1 !important;
    filter: none !important;
    text-shadow: none !important;
    box-shadow: 0 1px 4px rgba(230, 139, 120, 0.30);
    transition: background-color 130ms ease, transform 110ms ease;
}

#rightSendForm #send_but:hover {
    background: var(--pp-coral-hover) !important;
    filter: none !important;
}

#rightSendForm #send_but:active {
    transform: scale(0.95);
}

/* 停止生成钮（不覆写原生 display，确保 block/flex 下图标均绝对居中） */
#send_form .mes_stop {
    width: 30px !important;
    height: 26px !important;
    margin: 0 !important;
    padding: 0 !important;
    border-radius: 8px !important;
    background: rgba(208, 86, 82, 0.14) !important;
    border: 1px solid rgba(208, 86, 82, 0.28) !important;
    color: #c24642 !important;
    opacity: 1 !important;
    font-size: 13px !important;
    line-height: 24px !important;
    text-align: center !important;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    text-shadow: none !important;
    filter: none !important;
}

#send_form .mes_stop:hover {
    background: rgba(208, 86, 82, 0.22) !important;
    border-color: rgba(208, 86, 82, 0.42) !important;
}

/* 快速回复栏（#qr--bar）：纯 CSS 常态折叠收纳，仅在聚焦输入框或悬停时向上浮出展开 */
#qr--popoutTrigger {
    flex-grow: 1;
    max-width: 100%;
    max-height: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5px;
}

#qr--bar {
    position: absolute !important;
    bottom: calc(100% + 6px);
    left: 0;
    right: 0;
    z-index: 0;
    min-height: 0 !important;
    max-height: 0 !important;
    padding: 0 10px !important;
    margin: 0 !important;
    overflow: hidden !important;
    opacity: 0 !important;
    gap: 6px;
    border-radius: 12px !important;
    border: 0 solid transparent !important;
    background: rgba(255, 253, 248, 0.97) !important;
    box-shadow: none !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
    box-sizing: border-box;
    transition: max-height 220ms ease, padding 220ms ease, opacity 160ms ease, border-color 160ms ease;
}

#form_sheld:has(#send_textarea:focus-within) #qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#send_form:has(#send_textarea:focus-within) #qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover,
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
#qr--bar:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    max-height: 92px !important;
    padding: 8px 10px !important;
    z-index: 100;
    overflow-y: auto !important;
    opacity: 1 !important;
    border: 1px solid var(--pp-card-border) !important;
    box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.94),
        0 8px 22px rgba(72, 58, 40, 0.14) !important;
}

#form_sheld:has(#send_textarea:focus-within) #qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#send_form:has(#send_textarea:focus-within) #qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)),
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):hover,
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):focus-within,
#qr--bar.popoutVisible:has(:not(.qr--buttons):not(#qr--popoutTrigger)):active {
    padding-right: 2.5em !important;
}

#send_form:has(#send_but:active) #qr--bar,
#send_form:has(#mes_stop:active) #qr--bar {
    max-height: 0 !important;
    padding: 0 10px !important;
    opacity: 0 !important;
}

#qr--bar:empty {
    display: none;
}

#qr--bar .menu_button,
#qr--bar .qr--button {
    border-radius: 999px !important;
    padding: 4px 11px !important;
    background: var(--pp-page) !important;
    border: 1px solid var(--pp-card-border) !important;
    color: var(--pp-ink) !important;
    font-size: 12px !important;
    text-shadow: none !important;
    filter: none !important;
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.86);
}

#qr--bar .menu_button:hover,
#qr--bar .qr--button:hover {
    border-color: var(--pp-accent-border) !important;
    background: var(--pp-accent-soft) !important;
    color: var(--pp-accent) !important;
}

/* ==================================================================
 * 原生表单、世界书与下拉框全量浅色防漏黑（独立导出主题亦完美可用）
 * ================================================================== */

textarea:not(#send_textarea),
.text_pole,
select {
    background-color: var(--pp-card-bg);
    color: var(--pp-ink);
    border-color: var(--pp-card-border);
    text-shadow: none;
}

input:disabled,
textarea:disabled,
select:disabled {
    filter: none !important;
}

select option {
    background-color: var(--pp-card-bg);
    color: var(--pp-ink);
}

select option:not(:checked) {
    background-color: var(--pp-card-bg);
    color: var(--pp-ink);
}

#world_popup,
#WorldInfo .world_entry .wi-card-entry {
    background-color: var(--pp-card-bg);
    color: var(--pp-ink);
    border-color: var(--pp-card-border);
}

/* ==================================================================
 * 手机与窄屏响应式（<= 1000px：清爽满宽手账页 + 晴日风铃与莫兰迪侧签）
 * ================================================================== */

@media screen and (max-width: 1000px) {
    body.st-modern:not(.st-shelf-open)[data-rd-skin='paper'][data-paper-backdrop='desk']::before {
        display: none;
    }

    #sheld {
        top: var(--topBarBlockSize, 0px);
        height: calc(100dvh - var(--topBarBlockSize, 0px));
        max-height: calc(100dvh - var(--topBarBlockSize, 0px));
        border-radius: 0 !important;
        border: none !important;
        box-shadow: none !important;
        overflow-x: hidden !important;
        box-sizing: border-box;
    }

    #sheld::before {
        display: none !important;
        content: none !important;
    }

    /* 右侧贴边 4 枚极窄莫兰迪彩色索引贴签（4px 贴边不遮字） */
    #sheld::after {
        content: '' !important;
        display: block !important;
        position: absolute;
        top: 18%;
        right: 0;
        width: 4px;
        height: 136px;
        z-index: 42;
        pointer-events: none;
        background:
            linear-gradient(#f2b4bc, #f2b4bc) 0 0 / 4px 28px no-repeat,
            linear-gradient(#b4dfc3, #b4dfc3) 0 36px / 4px 28px no-repeat,
            linear-gradient(#f5df98, #f5df98) 0 72px / 4px 28px no-repeat,
            linear-gradient(#a7d2ec, #a7d2ec) 0 108px / 4px 28px no-repeat;
        border-radius: 3px 0 0 3px;
        opacity: 0.90;
    }

    /* 手机端清爽手账内页：右上晴日天光 + 迷你玻璃风铃水印 + 顶部 No./Date 双眉线 */
    #chat {
        border-radius: 0 !important;
        padding: 36px 14px 14px;
        background-image:
            url("data:image/svg+xml,${MOBILE_CHIME_WATERMARK_SVG}"),
            url("data:image/svg+xml,${MOBILE_HEADER_PRINT_SVG}"),
            linear-gradient(
                180deg,
                transparent 0 26px,
                var(--pp-header-rule-1) 26px 27px,
                transparent 27px 30px,
                var(--pp-header-rule-2) 30px 31px,
                transparent 31px
            ),
            radial-gradient(
                ellipse 72% 34% at 96% 0%,
                rgba(167, 210, 236, 0.20),
                rgba(255, 245, 216, 0.14) 52%,
                transparent 82%
            ) !important;
        background-size: 46px 102px, 112px 20px, 100% 34px, 100% 240px !important;
        background-repeat: no-repeat, no-repeat, no-repeat, no-repeat !important;
        background-position: right 6px top 2px, right 54px top 10px, 0 0, right top !important;
        background-attachment: scroll, local, local, scroll !important;
    }

    #form_sheld {
        padding: 4px 10px calc(6px + env(safe-area-inset-bottom, 0px));
    }

    #chat .mes:not(.smallSysMes) .mesAvatarWrapper {
        top: 13px;
        left: 0;
        right: 0;
        height: 28px;
    }

    #chat .mes[is_user='true']:not(.smallSysMes) .mesAvatarWrapper {
        top: 13px;
        left: auto;
        right: 0;
    }

    #chat .mes:not(.smallSysMes) .mesAvatarWrapper .avatar {
        width: 26px;
        height: 26px;
    }

    #chat .mes:not(.smallSysMes) .ch_name {
        min-height: 28px;
        padding: 0 76px 4px 34px !important;
    }

    #chat .mes[is_user='true']:not(.smallSysMes) .mes_block {
        min-width: 0;
        max-width: 92%;
        padding: 0 0 24px 0 !important;
    }

    #chat .mes[is_user='true']:not(.smallSysMes) .ch_name {
        padding: 0 64px 4px 0 !important;
    }

    body.hideChatAvatars #chat .mes[is_user='true']:not(.smallSysMes) .ch_name {
        padding-right: 36px !important;
    }

    #chat .mes:not(.smallSysMes) .mes_text {
        padding: 5px 0 4px !important;
    }

    #chat .mes .mes_reasoning_details {
        margin: 6px 0 4px !important;
    }

    #chat .mes .mes_media_wrapper,
    #chat .mes .mes_file_wrapper {
        padding: 4px 0 6px;
    }

    #chat .mes .ch_name .mes_buttons {
        opacity: 0.68;
    }

    #send_textarea {
        min-height: 26px !important;
        padding: 2px 4px !important;
        font-size: 14px !important;
    }

    #send_textarea::placeholder {
        font-size: 13px !important;
        letter-spacing: 0 !important;
    }
}

@media screen and (max-width: 480px) {
    #chat {
        padding-left: 12px;
        padding-right: 12px;
    }

    #chat .mes:not(.smallSysMes) .mesAvatarWrapper .tokenCounterDisplay,
    #chat .mes:not(.smallSysMes) .mesAvatarWrapper .mes_timer {
        display: none;
    }

    #chat .mes:not(.smallSysMes):not([is_user='true']) .ch_name {
        padding-right: 48px !important;
    }
}`;

    return {
        name: PAPER_NATIVE_THEME_NAME,
        blur_strength: 0,
        main_text_color: 'rgba(42, 47, 55, 1)',
        italics_text_color: 'rgba(97, 107, 120, 1)',
        underline_text_color: 'rgba(230, 139, 120, 1)',
        quote_text_color: 'rgba(54, 105, 144, 1)',
        blur_tint_color: 'rgba(250, 246, 236, 0.98)',
        chat_tint_color: 'rgba(250, 246, 236, 1)',
        user_mes_blur_tint_color: 'rgba(250, 246, 236, 1)',
        bot_mes_blur_tint_color: 'rgba(250, 246, 236, 1)',
        shadow_color: 'rgba(0, 0, 0, 0)',
        shadow_width: 0,
        border_color: 'rgba(162, 145, 122, 0.30)',
        font_scale: 1,
        fast_ui_mode: true,
        waifuMode: false,
        avatar_style: 0,
        chat_display: 0,
        noShadows: true,
        timer_enabled: false,
        timestamps_enabled: true,
        timestamp_model_icon: false,
        mesIDDisplay_enabled: true,
        hideChatAvatars_enabled: false,
        message_token_count_enabled: false,
        expand_message_actions: false,
        custom_css: customCss,
    };
}
