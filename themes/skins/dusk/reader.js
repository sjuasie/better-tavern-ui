/**
 * 暮色纸 · 酒馆原生阅读页主题预设（BetterTavern - 暮色纸）
 */

export const DUSK_NATIVE_THEME_NAME = 'BetterTavern - 暮色纸';

const DUSK_CUSTOM_CSS = `/* BetterTavern Built-in Theme: 暮色纸 (Dusk) */
:root {
    --ril-paper:         #1a1e24;
    --ril-paper-soft:    rgba(38, 44, 52, 0.94);
    --ril-paper-deep:    rgba(29, 34, 41, 0.94);
    --ril-ink:           #c9c5be;
    --ril-ink-soft:      rgba(201, 197, 190, 0.54);
    --ril-ink-faint:     rgba(201, 197, 190, 0.14);
    --ril-navy:          #7395b3;
    --ril-navy-faint:    rgba(115, 149, 179, 0.1);
    --ril-apricot:       #c68263;
    --ril-apricot-faint: rgba(198, 130, 99, 0.26);
    --ril-rule:          #7395b3;
    --ril-note-bg:       rgba(255, 255, 255, 0.04);
    --ril-note-shadow:   0 1px 3px rgba(0, 0, 0, 0.35);
}

body.st-modern :is(#st-read-left, #st-read-right, #st-read-hint) {
    --rd-surface:       rgba(32, 37, 45, 0.95);
    --rd-hover:         rgba(44, 51, 61, 0.98);
    --rd-fg:            #d4d0c8;
    --rd-fg-muted:      rgba(201, 197, 190, 0.72);
    --rd-border:        rgba(201, 197, 190, 0.16);
    --rd-accent:        #7395b3;
    --rd-accent-bg:     rgba(115, 149, 179, 0.18);
    --rd-accent-border: rgba(115, 149, 179, 0.48);
    --rd-shadow:        0 4px 16px rgba(0, 0, 0, 0.44), inset 0 1px 0 rgba(255, 255, 255, 0.05);
}

body:not(.st-shelf-open) {
    background-color: var(--ril-paper);
}

#sheld,
#chat,
#form_sheld {
    color-scheme: dark;
    color: var(--ril-ink);
    text-shadow: none;
    scrollbar-color: rgba(201, 197, 190, 0.22) transparent;
}

#chat {
    background-color: rgba(26, 30, 36, 0.95) !important;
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
    box-shadow: 0 0 0 1px var(--ril-ink-faint), 0 1px 3px rgba(0, 0, 0, 0.32);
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
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.18) !important;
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
    background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='9' height='40' viewBox='0 0 9 40' preserveAspectRatio='none'%3E%3Crect x='0' y='33' width='4' height='1.5' fill='%237395B3' fill-opacity='0.55'/%3E%3C/svg%3E");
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
    background: rgba(115, 149, 179, 0.06);
    border-left-color: rgba(115, 149, 179, 0.5);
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
    text-decoration-color: rgba(115, 149, 179, 0.45);
    text-underline-offset: 4px;
}

#chat .mes .mes_text code {
    background: rgba(201, 197, 190, 0.06);
    border: 1px solid rgba(201, 197, 190, 0.13);
    border-radius: 0;
    padding: 0.08em 0.35em;
    color: var(--ril-ink);
}

#chat .mes .mes_text pre {
    background: rgba(201, 197, 190, 0.05);
    border: 1px solid rgba(201, 197, 190, 0.13);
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
#chat .mes .mes_text pre code .hljs-quote { color: #837e76; font-style: italic; }
#chat .mes .mes_text pre code .hljs-keyword,
#chat .mes .mes_text pre code .hljs-selector-tag,
#chat .mes .mes_text pre code .hljs-literal,
#chat .mes .mes_text pre code .hljs-doctag,
#chat .mes .mes_text pre code .hljs-name { color: #7395b3; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-string,
#chat .mes .mes_text pre code .hljs-regexp,
#chat .mes .mes_text pre code .hljs-addition { color: #9dbe8e; }
#chat .mes .mes_text pre code .hljs-number,
#chat .mes .mes_text pre code .hljs-symbol,
#chat .mes .mes_text pre code .hljs-bullet,
#chat .mes .mes_text pre code .hljs-meta { color: #d9a184; }
#chat .mes .mes_text pre code .hljs-title,
#chat .mes .mes_text pre code .hljs-section,
#chat .mes .mes_text pre code .hljs-built_in { color: #8fb0ce; font-weight: 600; }
#chat .mes .mes_text pre code .hljs-type,
#chat .mes .mes_text pre code .hljs-class .hljs-title { color: #b39bc9; }
#chat .mes .mes_text pre code .hljs-subst,
#chat .mes .mes_text pre code .hljs-params,
#chat .mes .mes_text pre code .hljs-property,
#chat .mes .mes_text pre code .hljs-attr,
#chat .mes .mes_text pre code .hljs-variable,
#chat .mes .mes_text pre code .hljs-template-variable { color: #c9c5be; }
#chat .mes .mes_text pre code .hljs-deletion { color: #c98a8a; }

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
    background: rgba(115, 149, 179, 0.14);
    font-weight: 600;
}

#chat .mes .mes_text ::selection,
#chat .mes .mes_text::selection {
    background: rgba(115, 149, 179, 0.3);
}

#chat .mes_reasoning_header {
    background: rgba(115, 149, 179, 0.14) !important;
    color: var(--ril-ink) !important;
    border-radius: 0;
}

#chat .mes_reasoning_body {
    background: rgba(115, 149, 179, 0.08) !important;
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
    background: rgba(28, 32, 39, 0.97) !important;
    border: 1px solid var(--ril-ink-faint) !important;
    border-radius: 0 !important;
    box-shadow: 0 -1px 6px rgba(0, 0, 0, 0.28) !important;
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
    background: rgba(201, 197, 190, 0.07) !important;
    color: var(--ril-ink) !important;
    border: 1px solid rgba(201, 197, 190, 0.14) !important;
    border-radius: 0 !important;
    text-shadow: none !important;
}

#send_textarea::placeholder {
    color: rgba(201, 197, 190, 0.38) !important;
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
    background: rgba(38, 44, 52, 0.9) !important;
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

export function buildDuskNativeTheme() {
    return {
        name: DUSK_NATIVE_THEME_NAME,
        blur_strength: 0,
        main_text_color: 'rgba(201, 197, 190, 1)',
        italics_text_color: 'rgba(115, 149, 179, 1)',
        underline_text_color: 'rgba(198, 130, 99, 1)',
        quote_text_color: 'rgba(115, 149, 179, 1)',
        blur_tint_color: 'rgba(28, 32, 39, 0.97)',
        chat_tint_color: 'rgba(26, 30, 36, 0.95)',
        user_mes_blur_tint_color: 'rgba(38, 44, 52, 0.94)',
        bot_mes_blur_tint_color: 'rgba(29, 34, 41, 0.94)',
        shadow_color: 'rgba(0, 0, 0, 0)',
        shadow_width: 0,
        border_color: 'rgba(201, 197, 190, 0.14)',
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
        custom_css: DUSK_CUSTOM_CSS,
    };
}
