/**
 * 文库纸 / 暮色纸 共用原生阅读页主题模板工厂
 *
 * 职责：
 *   - 统一维护日轻文库纸排版 CSS（含 [btu-rev:N] 版本指纹，供 native-bridge.js 自动无损升级）；
 *   - 各皮肤只需传入独立色板参数即可生成完整酒馆原生主题 JSON 对象，消除跨皮肤重复 CSS。
 */

export const BUNKO_READER_REV = 5;

export function buildBunkoNativeTheme({
    name,
    commentTitle,
    colorScheme,
    rev = BUNKO_READER_REV,
    ril,
    rd,
    scrollbarColor,
    chatBg,
    avatarShadow,
    mesBlockShadow,
    dashFillHex,
    dashFillOpacity,
    blockquoteNestedBg,
    blockquoteNestedBorder,
    linkUnderlineColor,
    codeBg,
    codeBorder,
    preBg,
    preBorder,
    hljs,
    thBg,
    selectionBg,
    reasoningHeaderBg,
    reasoningBodyBg,
    sendFormBg,
    sendFormShadow,
    textareaBg,
    textareaBorder,
    textareaPlaceholder,
    qrBtnBg,
    nativeColors,
}) {
    const encodedDashHex = encodeURIComponent(dashFillHex);
    const customCss = `/* BetterTavern Built-in Theme: ${commentTitle} [btu-rev:${rev}] */
:root {
    --ril-paper:         ${ril.paper};
    --ril-paper-soft:    ${ril.paperSoft};
    --ril-paper-deep:    ${ril.paperDeep};
    --ril-ink:           ${ril.ink};
    --ril-ink-soft:      ${ril.inkSoft};
    --ril-ink-faint:     ${ril.inkFaint};
    --ril-navy:          ${ril.navy};
    --ril-navy-faint:    ${ril.navyFaint};
    --ril-apricot:       ${ril.apricot};
    --ril-apricot-faint: ${ril.apricotFaint};
    --ril-rule:          ${ril.rule};
    --ril-note-bg:       ${ril.noteBg};
    --ril-note-shadow:   ${ril.noteShadow};
}

body.st-modern :is(#st-read-left, #st-read-right, #st-read-hint) {
    --rd-surface:       ${rd.surface};
    --rd-hover:         ${rd.hover};
    --rd-fg:            ${rd.fg};
    --rd-fg-muted:      ${rd.fgMuted};
    --rd-border:        ${rd.border};
    --rd-accent:        ${rd.accent};
    --rd-accent-bg:     ${rd.accentBg};
    --rd-accent-border: ${rd.accentBorder};
    --rd-shadow:        ${rd.shadow};
}

body:not(.st-shelf-open) {
    background-color: var(--ril-paper);
}

#sheld,
#chat,
#form_sheld {
    color-scheme: ${colorScheme};
    color: var(--ril-ink);
    text-shadow: none;
}

#sheld::-webkit-scrollbar,
#chat::-webkit-scrollbar,
#form_sheld::-webkit-scrollbar,
#chat *::-webkit-scrollbar {
    width: 10px;
    height: 10px;
    background: var(--ril-paper) !important;
    background-color: var(--ril-paper) !important;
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
#sheld::-webkit-scrollbar-track:hover,
#sheld::-webkit-scrollbar-track-piece,
#chat::-webkit-scrollbar-track,
#chat::-webkit-scrollbar-track:hover,
#chat::-webkit-scrollbar-track-piece,
#form_sheld::-webkit-scrollbar-track,
#form_sheld::-webkit-scrollbar-track:hover,
#form_sheld::-webkit-scrollbar-track-piece,
#chat *::-webkit-scrollbar-track,
#chat *::-webkit-scrollbar-track:hover,
#chat *::-webkit-scrollbar-track-piece {
    background: var(--ril-paper) !important;
    background-color: var(--ril-paper) !important;
    box-shadow: none !important;
    border: none !important;
}

#sheld::-webkit-scrollbar-thumb,
#sheld::-webkit-scrollbar-thumb:vertical,
#sheld::-webkit-scrollbar-thumb:horizontal,
#chat::-webkit-scrollbar-thumb,
#chat::-webkit-scrollbar-thumb:vertical,
#chat::-webkit-scrollbar-thumb:horizontal,
#form_sheld::-webkit-scrollbar-thumb,
#form_sheld::-webkit-scrollbar-thumb:vertical,
#form_sheld::-webkit-scrollbar-thumb:horizontal,
#chat *::-webkit-scrollbar-thumb,
#chat *::-webkit-scrollbar-thumb:vertical,
#chat *::-webkit-scrollbar-thumb:horizontal {
    background-color: ${scrollbarColor} !important;
    box-shadow: none !important;
    border-radius: 999px !important;
    border: 2px solid var(--ril-paper) !important;
    background-clip: padding-box !important;
    min-height: 32px;
}

#sheld::-webkit-scrollbar-thumb:hover,
#chat::-webkit-scrollbar-thumb:hover,
#form_sheld::-webkit-scrollbar-thumb:hover,
#chat *::-webkit-scrollbar-thumb:hover {
    background-color: ${colorScheme === 'light' ? '#676872' : '#93949f'} !important;
}

#sheld::-webkit-scrollbar-corner,
#chat::-webkit-scrollbar-corner,
#form_sheld::-webkit-scrollbar-corner,
#chat *::-webkit-scrollbar-corner {
    background: var(--ril-paper) !important;
    background-color: var(--ril-paper) !important;
}

@media (max-width: 768px), (pointer: coarse) {
    #sheld::-webkit-scrollbar,
    #chat::-webkit-scrollbar,
    #form_sheld::-webkit-scrollbar {
        width: 6px;
        height: 6px;
    }

    #sheld::-webkit-scrollbar-thumb,
    #sheld::-webkit-scrollbar-thumb:vertical,
    #chat::-webkit-scrollbar-thumb,
    #chat::-webkit-scrollbar-thumb:vertical {
        border-width: 1px !important;
    }
}

@supports (-moz-appearance: none) {
    #sheld,
    #chat,
    #form_sheld {
        scrollbar-color: ${scrollbarColor} var(--ril-paper);
        scrollbar-width: thin;
    }
}

#chat {
    background-color: ${chatBg} !important;
    background-image: none !important;
    border-color: var(--ril-ink-faint) !important;
    color: var(--ril-ink) !important;
    backdrop-filter: none !important;
    -webkit-backdrop-filter: none !important;
}

#chat .mes {
    position: relative;
    flex-direction: column !important;
    gap: 4px;
    padding-top: 56px !important;
    background: transparent !important;
    border: none !important;
    box-shadow: none !important;
}

#chat .mes::before {
    display: none !important;
    content: none !important;
}

#chat .mes .mesAvatarWrapper {
    position: absolute !important;
    left: 34px;
    top: 72px;
    z-index: 3;
    display: flex !important;
    flex-direction: row !important;
    align-items: center;
    gap: 10px;
    width: auto;
    min-width: min(380px, calc(100% - 68px));
    max-width: calc(100% - 68px);
    height: 42px;
    box-sizing: border-box;
    padding: 0 16px 0 6px;
    border: 1px solid var(--ril-ink-faint);
    border-left: 2px solid var(--ril-apricot);
    border-radius: 0;
    background: var(--ril-note-bg);
    box-shadow: var(--ril-note-shadow);
    transform: rotate(-1.4deg);
    transform-origin: 50px 21px;
}

#chat .mes[is_user='true'] .mesAvatarWrapper {
    transform: rotate(1.4deg);
}

#chat .mes .mesAvatarWrapper .avatar,
#chat .mes .mesAvatarWrapper .avatar img {
    width: 36px;
    height: 36px;
    flex: none;
    border-radius: 50%;
}

#chat .mes .mesAvatarWrapper .avatar {
    transform: rotate(-6deg);
    box-shadow: ${avatarShadow};
}

#chat .mes[is_user='true'] .mesAvatarWrapper .avatar {
    transform: rotate(6deg);
}

#chat .mes .mesAvatarWrapper .mesIDDisplay {
    width: 46px;
    flex: none;
    text-align: center;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.03em;
    color: var(--ril-navy);
    opacity: 1;
}

#chat .mes .mesAvatarWrapper .tokenCounterDisplay {
    margin-left: auto;
    padding-left: 10px;
    font-size: 11px;
    color: var(--ril-ink-soft);
}

#chat .mes .mesAvatarWrapper .mes_timer,
#chat .mes .timestamp-icon {
    display: none;
}

#chat .mes.smallSysMes {
    padding-top: 10px !important;
}

#chat .mes.smallSysMes .mes_block {
    padding-top: 20px !important;
}

#chat .mes .mes_block {
    position: relative;
    border-radius: 0 !important;
    padding: 62px 26px 30px !important;
    background: var(--ril-paper-deep) !important;
    border: 1px solid var(--ril-ink-faint) !important;
    box-shadow: ${mesBlockShadow} !important;
}

#chat .mes[is_user='true'] .mes_block {
    background: var(--ril-paper-soft) !important;
}

#chat .mes .ch_name {
    position: static;
    height: 0;
    min-height: 0;
    margin: 0;
    padding: 0;
}

#chat .mes .ch_name .name_text {
    display: none;
}

#chat .mes .ch_name .mes_buttons {
    position: absolute;
    top: 17px;
    right: 26px;
    z-index: 4;
}

#chat .mes .ch_name .mes_edit_buttons {
    position: absolute;
    top: 17px;
    right: 78px;
    z-index: 4;
}

#chat .mes .mes_button,
#chat .mes .swipe_left,
#chat .mes .swipe_right,
#chat .mes .swipes-counter {
    color: var(--ril-ink-soft);
    text-shadow: none;
}

#chat .mes .mes_button:hover,
#chat .mes .swipe_left:hover,
#chat .mes .swipe_right:hover {
    color: var(--ril-navy);
}

#chat .mes .ch_name .mes_ghost {
    position: absolute;
    top: 19px;
    left: 26px;
    z-index: 4;
    font-size: 12px;
    color: var(--ril-ink-soft);
}

#chat .mes .ch_name .timestamp {
    position: absolute;
    left: 142px;
    top: 33px;
    z-index: 4;
    line-height: 16px;
    font-size: 11px;
    color: var(--ril-ink-soft);
    white-space: nowrap;
    transform: rotate(-1.4deg);
    transform-origin: -58px 8px;
}

#chat .mes[is_user='true'] .ch_name .timestamp {
    transform: rotate(1.4deg);
}

#chat .mes .mes_text {
    padding: 4px 6px;
    font-family: 'Noto Serif SC', 'Source Han Serif SC', 'Songti SC', 'Yu Mincho', 'Hiragino Mincho ProN', SimSun, serif;
    font-size: calc(var(--mainFontSize, 15px) * 1.12);
    font-size: round(calc(var(--mainFontSize, 15px) * 1.12), 1px);
    font-weight: 500;
    line-height: 1.85;
    letter-spacing: 0;
    color: var(--ril-ink) !important;
    text-align: justify;
    text-shadow: none !important;
}

#chat .mes .mes_text p {
    margin: 0 0 0.6em;
    text-indent: 2em;
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='40' viewBox='0 0 9 40' preserveAspectRatio='none'%3E%3Crect x='0' y='33' width='4' height='1.5' fill='${encodedDashHex}' fill-opacity='${dashFillOpacity}'/%3E%3C/svg%3E");
    background-size: 9px 1.85em;
    background-repeat: repeat;
}

#chat .mes .mes_text p:last-child {
    margin-bottom: 0;
}

#chat .mes .mes_text blockquote p,
#chat .mes .mes_text li p,
#chat .mes .mes_text td p,
#chat .mes .mes_text th p,
#chat .mes .mes_text details p {
    text-indent: 0;
    margin: 0;
    background-image: none;
}

#chat .mes .mes_text q {
    color: var(--ril-navy) !important;
}

#chat .mes .mes_text em {
    color: var(--ril-navy);
}

#chat .mes .mes_text > p:first-of-type::first-letter {
    font-size: 1.5em;
    line-height: 1;
    font-weight: 700;
    color: var(--ril-navy);
    margin-right: 0.06em;
}

#chat .mes .mes_text h1,
#chat .mes .mes_text h2,
#chat .mes .mes_text h3,
#chat .mes .mes_text h4 {
    color: var(--ril-navy);
    font-weight: 700;
    letter-spacing: 0.05em;
    margin: 1.1em 0 0.5em;
}

#chat .mes .mes_text h1::before,
#chat .mes .mes_text h2::before {
    content: "";
    display: inline-block;
    width: 3px;
    height: 0.95em;
    margin-right: 0.5em;
    vertical-align: -0.08em;
    border-radius: 0;
    background: var(--ril-apricot);
}

#chat .mes .mes_text blockquote {
    margin: 10px 0;
    padding: 9px 14px 9px 16px;
    border-left: 2px solid var(--ril-navy);
    border-radius: 0;
    background: var(--ril-navy-faint);
}

#chat .mes .mes_text blockquote blockquote {
    background: ${blockquoteNestedBg};
    border-left-color: ${blockquoteNestedBorder};
}

#chat .mes .mes_text hr {
    height: 1px;
    border: none;
    opacity: 0.55;
    margin: 22px 12%;
    background: repeating-linear-gradient(90deg, var(--ril-apricot) 0 4px, transparent 4px 10px);
}

#chat .mes .mes_text mark {
    background: var(--ril-apricot-faint);
    color: inherit;
    padding: 0 0.15em;
    border-radius: 0;
}

#chat .mes .mes_text u,
#chat .mes .mes_text ins {
    text-decoration-color: rgba(198, 130, 99, 0.7);
    text-underline-offset: 4px;
}

#chat .mes .mes_text a {
    color: var(--ril-navy);
    text-decoration-color: ${linkUnderlineColor};
    text-underline-offset: 4px;
}

#chat .mes .mes_text code {
    background: ${codeBg};
    border: 1px solid ${codeBorder};
    border-radius: 0;
    padding: 0.08em 0.35em;
    color: var(--ril-ink);
}

#chat .mes .mes_text pre {
    background: ${preBg};
    border: 1px solid ${preBorder};
    border-radius: 0;
    padding: 12px 14px;
}

#chat .mes .mes_text pre code {
    background: transparent;
    border: none;
    padding: 0;
}

#chat .mes .mes_text pre,
#chat .mes .mes_text pre code,
#chat .mes .mes_reasoning pre,
#chat .mes .mes_reasoning pre code {
    max-height: none !important;
    height: auto !important;
    overflow: visible !important;
    white-space: pre-wrap;
    word-break: break-word;
    line-height: 1.7;
}

#chat .mes .mes_text pre code .hljs-comment,
#chat .mes .mes_text pre code .hljs-quote { color: ${hljs.comment}; font-style: italic; }
#chat .mes .mes_text pre code .hljs-keyword,
#chat .mes .mes_text pre code .hljs-selector-tag,
#chat .mes .mes_text pre code .hljs-literal,
#chat .mes .mes_text pre code .hljs-doctag,
#chat .mes .mes_text pre code .hljs-name { color: ${hljs.keyword}; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-string,
#chat .mes .mes_text pre code .hljs-regexp,
#chat .mes .mes_text pre code .hljs-addition { color: ${hljs.string}; }
#chat .mes .mes_text pre code .hljs-number,
#chat .mes .mes_text pre code .hljs-symbol,
#chat .mes .mes_text pre code .hljs-bullet,
#chat .mes .mes_text pre code .hljs-meta { color: ${hljs.number}; }
#chat .mes .mes_text pre code .hljs-title,
#chat .mes .mes_text pre code .hljs-section,
#chat .mes .mes_text pre code .hljs-built_in { color: ${hljs.title}; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-type,
#chat .mes .mes_text pre code .hljs-class .hljs-title { color: ${hljs.type}; }
#chat .mes .mes_text pre code .hljs-subst,
#chat .mes .mes_text pre code .hljs-params,
#chat .mes .mes_text pre code .hljs-property,
#chat .mes .mes_text pre code .hljs-attr,
#chat .mes .mes_text pre code .hljs-variable,
#chat .mes .mes_text pre code .hljs-template-variable { color: ${hljs.variable}; }
#chat .mes .mes_text pre code .hljs-deletion { color: ${hljs.deletion}; }

#chat .mes .mes_text table {
    border-collapse: collapse;
    margin: 10px 0;
}

#chat .mes .mes_text th,
#chat .mes .mes_text td {
    border: 1px solid var(--ril-ink-faint);
    padding: 5px 10px;
}

#chat .mes .mes_text th {
    background: ${thBg};
    font-weight: 600;
}

#chat .mes .mes_text ::selection,
#chat .mes .mes_text::selection {
    background: ${selectionBg};
}

#chat .mes_reasoning_header {
    background: ${reasoningHeaderBg} !important;
    color: var(--ril-ink) !important;
    border-radius: 0;
}

#chat .mes_reasoning_body {
    background: ${reasoningBodyBg} !important;
    color: var(--ril-ink) !important;
    border-radius: 0;
}

#chat .mes[mesid='0'] .mes_text p {
    text-indent: 0;
    background-image: none;
    margin: 0 0 0.5em;
}

#chat .mes[mesid='0'] .mes_text > p:first-of-type::first-letter {
    font-size: inherit;
    line-height: inherit;
    font-weight: inherit;
    color: inherit;
    margin-right: 0;
}

#chat .mes[mesid='0'] .mes_text .flex-container {
    justify-content: center;
    gap: 8px;
    margin-top: 14px;
}

#form_sheld {
    background: transparent !important;
}

#send_form {
    position: relative;
    background: ${sendFormBg} !important;
    border: 1px solid var(--ril-ink-faint) !important;
    border-radius: 0 !important;
    box-shadow: ${sendFormShadow} !important;
    color: var(--ril-ink) !important;
}

#send_form::before {
    content: none !important;
    display: none !important;
}

#send_form .interactable,
#send_form #send_but,
#send_form #options_button,
#send_form #extensionsMenuButton {
    color: var(--ril-ink) !important;
    text-shadow: none !important;
}

#send_textarea {
    background: ${textareaBg} !important;
    color: var(--ril-ink) !important;
    border: 1px solid ${textareaBorder} !important;
    border-radius: 0 !important;
    text-shadow: none !important;
}

#send_textarea::placeholder {
    color: ${textareaPlaceholder} !important;
}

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
    max-height: 0;
    overflow-y: hidden;
    position: absolute !important;
    bottom: 100%;
    left: 0;
    right: 0;
    z-index: 0;
    border-radius: 0;
    border: 1px solid var(--ril-ink-faint);
    border-bottom: none;
    background: var(--ril-paper) !important;
    transition: max-height 0.35s ease;
}

#send_form:has(#send_textarea:focus-within) #qr--bar,
#qr--bar:hover,
#qr--bar:focus-within {
    max-height: 80px;
    z-index: 100;
    overflow-y: auto;
}

#qr--bar .menu_button {
    background: ${qrBtnBg} !important;
    color: var(--ril-ink) !important;
    border: 1px solid var(--ril-ink-faint) !important;
    border-radius: 0 !important;
    text-shadow: none !important;
}

@media screen and (max-width: 1000px) {
    #chat .mes {
        padding-top: 68px !important;
    }

    #chat .mes .mesAvatarWrapper {
        top: 84px;
        left: 20px;
    }

    #chat .mes .mes_block {
        padding-top: 70px !important;
    }

    #chat .mes .mesAvatarWrapper .tokenCounterDisplay {
        display: none;
    }

    #chat .mes .ch_name .timestamp {
        font-size: 10px;
    }
}`;

    return {
        name,
        blur_strength: 0,
        main_text_color: nativeColors.mainText,
        italics_text_color: nativeColors.italicsText,
        underline_text_color: nativeColors.underlineText,
        quote_text_color: nativeColors.quoteText,
        blur_tint_color: nativeColors.blurTint,
        chat_tint_color: nativeColors.chatTint,
        user_mes_blur_tint_color: nativeColors.userMesBlurTint,
        bot_mes_blur_tint_color: nativeColors.botMesBlurTint,
        shadow_color: 'rgba(0, 0, 0, 0)',
        shadow_width: 0,
        border_color: nativeColors.border,
        font_scale: 1,
        fast_ui_mode: false,
        waifuMode: false,
        avatar_style: 0,
        chat_display: 0,
        noShadows: true,
        chat_width: 50,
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
