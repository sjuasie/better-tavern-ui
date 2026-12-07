/**
 * 全页面拖拽 & 批量文件导入器
 *
 * 支持自动识别并导入：
 *   - 角色卡（.png 内嵌 chara/ccv3 元数据 / .json / .charx / .yaml）
 *     · 支持导入前编辑角色卡名、编辑绑定世界书名（含内嵌世界书提取与绑定）
 *     · 支持按需选择是否导入作者自带标签（默认不导入，支持「不导入 / 仅已有标签 / 全部导入」及单标签点选）
 *   - 世界书（.json）
 *   - 预设 Preset（.json）
 *   - 正则 Regex（.json，支持单条或数组）
 *   - 快速回复 Quick Replies（.json）
 *   - UI 主题 Theme（.json；同名按酒馆原生机制冲突并拒绝导入，支持改名或跳过）
 *
 * 核心交互：
 *   - 仅拦截外部文件拖入；书架内部已有角色卡的拖拽完全放行给左侧标签快捷打标，绝不误触导入页。
 *   - 角色卡/世界书/预设/正则/快速回复同名冲突为非阻塞软提示；UI 主题与酒馆原生一致，同名阻断并拒绝导入（支持自动改名或跳过）。
 *   - 已完成导入项不再参与冲突检测，导入完成后展示清晰的结果汇总与完成按钮。
 */

import { esc, getCtx, syncModalOpenClass } from '../shelf/util.js';

const DROP_ID = 'st-drop-veil';
const MODAL_ID = 'st-import-modal';
const WORLD_DATALIST_ID = 'st-imp-world-datalist';

const TYPE_META = {
    character: { label: '角色卡', icon: 'fa-solid fa-user-astronaut', tone: 'char' },
    worldinfo: { label: '世界书', icon: 'fa-solid fa-book-atlas', tone: 'wi' },
    preset: { label: '预设', icon: 'fa-solid fa-sliders', tone: 'preset' },
    regex: { label: '正则', icon: 'fa-solid fa-code', tone: 'regex' },
    quickreply: { label: '快速回复', icon: 'fa-solid fa-bolt', tone: 'qr' },
    theme: { label: 'UI 主题', icon: 'fa-solid fa-palette', tone: 'theme' },
    unknown: { label: '未识别', icon: 'fa-regular fa-circle-question', tone: 'unknown' },
};

const THEME_COLOR_KEYS = [
    'main_text_color',
    'italics_text_color',
    'underline_text_color',
    'quote_text_color',
    'blur_tint_color',
    'chat_tint_color',
    'user_mes_blur_tint_color',
    'bot_mes_blur_tint_color',
    'shadow_color',
    'border_color',
];

let dropVeil = null;
let modal = null;
let fileInput = null;
let dragDepth = 0;
let queue = []; // ImportItem[]
let activeTab = 'local'; // local | url
let globalTagMode = 'none'; // none | existing | all
let autoRenameConflicts = false; // 导入同名角色卡/资源时自动编号重命名（便于大批导入测试）
let urlSkipAuthorTags = true;
let importing = false;
let urlBusy = false;
let urlLog = []; // { url, status, message }
let onImportedCb = null;
let existingCache = null;

function log(...args) {
    console.log('%c[BetterTavern UI / 导入器]', 'color:#4f8cff', ...args);
}

function stripExt(name) {
    return String(name ?? '').replace(/\.[^.]+$/, '').trim();
}

function getBookEntryCount(book) {
    if (!book || typeof book !== 'object' || !book.entries) return 0;
    if (Array.isArray(book.entries)) return book.entries.length;
    if (typeof book.entries === 'object') return Object.keys(book.entries).length;
    return 0;
}

function normalizeTagList(raw) {
    const arr = Array.isArray(raw)
        ? raw
        : typeof raw === 'string'
          ? raw.split(',')
          : [];
    const out = [];
    const seen = new Set();
    for (const item of arr) {
        const name = String(item ?? '').trim();
        const lower = name.toLowerCase();
        if (!name || seen.has(lower) || lower === 'root' || lower === 'tavern') continue;
        seen.add(lower);
        out.push(name);
    }
    return out;
}

function extractCardMetaFromJson(json) {
    if (!json || typeof json !== 'object') {
        return {
            name: '',
            characterBook: null,
            bookEntryCount: 0,
            embeddedWorldName: '',
            linkedWorldName: '',
            embeddedTags: [],
        };
    }
    const d = json.data && typeof json.data === 'object' ? json.data : json;
    const name = String(d.name ?? json.name ?? '').trim();
    const book = d.character_book && typeof d.character_book === 'object' ? d.character_book : null;
    const bookEntryCount = getBookEntryCount(book);
    const hasBook = bookEntryCount > 0;
    const embeddedWorldName = hasBook ? String(book.name ?? '').trim() : '';
    const linkedWorldName = String(d.extensions?.world ?? '').trim();
    const embeddedTags = normalizeTagList(d.tags ?? json.tags);
    return {
        name,
        characterBook: hasBook ? book : null,
        bookEntryCount,
        embeddedWorldName,
        linkedWorldName,
        embeddedTags,
    };
}

/* ------------------------------------------------------------------ */
/* 纯前端解析 PNG tEXt 块读取角色卡元数据（名称 / 内嵌世界书 / 作者标签） */
/* ------------------------------------------------------------------ */

async function extractPngCardMeta(file) {
    try {
        const buf = await file.arrayBuffer();
        const bytes = new Uint8Array(buf);
        const view = new DataView(buf);
        if (bytes.length < 33 || bytes[0] !== 0x89 || bytes[1] !== 0x50) {
            return extractCardMetaFromJson(null);
        }

        const dec = new TextDecoder('utf-8', { fatal: false });
        let offset = 8;
        let jsonV3 = null;
        let jsonV2 = null;

        while (offset + 12 <= bytes.length) {
            const len = view.getUint32(offset, false);
            const type = String.fromCharCode(
                bytes[offset + 4],
                bytes[offset + 5],
                bytes[offset + 6],
                bytes[offset + 7],
            );
            const dataStart = offset + 8;
            const dataEnd = dataStart + len;
            if (dataEnd > bytes.length) break;

            if (type === 'tEXt' && len > 6) {
                let nul = -1;
                for (let i = dataStart; i < dataEnd; i++) {
                    if (bytes[i] === 0) {
                        nul = i;
                        break;
                    }
                }
                if (nul > dataStart) {
                    const key = dec.decode(bytes.subarray(dataStart, nul)).toLowerCase();
                    if (key === 'ccv3' || key === 'chara') {
                        try {
                            const b64 = dec.decode(bytes.subarray(nul + 1, dataEnd)).replace(/\s+/g, '');
                            const bin = atob(b64);
                            const raw = new Uint8Array(bin.length);
                            for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
                            const parsed = JSON.parse(dec.decode(raw));
                            if (key === 'ccv3') jsonV3 = parsed;
                            else jsonV2 = parsed;
                        } catch {
                            /* 忽略损坏块，继续尝试其他块 */
                        }
                    }
                }
            }

            if (type === 'IEND') break;
            offset = dataEnd + 4;
        }
        return extractCardMetaFromJson(jsonV3 || jsonV2);
    } catch {
        return extractCardMetaFromJson(null);
    }
}

/* ------------------------------------------------------------------ */
/* 作者自带标签选择策略                                                */
/* ------------------------------------------------------------------ */

function getExistingTagLowerSet() {
    const set = new Set();
    for (const t of getCtx()?.tags ?? []) {
        if (t?.name) set.add(String(t.name).trim().toLowerCase());
    }
    return set;
}

function applyTagModeToItem(item, mode) {
    if (!item || item.type !== 'character' || item.status === 'ok') return;
    const tags = Array.isArray(item.embeddedTags) ? item.embeddedTags : [];
    if (mode === 'all') {
        item.selectedTags = new Set(tags);
    } else if (mode === 'existing') {
        const existing = getExistingTagLowerSet();
        item.selectedTags = new Set(tags.filter(t => existing.has(t.toLowerCase())));
    } else {
        item.selectedTags = new Set();
    }
}

/* ------------------------------------------------------------------ */
/* 智能识别文件类型                                                     */
/* ------------------------------------------------------------------ */

function classifyJsonObject(json, fileName) {
    const stem = stripExt(fileName);

    if (Array.isArray(json)) {
        if (json.length > 0 && json.every(x => x && typeof x === 'object' && 'findRegex' in x)) {
            return {
                type: 'regex',
                name: stem || `正则合集 (${json.length}条)`,
                detail: `${json.length} 条正则脚本`,
                presetApi: null,
                cardMeta: null,
            };
        }
        return { type: 'unknown', name: stem, detail: '未识别的 JSON 数组', presetApi: null, cardMeta: null };
    }

    if (!json || typeof json !== 'object') {
        return { type: 'unknown', name: stem, detail: '无效 JSON 内容', presetApi: null, cardMeta: null };
    }

    if (Array.isArray(json.qrList)) {
        return {
            type: 'quickreply',
            name: String(json.name ?? '').trim() || stem,
            detail: `${json.qrList.length} 条快速回复`,
            presetApi: null,
            cardMeta: null,
        };
    }

    if (typeof json.findRegex === 'string' && ('scriptName' in json || 'replaceString' in json || 'placement' in json)) {
        return {
            type: 'regex',
            name: String(json.scriptName ?? '').trim() || stem,
            detail: `正则：${String(json.findRegex).slice(0, 32)}`,
            presetApi: null,
            cardMeta: null,
        };
    }

    const d = json.data && typeof json.data === 'object' ? json.data : json;
    if (
        json.spec === 'chara_card_v2' ||
        json.spec === 'chara_card_v3' ||
        (typeof d.name === 'string' &&
            ('first_mes' in d || 'mes_example' in d || ('description' in d && 'personality' in d)))
    ) {
        const cardMeta = extractCardMetaFromJson(json);
        return {
            type: 'character',
            name: cardMeta.name || stem,
            detail: json.spec ? `角色卡 (${json.spec})` : '角色卡 JSON',
            presetApi: null,
            cardMeta,
        };
    }

    if (
        (json.entries && typeof json.entries === 'object') ||
        'lorebookVersion' in json ||
        json.kind === 'memory' ||
        json.type === 'risu'
    ) {
        const count = Array.isArray(json.entries)
            ? json.entries.length
            : json.entries && typeof json.entries === 'object'
              ? Object.keys(json.entries).length
              : 0;
        return {
            type: 'worldinfo',
            name: String(json.name ?? '').trim() || stem,
            detail: `${count} 条世界书条目`,
            presetApi: null,
            cardMeta: null,
        };
    }

    const themeColorHits = THEME_COLOR_KEYS.filter(k => typeof json[k] === 'string').length;
    const hasThemeStyleKey =
        typeof json.custom_css === 'string' ||
        typeof json.blur_strength === 'number' ||
        typeof json.chat_width === 'number' ||
        typeof json.font_scale === 'number' ||
        typeof json.fast_ui_mode === 'boolean';

    if (themeColorHits >= 3 || (themeColorHits >= 1 && hasThemeStyleKey)) {
        const cssStr = typeof json.custom_css === 'string' ? json.custom_css.trim() : '';
        const parts = ['UI 主题'];
        if (cssStr.length > 0) {
            parts.push(`自定义 CSS ${(cssStr.length / 1024).toFixed(1)} KB`);
        }
        if (cssStr.includes('@import')) {
            parts.push('含 @import');
        }
        return {
            type: 'theme',
            name: String(json.name ?? '').trim() || stem,
            detail: parts.join(' · '),
            presetApi: null,
            cardMeta: null,
        };
    }

    if (
        Array.isArray(json.prompts) ||
        Array.isArray(json.prompt_order) ||
        'openai_max_context' in json ||
        'openai_max_tokens' in json
    ) {
        return {
            type: 'preset',
            name: stem,
            detail: 'Chat Completion 预设',
            presetApi: 'openai',
            cardMeta: null,
        };
    }

    if (
        'temperature' in json &&
        ('top_p' in json || 'rep_pen' in json || 'top_k' in json || 'genamt' in json || 'max_length' in json)
    ) {
        return {
            type: 'preset',
            name: stem,
            detail: '生成参数预设',
            presetApi: getCtx()?.mainApi || 'openai',
            cardMeta: null,
        };
    }

    return { type: 'unknown', name: stem, detail: '无法自动判定类型', presetApi: null, cardMeta: null };
}

function buildCharacterFields(cardMeta, fallbackName) {
    const meta = cardMeta || extractCardMetaFromJson(null);
    const hasCharacterBook = Boolean(meta.characterBook);
    const defaultWorldName =
        meta.embeddedWorldName ||
        meta.linkedWorldName ||
        (hasCharacterBook ? `${meta.name || fallbackName} 的世界书` : '');
    return {
        hasCharacterBook,
        characterBook: meta.characterBook,
        bookEntryCount: meta.bookEntryCount,
        linkedWorldName: meta.linkedWorldName,
        originalWorldName: defaultWorldName,
        targetWorldName: defaultWorldName,
        importWorldBook: hasCharacterBook,
        embeddedTags: meta.embeddedTags,
        selectedTags: new Set(),
    };
}

async function inspectFile(file) {
    const ext = (file.name.match(/\.(\w+)$/)?.[1] ?? '').toLowerCase();
    const id = `imp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    const stem = stripExt(file.name);

    if (['png', 'charx', 'yaml', 'yml'].includes(ext)) {
        const meta = ext === 'png' ? await extractPngCardMeta(file) : extractCardMetaFromJson(null);
        const cardName = meta.name || stem;
        const details = [];
        details.push(ext === 'png' ? (meta.name ? 'PNG 角色卡' : 'PNG 角色卡') : `${ext.toUpperCase()} 角色卡`);
        if (meta.bookEntryCount > 0) details.push(`内嵌世界书 ${meta.bookEntryCount} 条`);
        if (meta.embeddedTags.length > 0) details.push(`自带 ${meta.embeddedTags.length} 个标签`);

        const item = {
            id,
            file,
            ext,
            type: 'character',
            json: null,
            presetApi: null,
            originalName: cardName,
            targetName: cardName,
            detail: details.join(' · '),
            action: 'import', // import | overwrite | skip
            status: 'pending', // pending | running | ok | error
            message: '',
            ...buildCharacterFields(meta, stem),
        };
        applyTagModeToItem(item, globalTagMode);
        return item;
    }

    if (ext === 'json') {
        try {
            const text = await file.text();
            const json = JSON.parse(text);
            const info = classifyJsonObject(json, file.name);
            const charFields =
                info.type === 'character' ? buildCharacterFields(info.cardMeta, info.name || stem) : {};
            const item = {
                id,
                file,
                ext,
                type: info.type,
                json,
                presetApi: info.presetApi,
                originalName: info.name,
                targetName: info.name,
                detail: info.detail,
                action: info.type === 'unknown' ? 'skip' : 'import',
                status: 'pending',
                message: '',
                ...charFields,
            };
            if (item.type === 'character') applyTagModeToItem(item, globalTagMode);
            return item;
        } catch (err) {
            return {
                id,
                file,
                ext,
                type: 'unknown',
                json: null,
                presetApi: null,
                originalName: stem,
                targetName: stem,
                detail: `JSON 解析失败：${err.message}`,
                action: 'skip',
                status: 'pending',
                message: '',
            };
        }
    }

    return {
        id,
        file,
        ext,
        type: 'unknown',
        json: null,
        presetApi: null,
        originalName: stem,
        targetName: stem,
        detail: `不支持的文件后缀 .${ext || '?'}`,
        action: 'skip',
        status: 'pending',
        message: '',
    };
}

/* ------------------------------------------------------------------ */
/* 同名提示检测（UI 主题严格按酒馆原生机制同名阻断，其余资源为软提示）     */
/* ------------------------------------------------------------------ */

async function withHydratedUserSettingsPanel(fn) {
    const hasSelect = document.getElementById('themes') instanceof HTMLSelectElement;
    const hasInput = document.getElementById('ui_preset_import_file') instanceof HTMLInputElement;
    const runtimeMgr = globalThis.__TAURITAVERN_PANEL_RUNTIME__;
    const panel = document.getElementById('user-settings-block');
    const slotId = panel?.dataset?.ttRuntimeSlotId || 'panel:user-settings-block';
    let hydratedTemp = false;

    if ((!hasSelect || !hasInput) && runtimeMgr && slotId) {
        try {
            runtimeMgr.setVisible?.(slotId, true);
            runtimeMgr.reconcile?.();
            hydratedTemp = true;
        } catch {
            /* 忽略 */
        }
    }

    try {
        return await fn();
    } finally {
        if (hydratedTemp && runtimeMgr && slotId && !panel?.classList?.contains('st-ws-hosted')) {
            try {
                runtimeMgr.setVisible?.(slotId, false);
                runtimeMgr.reconcile?.();
            } catch {
                /* 忽略 */
            }
        }
    }
}

function readNativeThemeNames() {
    const names = [];
    const sel = document.getElementById('themes');
    if (sel instanceof HTMLSelectElement) {
        for (const opt of sel.options) {
            const v = String(opt.value ?? '').trim();
            if (v) names.push(v);
        }
    }
    if (names.length === 0) {
        const cur = String(getCtx()?.powerUserSettings?.theme ?? '').trim();
        if (cur) names.push(cur);
    }
    return names;
}

async function collectExistingNames() {
    const ctx = getCtx();
    const sets = {
        character: new Map(), // lowerName -> character obj
        worldinfo: new Set(), // lowerName
        worldList: [], // 原始世界书名列表（供 datalist 自动补全）
        preset: new Set(),
        regex: new Set(),
        quickreply: new Set(),
        theme: new Set(), // lowerName（同步酒馆 #themes 列表）
    };

    for (const ch of ctx?.characters ?? []) {
        if (!ch) continue;
        if (ch.name) sets.character.set(ch.name.trim().toLowerCase(), ch);
        if (ch.avatar) sets.character.set(stripExt(ch.avatar).toLowerCase(), ch);
    }

    try {
        const wiMod = await import('/scripts/world-info.js');
        const names = Array.isArray(wiMod.world_names) ? wiMod.world_names : [];
        sets.worldList = [...names];
        for (const n of names) {
            if (n) sets.worldinfo.add(String(n).trim().toLowerCase());
        }
    } catch {
        const names = ctx?.getWorldInfoNames?.() ?? [];
        sets.worldList = [...names];
        for (const n of names) {
            if (n) sets.worldinfo.add(String(n).trim().toLowerCase());
        }
    }

    try {
        const pmMod = await import('/scripts/preset-manager.js');
        for (const api of new Set(['openai', ctx?.mainApi].filter(Boolean))) {
            const pm = pmMod.getPresetManager?.(api);
            const list = pm?.getPresetList?.();
            const names = Array.isArray(list?.preset_names)
                ? list.preset_names
                : list?.preset_names && typeof list.preset_names === 'object'
                  ? Object.keys(list.preset_names)
                  : [];
            for (const n of names) {
                if (n) sets.preset.add(String(n).trim().toLowerCase());
            }
        }
    } catch {
        /* 忽略 */
    }

    for (const r of ctx?.extensionSettings?.regex ?? []) {
        if (r?.scriptName) sets.regex.add(String(r.scriptName).trim().toLowerCase());
    }

    try {
        const qrMod = await import('/scripts/extensions/quick-reply/src/QuickReplySet.js');
        for (const s of qrMod.QuickReplySet?.list ?? []) {
            if (s?.name) sets.quickreply.add(String(s.name).trim().toLowerCase());
        }
    } catch {
        /* 忽略 */
    }

    try {
        await withHydratedUserSettingsPanel(() => {
            for (const n of readNativeThemeNames()) {
                sets.theme.add(n.toLowerCase());
            }
        });
    } catch {
        /* 忽略 */
    }

    return sets;
}

function evaluateConflicts() {
    if (!existingCache) return;
    const batchSeen = new Map(); // `${type}:${lower}` -> count（仅统计待导入项）

    for (const item of queue) {
        if (item.status === 'ok' || item.status === 'running' || item.action === 'skip' || item.type === 'unknown') {
            item.conflict = null;
            continue;
        }
        const key = `${item.type}:${item.targetName.trim().toLowerCase()}`;
        batchSeen.set(key, (batchSeen.get(key) ?? 0) + 1);
    }

    for (const item of queue) {
        // 关键修复：已成功导入或导入中的项绝不再参与冲突检测！
        if (item.status === 'ok' || item.status === 'running' || item.action === 'skip' || item.type === 'unknown') {
            item.conflict = null;
            continue;
        }

        const clean = item.targetName.trim();
        const lower = clean.toLowerCase();
        if (!clean) {
            item.conflict = { kind: 'empty', blocking: true, reason: '导入名称不能为空' };
            continue;
        }

        const dupInBatch = (batchSeen.get(`${item.type}:${lower}`) ?? 0) > 1;
        let existsInST = false;
        let existingChar = null;

        if (item.type === 'character') {
            existingChar = existingCache.character.get(lower) ?? null;
            existsInST = !!existingChar;
        } else if (existingCache[item.type]?.has(lower)) {
            existsInST = true;
        }

        if (dupInBatch) {
            const isTheme = item.type === 'theme';
            item.conflict = {
                kind: 'batch',
                blocking: isTheme,
                reason: isTheme
                    ? `队列中存在同名 UI 主题「${clean}」· 按原生机制拒绝同名导入，请改名、点「自动改名」或跳过`
                    : item.type === 'character'
                      ? '队列中存在同名角色卡（直接导入将由酒馆自动编号，也可手动改名）'
                      : '与本次队列中另一项同名（可点「自动改名」避免互相覆盖）',
            };
        } else if (existsInST) {
            const isTheme = item.type === 'theme';
            item.conflict = {
                kind: 'existing',
                blocking: isTheme,
                reason: isTheme
                    ? `已存在同名 UI 主题「${clean}」· 按酒馆原生机制拒绝同名导入，请改名、点「自动改名」或跳过`
                    : item.type === 'character'
                      ? `库中已有「${clean}」· 可直接导入（酒馆自动编号保留两份），也可改名或覆盖原卡`
                      : `库中已有同名${TYPE_META[item.type].label}「${clean}」· 直接导入将覆盖原项，或点自动改名保留两份`,
                existingChar,
            };
        } else {
            item.conflict = null;
        }
    }
}

function makeUniqueName(item) {
    const base = item.targetName.trim() || stripExt(item.file.name) || '未命名';
    const cleanBase = base.replace(/\s*\(\d+\)$/, '');
    const occupied = new Set();
    if (item.type === 'character') {
        for (const k of existingCache?.character?.keys() ?? []) occupied.add(k);
    } else {
        for (const k of existingCache?.[item.type] ?? []) occupied.add(k);
    }
    for (const other of queue) {
        if (other.id !== item.id && other.status !== 'ok' && other.type === item.type) {
            occupied.add(other.targetName.trim().toLowerCase());
        }
    }
    for (let n = 2; n < 100000; n++) {
        const candidate = `${cleanBase} (${n})`;
        if (!occupied.has(candidate.toLowerCase())) return candidate;
    }
    return `${cleanBase}_${Date.now().toString(36)}`;
}

function makeUniqueWorldName(baseName) {
    const base = String(baseName ?? '').trim() || '新世界书';
    const cleanBase = base.replace(/\s*\(\d+\)$/, '');
    const occupied = new Set(existingCache?.worldinfo ?? []);
    for (const other of queue) {
        if (other.status !== 'ok' && other.type === 'character' && other.importWorldBook) {
            const w = String(other.targetWorldName ?? '').trim().toLowerCase();
            if (w) occupied.add(w);
        }
    }
    for (let n = 2; n < 100000; n++) {
        const candidate = `${cleanBase} (${n})`;
        if (!occupied.has(candidate.toLowerCase())) return candidate;
    }
    return `${cleanBase}_${Date.now().toString(36)}`;
}

/**
 * 批量自动重命名队列中所有同名冲突项（O(N) 哈希查重，支持单次数百至数千张同名卡压测导入）。
 * 同时处理：1) 与酒馆现有库重名；2) 同批次队列内重名；3) 勾选导入的内嵌世界书重名。
 */
function batchAutoRenameConflicts() {
    if (!existingCache) return { renamedItems: 0, renamedWorlds: 0 };

    const occupiedByType = new Map();
    const getOccupied = type => {
        if (!occupiedByType.has(type)) {
            const s = new Set();
            if (type === 'character') {
                for (const k of existingCache.character?.keys() ?? []) s.add(k);
            } else {
                for (const k of existingCache[type] ?? []) s.add(k);
            }
            occupiedByType.set(type, s);
        }
        return occupiedByType.get(type);
    };

    const occupiedWorlds = new Set(existingCache.worldinfo ?? []);
    const nextIdxByKey = new Map();
    const nextWorldIdxByBase = new Map();

    const allocName = (type, rawBase) => {
        const occupied = getOccupied(type);
        const cleanBase = String(rawBase ?? '').trim().replace(/\s*\(\d+\)$/, '') || '未命名';
        const key = `${type}:${cleanBase.toLowerCase()}`;
        let n = nextIdxByKey.get(key) ?? 2;
        while (n < 100000) {
            const candidate = `${cleanBase} (${n})`;
            const lower = candidate.toLowerCase();
            n += 1;
            if (!occupied.has(lower)) {
                occupied.add(lower);
                nextIdxByKey.set(key, n);
                return candidate;
            }
        }
        const fallback = `${cleanBase}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
        occupied.add(fallback.toLowerCase());
        return fallback;
    };

    const allocWorldName = rawBase => {
        const cleanBase = String(rawBase ?? '').trim().replace(/\s*\(\d+\)$/, '') || '新世界书';
        const key = cleanBase.toLowerCase();
        let n = nextWorldIdxByBase.get(key) ?? 2;
        while (n < 100000) {
            const candidate = `${cleanBase} (${n})`;
            const lower = candidate.toLowerCase();
            n += 1;
            if (!occupiedWorlds.has(lower)) {
                occupiedWorlds.add(lower);
                nextWorldIdxByBase.set(key, n);
                return candidate;
            }
        }
        const fallback = `${cleanBase}_${Date.now().toString(36)}`;
        occupiedWorlds.add(fallback.toLowerCase());
        return fallback;
    };

    let renamedItems = 0;
    let renamedWorlds = 0;

    for (const item of queue) {
        if (item.status === 'ok' || item.status === 'running' || item.action === 'skip' || item.type === 'unknown') {
            continue;
        }
        const occupied = getOccupied(item.type);
        const curName = item.targetName.trim() || stripExt(item.file.name) || '未命名';
        const curLower = curName.toLowerCase();

        if (!item.targetName.trim() || occupied.has(curLower)) {
            item.targetName = allocName(item.type, curName);
            if (item.action === 'overwrite') item.action = 'import';
            renamedItems += 1;
        } else {
            occupied.add(curLower);
        }

        if (item.type === 'character' && item.hasCharacterBook && item.importWorldBook) {
            const curWorld = String(item.targetWorldName ?? '').trim() || `${item.targetName} 的世界书`;
            const wLower = curWorld.toLowerCase();
            if (occupiedWorlds.has(wLower)) {
                item.targetWorldName = allocWorldName(curWorld);
                renamedWorlds += 1;
            } else {
                occupiedWorlds.add(wLower);
            }
        }
    }

    evaluateConflicts();
    return { renamedItems, renamedWorlds };
}

/* ------------------------------------------------------------------ */
/* 为已导入角色卡绑定指定标签列表（仅用户主动勾选的标签）                  */
/* ------------------------------------------------------------------ */

async function attachSelectedTagsToChar(avatarFile, tagNames) {
    if (!avatarFile || !Array.isArray(tagNames) || tagNames.length === 0) return 0;
    const ctx = getCtx();
    if (!ctx || !Array.isArray(ctx.tags)) return 0;

    const tagsMod = await import('/scripts/tags.js');
    const tagObjs = [];
    let createdAny = false;

    for (const rawName of tagNames) {
        const name = String(rawName ?? '').trim();
        if (!name) continue;
        let tagObj = ctx.tags.find(t => t?.name?.toLowerCase() === name.toLowerCase());
        if (!tagObj) {
            tagObj = {
                id: typeof ctx.uuidv4 === 'function' ? ctx.uuidv4() : `tag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                name,
                folder_type: 'NONE',
                filter_state: 'UNDEFINED',
                sort_order: Math.max(0, ...ctx.tags.map(t => Number(t?.sort_order) || 0)) + 1,
                is_hidden_on_character_card: false,
                color: '',
                color2: '',
                create_date: Date.now(),
            };
            ctx.tags.push(tagObj);
            createdAny = true;
        }
        tagObjs.push(tagObj);
    }

    if (tagObjs.length > 0) {
        if (typeof tagsMod.addTagsToEntity === 'function') {
            tagsMod.addTagsToEntity(tagObjs, avatarFile);
        } else {
            ctx.tagMap = ctx.tagMap || {};
            const cur = Array.isArray(ctx.tagMap[avatarFile]) ? ctx.tagMap[avatarFile] : [];
            for (const t of tagObjs) {
                if (!cur.includes(t.id)) cur.push(t.id);
            }
            ctx.tagMap[avatarFile] = cur;
        }
        ctx.saveSettingsDebounced?.();
    } else if (createdAny) {
        ctx.saveSettingsDebounced?.();
    }

    return tagObjs.length;
}

/* ------------------------------------------------------------------ */
/* 执行导入到酒馆原生后端/存储                                          */
/* ------------------------------------------------------------------ */

async function importOneItem(item) {
    const ctx = getCtx();
    const targetName = item.targetName.trim();
    const isOverwrite = item.action === 'overwrite';

    if (item.type === 'character') {
        const headers = ctx.getRequestHeaders({ omitContentType: true });
        let uploadFile = item.file;
        const format = item.ext;
        const desiredWorldName = String(item.targetWorldName ?? '').trim();

        if (format === 'json' && item.json) {
            const cloned = structuredClone(item.json);
            if (cloned.data && typeof cloned.data === 'object') {
                cloned.data.name = targetName;
                if (!item.hasCharacterBook && desiredWorldName !== item.originalWorldName) {
                    cloned.data.extensions = cloned.data.extensions || {};
                    cloned.data.extensions.world = desiredWorldName;
                }
            }
            cloned.name = targetName;
            uploadFile = new File([JSON.stringify(cloned, null, 2)], `${targetName}.json`, {
                type: 'application/json',
            });
        }

        const formData = new FormData();
        formData.append('avatar', uploadFile);
        formData.append('file_type', format);
        formData.append('user_name', ctx.name1 ?? 'User');

        if (isOverwrite && item.conflict?.existingChar?.avatar) {
            formData.append('preserved_name', item.conflict.existingChar.avatar);
        }

        const res = await fetch('/api/characters/import', {
            method: 'POST',
            headers,
            body: formData,
            cache: 'no-cache',
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        if (data?.error || !data?.file_name) throw new Error(String(data?.error || '后端未返回角色文件名'));

        let finalAvatar = `${data.file_name}.png`;

        // 1. 改名：非 JSON 角色卡若修改了名称，同步重命名角色名与文件名（覆盖模式保留原文件名）
        if (format !== 'json' && targetName !== item.originalName) {
            if (!isOverwrite) {
                try {
                    const renRes = await fetch('/api/characters/rename', {
                        method: 'POST',
                        headers: ctx.getRequestHeaders(),
                        body: JSON.stringify({
                            avatar_url: finalAvatar,
                            new_name: targetName,
                        }),
                    });
                    if (renRes.ok) {
                        const renData = await renRes.json();
                        if (renData?.avatar) finalAvatar = renData.avatar;
                    } else {
                        throw new Error('rename fallback');
                    }
                } catch {
                    await fetch('/api/characters/merge-attributes', {
                        method: 'POST',
                        headers: ctx.getRequestHeaders(),
                        body: JSON.stringify({
                            avatar: finalAvatar,
                            name: targetName,
                            data: { name: targetName },
                        }),
                    });
                }
            } else {
                await fetch('/api/characters/merge-attributes', {
                    method: 'POST',
                    headers: ctx.getRequestHeaders(),
                    body: JSON.stringify({
                        avatar: finalAvatar,
                        name: targetName,
                        data: { name: targetName },
                    }),
                });
            }
        }

        await ctx.getCharacters?.();
        const importedChar = (ctx.characters ?? []).find(c => c?.avatar === finalAvatar);
        if (existingCache?.character) {
            existingCache.character.set(targetName.toLowerCase(), importedChar || { avatar: finalAvatar, name: targetName });
            existingCache.character.set(stripExt(finalAvatar).toLowerCase(), importedChar || { avatar: finalAvatar, name: targetName });
        }
        const notes = [];

        // 2. 世界书处理（提取并绑定内嵌世界书，或修改绑定的世界书名称）
        const embeddedBook = item.characterBook || importedChar?.data?.character_book || null;
        const hasBook = getBookEntryCount(embeddedBook) > 0;

        if (hasBook && item.importWorldBook) {
            const wiMod = await import('/scripts/world-info.js');
            const finalWorldName = desiredWorldName || `${targetName} 的世界书`;
            const converted =
                typeof wiMod.convertCharacterBook === 'function'
                    ? wiMod.convertCharacterBook(embeddedBook)
                    : { entries: {} };
            await wiMod.saveWorldInfo(finalWorldName, converted, true);
            await wiMod.updateWorldInfoList?.();
            existingCache?.worldinfo?.add(finalWorldName.toLowerCase());

            await fetch('/api/characters/merge-attributes', {
                method: 'POST',
                headers: ctx.getRequestHeaders(),
                body: JSON.stringify({
                    avatar: finalAvatar,
                    data: { extensions: { world: finalWorldName } },
                }),
            });

            // 标记已提示过内嵌世界书，防止进聊天时酒馆原生重复弹窗要求导入
            try {
                const { accountStorage } = await import('/scripts/util/AccountStorage.js');
                accountStorage.setItem(`AlertWI_${finalAvatar}`, 'true');
            } catch {
                /* 忽略 */
            }
            notes.push(`世界书「${finalWorldName}」`);
        } else if (!hasBook && desiredWorldName !== item.originalWorldName) {
            await fetch('/api/characters/merge-attributes', {
                method: 'POST',
                headers: ctx.getRequestHeaders(),
                body: JSON.stringify({
                    avatar: finalAvatar,
                    data: { extensions: { world: desiredWorldName } },
                }),
            });
            if (desiredWorldName) notes.push(`绑定「${desiredWorldName}」`);
        } else if (hasBook && !item.importWorldBook) {
            try {
                const { accountStorage } = await import('/scripts/util/AccountStorage.js');
                accountStorage.setItem(`AlertWI_${finalAvatar}`, 'true');
            } catch {
                /* 忽略 */
            }
        }

        // 3. 作者自带标签（默认不导入；仅导入用户明确勾选的标签）
        const wantedTags = [...(item.selectedTags ?? [])];
        if (wantedTags.length > 0) {
            const addedCount = await attachSelectedTagsToChar(finalAvatar, wantedTags);
            if (addedCount > 0) notes.push(`导入 ${addedCount} 个标签`);
        } else if ((item.embeddedTags?.length ?? 0) > 0) {
            notes.push('已跳过作者标签');
        }

        await ctx.getCharacters?.();
        return `已导入角色卡「${targetName}」${notes.length ? `（${notes.join(' · ')}）` : ''}`;
    }

    if (item.type === 'worldinfo') {
        const wiMod = await import('/scripts/world-info.js');
        const raw = item.json;
        if (raw && raw.entries && !Array.isArray(raw.entries) && typeof raw.entries === 'object') {
            await wiMod.saveWorldInfo(targetName, structuredClone(raw), true);
            await wiMod.updateWorldInfoList?.();
            return `已导入世界书「${targetName}」`;
        }
        const renamedFile = new File([JSON.stringify(raw)], `${targetName}.json`, { type: 'application/json' });
        await wiMod.importWorldInfo(renamedFile);
        await wiMod.updateWorldInfoList?.();
        return `已导入世界书「${targetName}」`;
    }

    if (item.type === 'preset') {
        const pmMod = await import('/scripts/preset-manager.js');
        const api = item.presetApi || 'openai';
        const pm = pmMod.getPresetManager(api) ?? pmMod.getPresetManager('openai');
        if (!pm) throw new Error('无法获取酒馆预设管理器');
        await pm.savePreset(targetName, structuredClone(item.json));
        return `已导入预设「${targetName}」`;
    }

    if (item.type === 'regex') {
        if (!Array.isArray(ctx.extensionSettings.regex)) ctx.extensionSettings.regex = [];
        const list = ctx.extensionSettings.regex;
        const items = Array.isArray(item.json) ? item.json : [item.json];

        for (let i = 0; i < items.length; i++) {
            const script = structuredClone(items[i]);
            const name = items.length === 1 ? targetName : String(script.scriptName || `${targetName} #${i + 1}`);
            script.scriptName = name;
            script.id = typeof ctx.uuidv4 === 'function' ? ctx.uuidv4() : `rx-${Date.now()}-${i}`;

            const existingIdx = list.findIndex(r => r?.scriptName?.toLowerCase() === name.toLowerCase());
            if (existingIdx >= 0 && isOverwrite) {
                list[existingIdx] = script;
            } else {
                list.push(script);
            }
        }
        ctx.saveSettingsDebounced?.();
        return `已导入正则「${targetName}」`;
    }

    if (item.type === 'quickreply') {
        const qrMod = await import('/scripts/extensions/quick-reply/src/QuickReplySet.js');
        const { QuickReplySet } = qrMod;
        const data = structuredClone(item.json);
        data.name = targetName;
        const newSet = QuickReplySet.from(data);

        const existingIdx = QuickReplySet.list.findIndex(s => s?.name?.toLowerCase() === targetName.toLowerCase());
        if (existingIdx >= 0 && isOverwrite) {
            QuickReplySet.list[existingIdx] = newSet;
        } else {
            QuickReplySet.list.push(newSet);
        }
        await newSet.save();
        return `已导入快速回复集「${targetName}」`;
    }

    if (item.type === 'theme') {
        if (!item.json || typeof item.json !== 'object' || Array.isArray(item.json)) {
            throw new Error('无效的 UI 主题 JSON');
        }
        const cloned = structuredClone(item.json);
        cloned.name = targetName;

        return await withHydratedUserSettingsPanel(async () => {
            const currentNames = readNativeThemeNames();
            if (currentNames.some(n => n.toLowerCase() === targetName.toLowerCase())) {
                throw new Error(`已存在同名 UI 主题「${targetName}」，按酒馆原生机制拒绝导入`);
            }

            const nativeInput = document.getElementById('ui_preset_import_file');
            if (nativeInput instanceof HTMLInputElement && typeof DataTransfer === 'function') {
                const themeFile = new File([JSON.stringify(cloned, null, 2)], `${targetName}.json`, {
                    type: 'application/json',
                });
                const dt = new DataTransfer();
                dt.items.add(themeFile);
                nativeInput.files = dt.files;
                nativeInput.dispatchEvent(new Event('change', { bubbles: true }));

                // 等待酒馆原生 importTheme 完成（power-user.js 在 finally 中置 input.value = null，并同步写入内存 themes 与 #themes）
                // 若主题含 @import 弹出原生确认框，弹窗打开期间不计超时
                let idleElapsed = 0;
                const stepMs = 80;
                while (idleElapsed < 15000) {
                    await new Promise(resolve => window.setTimeout(resolve, stepMs));
                    const hasNativeOption = readNativeThemeNames().some(n => n === targetName);
                    const inputCleared = !nativeInput.files || nativeInput.files.length === 0;
                    if (hasNativeOption && inputCleared) {
                        existingCache?.theme?.add(targetName.toLowerCase());
                        return `已导入 UI 主题「${targetName}」（可在用户设置中切换）`;
                    }
                    if (inputCleared) {
                        break;
                    }
                    if (!document.querySelector('dialog.popup[open]')) {
                        idleElapsed += stepMs;
                    }
                }

                if (readNativeThemeNames().some(n => n === targetName)) {
                    existingCache?.theme?.add(targetName.toLowerCase());
                    return `已导入 UI 主题「${targetName}」（可在用户设置中切换）`;
                }
                throw new Error(`UI 主题「${targetName}」被酒馆原生机制拒绝或已取消导入`);
            }

            // 兜底：若页面不存在 #ui_preset_import_file，直接调用原生 /api/themes/save 并写入 #themes
            const puMod = await import('/scripts/power-user.js');
            const payload =
                typeof puMod.getThemeObject === 'function'
                    ? (() => {
                          const base = puMod.getThemeObject(targetName);
                          for (const k of Object.keys(cloned)) {
                              if (Object.hasOwn(base, k)) base[k] = cloned[k];
                          }
                          base.name = targetName;
                          return base;
                      })()
                    : cloned;

            const res = await fetch('/api/themes/save', {
                method: 'POST',
                headers: ctx.getRequestHeaders(),
                body: JSON.stringify(payload),
            });
            if (!res.ok) throw new Error(`保存主题失败（HTTP ${res.status}）`);

            const sel = document.getElementById('themes');
            if (sel instanceof HTMLSelectElement && ![...sel.options].some(o => o.value === targetName)) {
                const opt = document.createElement('option');
                opt.value = targetName;
                opt.textContent = targetName;
                sel.appendChild(opt);
            }
            existingCache?.theme?.add(targetName.toLowerCase());
            return `已导入 UI 主题「${targetName}」`;
        });
    }

    throw new Error('未识别的文件类型');
}

/* ------------------------------------------------------------------ */
/* UI 渲染                                                             */
/* ------------------------------------------------------------------ */

function syncWorldDatalist() {
    const dl = modal?.querySelector(`#${WORLD_DATALIST_ID}`);
    if (!dl) return;
    const list = existingCache?.worldList ?? [];
    dl.innerHTML = list.map(w => `<option value="${esc(w)}"></option>`).join('');
}

function updateFooterUI() {
    if (!modal) return;
    const summaryEl = modal.querySelector('.st-imp-summary');
    const footBtns = modal.querySelector('.st-imp-foot-btns');
    if (!summaryEl || !footBtns) return;

    const doneItems = queue.filter(i => i.status === 'ok');
    const errorItems = queue.filter(i => i.status === 'error');
    const pendingItems = queue.filter(i => i.status !== 'ok' && i.action !== 'skip' && i.type !== 'unknown');
    const skippedItems = queue.filter(i => i.status !== 'ok' && i.action === 'skip');
    const blockingItems = pendingItems.filter(i => i.conflict?.blocking);
    const blockingEmpty = blockingItems.filter(i => i.conflict?.kind === 'empty');
    const blockingConflict = blockingItems.filter(i => i.conflict?.kind !== 'empty');
    const noticeCount = pendingItems.filter(i => i.conflict && !i.conflict.blocking && i.action !== 'overwrite').length;

    if (queue.length === 0) {
        summaryEl.textContent = '支持拖入或选择单个 / 多个文件';
        footBtns.innerHTML = `
            <button type="button" class="st-btn st-btn-ghost" data-act="close">关闭</button>
            <button type="button" class="st-btn st-btn-primary" data-act="confirm" disabled>确认导入</button>`;
        return;
    }

    // 全部待导入项均已完成
    if (!importing && pendingItems.length === 0 && doneItems.length > 0) {
        summaryEl.textContent = `导入完成：成功 ${doneItems.length} 项${skippedItems.length ? `，已跳过 ${skippedItems.length} 项` : ''}`;
        footBtns.innerHTML = `
            <button type="button" class="st-btn st-btn-ghost" data-act="clear-queue">清空并继续添加</button>
            <button type="button" class="st-btn st-btn-primary" data-act="close">完成并关闭</button>`;
        return;
    }

    if (importing) {
        summaryEl.textContent = `正在导入中（已完成 ${doneItems.length} / ${doneItems.length + pendingItems.length}）…`;
    } else if (blockingItems.length > 0) {
        const reasons = [];
        if (blockingConflict.length > 0) reasons.push(`${blockingConflict.length} 项同名冲突（拒绝导入）`);
        if (blockingEmpty.length > 0) reasons.push(`${blockingEmpty.length} 项名称为空`);
        summaryEl.textContent = `存在 ${reasons.join('、')}，请改名或跳过后再导入`;
    } else {
        const parts = [`准备导入 ${pendingItems.length} 项`];
        if (doneItems.length > 0) parts.push(`已完成 ${doneItems.length} 项`);
        if (errorItems.length > 0) parts.push(`失败 ${errorItems.length} 项`);
        if (noticeCount > 0) parts.push(`${noticeCount} 项有同名提示（可直接忽略导入）`);
        summaryEl.textContent = parts.join(' · ');
    }

    const disabled = importing || pendingItems.length === 0 || blockingItems.length > 0;
    const btnText = importing
        ? '正在导入…'
        : errorItems.length > 0 && pendingItems.length === errorItems.length
          ? `重试失败项（${errorItems.length}）`
          : `确认导入（${pendingItems.length}）`;

    footBtns.innerHTML = `
        <button type="button" class="st-btn st-btn-ghost" data-act="close"${importing ? ' disabled' : ''}>${doneItems.length > 0 ? '关闭' : '取消'}</button>
        <button type="button" class="st-btn st-btn-primary" data-act="confirm"${disabled ? ' disabled' : ''}>${esc(btnText)}</button>`;
}

function renderCharacterExtraHtml(item, existingTagSet) {
    if (item.type !== 'character' || item.status === 'ok') return '';
    const isSkipped = item.action === 'skip';
    const disabled = importing || isSkipped;

    // 1. 绑定世界书名编辑器
    const wName = String(item.targetWorldName ?? '');
    const worldExists = Boolean(wName.trim() && existingCache?.worldinfo?.has(wName.trim().toLowerCase()));
    let worldRowHtml = '';

    if (item.hasCharacterBook) {
        worldRowHtml = `
            <div class="st-imp-subrow">
                <label class="st-imp-chk">
                    <input type="checkbox" data-field="import-world" data-id="${item.id}"${item.importWorldBook ? ' checked' : ''}${disabled ? ' disabled' : ''}>
                    <span>导入内嵌世界书（${item.bookEntryCount} 条）并绑定</span>
                </label>
                <div class="st-imp-world-edit">
                    <label class="st-imp-rename-lab">世界书名</label>
                    <input type="text" class="st-imp-world-input" data-id="${item.id}" value="${esc(wName)}" placeholder="输入世界书名称…"${disabled || !item.importWorldBook ? ' disabled' : ''}>
                    ${
                        worldExists && item.importWorldBook && !disabled
                            ? `<span class="st-imp-world-note" title="世界书库中已有同名书，直接导入将覆盖，或点自动改名">同名将覆盖</span>
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="auto-rename-world" data-id="${item.id}">自动改名</button>`
                            : ''
                    }
                </div>
            </div>`;
    } else {
        worldRowHtml = `
            <div class="st-imp-rename-row">
                <label class="st-imp-rename-lab">绑定世界书</label>
                <input type="text" class="st-imp-world-input" list="${WORLD_DATALIST_ID}" data-id="${item.id}" value="${esc(wName)}" placeholder="留空不修改，或输入/选择已有世界书名…"${disabled ? ' disabled' : ''}>
            </div>`;
    }

    // 2. 作者自带标签勾选器
    const tags = Array.isArray(item.embeddedTags) ? item.embeddedTags : [];
    let tagsRowHtml = '';
    if (tags.length > 0) {
        const selected = item.selectedTags instanceof Set ? item.selectedTags : new Set();
        const checkedCount = selected.size;
        const allChecked = checkedCount === tags.length;
        const pills = tags
            .map(t => {
                const on = selected.has(t);
                const exists = existingTagSet.has(t.toLowerCase());
                return `
                    <button type="button" class="st-imp-tag-pill${on ? ' is-on' : ''}${exists ? ' is-known' : ''}" data-act="toggle-tag" data-id="${item.id}" data-tag-name="${esc(t)}"${disabled ? ' disabled' : ''} title="${exists ? '书架中已有此标签 · ' : ''}点击切换是否导入">
                        ${exists ? '<i class="st-imp-tag-dot" aria-hidden="true"></i>' : ''}
                        <span>${esc(t)}</span>
                        <i class="fa-solid ${on ? 'fa-check' : 'fa-plus'} st-imp-tag-ico"></i>
                    </button>`;
            })
            .join('');

        tagsRowHtml = `
            <div class="st-imp-tags-box">
                <div class="st-imp-tags-head">
                    <label class="st-imp-chk">
                        <input type="checkbox" data-field="toggle-all-tags" data-id="${item.id}"${allChecked ? ' checked' : ''}${disabled ? ' disabled' : ''}>
                        <span>导入作者自带标签（已选 ${checkedCount} / ${tags.length}，默认不导入）</span>
                    </label>
                    ${
                        checkedCount > 0
                            ? `<button type="button" class="st-imp-link-btn" data-act="clear-item-tags" data-id="${item.id}"${disabled ? ' disabled' : ''}>全不选</button>`
                            : ''
                    }
                </div>
                <div class="st-imp-tag-pills">${pills}</div>
            </div>`;
    }

    return worldRowHtml + tagsRowHtml;
}

function renderModal() {
    if (!modal) return;
    evaluateConflicts();
    syncWorldDatalist();

    const listEl = modal.querySelector('.st-imp-list');
    const urlPane = modal.querySelector('.st-imp-url-pane');
    const footEl = modal.querySelector('.st-imp-foot');

    for (const tabBtn of modal.querySelectorAll('[data-imp-tab]')) {
        tabBtn.classList.toggle('is-active', tabBtn.dataset.impTab === activeTab);
    }

    const isUrlTab = activeTab === 'url';
    listEl.hidden = isUrlTab;
    footEl.hidden = isUrlTab;
    urlPane.hidden = !isUrlTab;

    if (isUrlTab) {
        renderUrlLog();
        return;
    }

    if (queue.length === 0) {
        listEl.innerHTML = `
            <div class="st-imp-hero">
                <div class="st-imp-hero-ico"><i class="fa-solid fa-folder-open"></i></div>
                <div class="st-imp-hero-t">选择本地文件，或直接拖入此窗口</div>
                <div class="st-imp-hero-chips">
                    <span><i class="fa-solid fa-user-astronaut"></i> 角色卡 PNG / JSON / CHARX</span>
                    <span><i class="fa-solid fa-book-atlas"></i> 世界书 JSON</span>
                    <span><i class="fa-solid fa-sliders"></i> 预设 JSON</span>
                    <span><i class="fa-solid fa-code"></i> 正则 JSON</span>
                    <span><i class="fa-solid fa-bolt"></i> 快速回复 JSON</span>
                    <span><i class="fa-solid fa-palette"></i> UI 主题 JSON</span>
                </div>
                <div class="st-imp-hero-btns">
                    <button type="button" class="st-btn st-btn-primary st-imp-pick-main" data-act="pick-more">
                        <i class="fa-solid fa-folder-open"></i> 从资源管理器选择文件（支持多选）
                    </button>
                    <button type="button" class="st-btn st-btn-ghost" data-imp-tab="url">
                        <i class="fa-solid fa-link"></i> 从 URL 链接导入
                    </button>
                </div>
                <div class="st-imp-hero-hint">导入角色卡前可修改卡名、编辑绑定世界书名，并自由决定是否导入作者自带标签</div>
            </div>`;
        updateFooterUI();
        return;
    }

    const existingTagSet = getExistingTagLowerSet();
    const hasPendingTaggedChars = queue.some(
        i => i.status !== 'ok' && i.type === 'character' && (i.embeddedTags?.length ?? 0) > 0,
    );

    const pendingItems = queue.filter(i => i.status !== 'ok' && i.action !== 'skip' && i.type !== 'unknown');
    const conflictItemCount = pendingItems.filter(i => Boolean(i.conflict)).length;
    const conflictWorldCount = pendingItems.filter(
        i =>
            i.type === 'character' &&
            i.hasCharacterBook &&
            i.importWorldBook &&
            i.targetWorldName?.trim() &&
            existingCache?.worldinfo?.has(i.targetWorldName.trim().toLowerCase()),
    ).length;
    const totalRenameNeeded = conflictItemCount + conflictWorldCount;

    const batchRenameBar =
        pendingItems.length > 0
            ? `<div class="st-imp-batch-bar">
                   <label class="st-imp-chk" title="开启后，队列中及后续新拖入的所有同名项将自动按 (2)、(3)… 编号重命名，便于大批量重复导入测试">
                       <input type="checkbox" data-field="auto-rename-mode"${autoRenameConflicts ? ' checked' : ''}${importing ? ' disabled' : ''}>
                       <span>同名自动重命名（新增文件自动编号防冲突）</span>
                   </label>
                   <button type="button" class="st-btn ${totalRenameNeeded > 0 ? 'st-btn-primary' : 'st-btn-ghost'} st-btn-xs" data-act="batch-auto-rename"${importing || totalRenameNeeded === 0 ? ' disabled' : ''}>
                       <i class="fa-solid fa-wand-magic-sparkles"></i>
                       <span>${totalRenameNeeded > 0 ? `一键自动重命名 (${totalRenameNeeded})` : '当前无同名冲突'}</span>
                   </button>
               </div>`
            : '';

    const globalTagBar = hasPendingTaggedChars
        ? `<div class="st-imp-gtag-bar">
               <span class="st-imp-gtag-lab"><i class="fa-solid fa-tags"></i> 批量处理作者自带标签：</span>
               <div class="st-seg st-imp-gtag-seg">
                   <button type="button" data-gtag-mode="none" class="${globalTagMode === 'none' ? 'is-active' : ''}"${importing ? ' disabled' : ''}>不导入（推荐）</button>
                   <button type="button" data-gtag-mode="existing" class="${globalTagMode === 'existing' ? 'is-active' : ''}"${importing ? ' disabled' : ''}>仅库中已有</button>
                   <button type="button" data-gtag-mode="all" class="${globalTagMode === 'all' ? 'is-active' : ''}"${importing ? ' disabled' : ''}>全部导入</button>
               </div>
           </div>`
        : '';

    const rowsHtml = queue
        .map(item => {
            const meta = TYPE_META[item.type] ?? TYPE_META.unknown;
            const isDone = item.status === 'ok';
            const isSkipped = item.action === 'skip';
            const hasConflict = !!item.conflict && !isSkipped && !isDone;
            const willOverwrite = hasConflict && item.conflict.kind === 'existing' && item.action === 'overwrite';

            if (isDone) {
                return `
                    <div class="st-imp-row is-done" data-row-id="${item.id}">
                        <div class="st-imp-row-top">
                            <span class="st-imp-badge is-${meta.tone}"><i class="${meta.icon}"></i> ${meta.label}</span>
                            <span class="st-imp-file" title="${esc(item.file.name)}">${esc(item.targetName)}</span>
                            <span class="st-imp-state is-ok"><i class="fa-solid fa-circle-check"></i> ${esc(item.message || '已导入')}</span>
                            <button type="button" class="st-icon-btn st-imp-rm" data-act="remove" data-id="${item.id}" title="从列表移除"${importing ? ' disabled' : ''}>
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                    </div>`;
            }

            let statusHtml = '';
            if (item.status === 'running') {
                statusHtml = `<span class="st-imp-state is-run"><i class="fa-solid fa-spinner fa-spin"></i> 导入中</span>`;
            } else if (item.status === 'error') {
                statusHtml = `<span class="st-imp-state is-err"><i class="fa-solid fa-triangle-exclamation"></i> ${esc(item.message || '失败')}</span>`;
            } else if (isSkipped) {
                statusHtml = `<span class="st-imp-state is-skip">已跳过</span>`;
            } else if (item.conflict?.blocking) {
                const blockText = item.conflict.kind === 'empty' ? '名称为空' : '同名冲突';
                statusHtml = `<span class="st-imp-state is-err"><i class="fa-solid fa-circle-exclamation"></i> ${blockText}</span>`;
            } else if (willOverwrite) {
                statusHtml = `<span class="st-imp-state is-warn">将覆盖原项</span>`;
            } else if (hasConflict) {
                statusHtml = `<span class="st-imp-state is-notice"><i class="fa-solid fa-circle-info"></i> 同名提示</span>`;
            } else {
                statusHtml = `<span class="st-imp-state is-ready"><i class="fa-solid fa-circle-check"></i> 可导入</span>`;
            }

            const typeOptions =
                item.ext === 'json'
                    ? `<select class="st-imp-type-sel" data-id="${item.id}"${importing ? ' disabled' : ''}>
                           <option value="character"${item.type === 'character' ? ' selected' : ''}>角色卡</option>
                           <option value="worldinfo"${item.type === 'worldinfo' ? ' selected' : ''}>世界书</option>
                           <option value="preset"${item.type === 'preset' ? ' selected' : ''}>预设</option>
                           <option value="regex"${item.type === 'regex' ? ' selected' : ''}>正则</option>
                           <option value="quickreply"${item.type === 'quickreply' ? ' selected' : ''}>快速回复</option>
                           <option value="theme"${item.type === 'theme' ? ' selected' : ''}>UI 主题</option>
                           <option value="unknown"${item.type === 'unknown' ? ' selected' : ''}>未识别</option>
                       </select>`
                    : `<span class="st-imp-badge is-${meta.tone}"><i class="${meta.icon}"></i> ${meta.label}</span>`;

            const conflictBar =
                hasConflict && item.status !== 'running'
                    ? `<div class="st-imp-warnbar${item.conflict.blocking ? ' is-blocking' : ''}">
                           <span class="st-imp-warntxt">
                               <i class="fa-solid ${item.conflict.blocking ? 'fa-circle-exclamation' : 'fa-circle-info'}"></i>
                               ${esc(item.conflict.reason)}
                           </span>
                           <div class="st-imp-warnacts">
                               ${
                                   item.conflict.kind !== 'empty'
                                       ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="auto-rename" data-id="${item.id}">自动改名</button>`
                                       : ''
                               }
                               ${
                                   item.conflict.kind === 'existing' && item.type === 'character'
                                       ? `<button type="button" class="st-btn ${willOverwrite ? 'st-btn-danger' : 'st-btn-ghost'} st-btn-xs" data-act="toggle-overwrite" data-id="${item.id}">
                                              ${willOverwrite ? '取消覆盖' : '覆盖原卡'}
                                          </button>`
                                       : ''
                               }
                               <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-skip" data-id="${item.id}">跳过</button>
                           </div>
                       </div>`
                    : '';

            const nameLab = item.type === 'character' ? '角色卡名' : item.type === 'theme' ? '主题名称' : '导入名称';

            return `
                <div class="st-imp-row${hasConflict && item.conflict.blocking ? ' is-conflict' : ''}${isSkipped ? ' is-skipped' : ''}" data-row-id="${item.id}">
                    <div class="st-imp-row-main">
                        <div class="st-imp-row-top">
                            ${typeOptions}
                            <span class="st-imp-file" title="${esc(item.file.name)}">${esc(item.file.name)}</span>
                            <span class="st-imp-detail">${esc(item.detail)}</span>
                            ${statusHtml}
                            <button type="button" class="st-icon-btn st-imp-rm" data-act="remove" data-id="${item.id}" title="移出队列"${importing ? ' disabled' : ''}>
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        <div class="st-imp-rename-row">
                            <label class="st-imp-rename-lab">${nameLab}</label>
                            <input type="text" class="st-imp-name-input" data-id="${item.id}" value="${esc(item.targetName)}" placeholder="输入名称…"${importing || isSkipped ? ' disabled' : ''}>
                            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-skip" data-id="${item.id}"${importing ? ' disabled' : ''}>
                                ${isSkipped ? '恢复导入' : '跳过'}
                            </button>
                        </div>
                        ${renderCharacterExtraHtml(item, existingTagSet)}
                        ${conflictBar}
                    </div>
                </div>`;
        })
        .join('');

    listEl.innerHTML = batchRenameBar + globalTagBar + rowsHtml;
    updateFooterUI();
}

function renderUrlLog() {
    const logEl = modal?.querySelector('.st-imp-url-log');
    const runBtn = modal?.querySelector('[data-act="run-url"]');
    const skipChk = modal?.querySelector('.st-imp-url-skip-tags');
    if (skipChk) skipChk.checked = urlSkipAuthorTags;

    if (runBtn) {
        runBtn.disabled = urlBusy;
        runBtn.innerHTML = urlBusy
            ? '<i class="fa-solid fa-spinner fa-spin"></i> 正在拉取导入…'
            : '<i class="fa-solid fa-cloud-arrow-down"></i> 开始从 URL 导入';
    }
    if (!logEl) return;
    if (urlLog.length === 0) {
        logEl.innerHTML = '';
        return;
    }
    logEl.innerHTML = urlLog
        .map(
            r => `
            <div class="st-imp-ulog-row is-${r.status}">
                <span class="st-imp-ulog-url" title="${esc(r.url)}">${esc(r.url)}</span>
                <span class="st-imp-ulog-msg">${esc(r.message)}</span>
            </div>`,
        )
        .join('');
}

async function runUrlImport() {
    if (urlBusy || !modal) return;
    const ta = modal.querySelector('.st-imp-url-input');
    const rawLines = String(ta?.value ?? '')
        .split(/\r?\n/)
        .map(s => s.trim())
        .filter(Boolean);
    if (rawLines.length === 0) return;

    urlBusy = true;
    urlLog = rawLines.map(url => ({ url, status: 'run', message: '正在请求酒馆导入…' }));
    renderUrlLog();

    const ctx = getCtx();
    let prevTagSetting;
    let restoredSetting = false;

    try {
        if (urlSkipAuthorTags && ctx?.powerUserSettings) {
            const tagsMod = await import('/scripts/tags.js');
            prevTagSetting = ctx.powerUserSettings.tag_import_setting;
            if (tagsMod.tag_import_setting?.NONE !== undefined) {
                ctx.powerUserSettings.tag_import_setting = tagsMod.tag_import_setting.NONE;
            }
        }

        const utilsMod = await import('/scripts/utils.js');
        const importUrlFn = utilsMod.importFromExternalUrl ?? ctx?.importFromExternalUrl;
        if (typeof importUrlFn !== 'function') {
            throw new Error('当前酒馆版本不支持 importFromExternalUrl');
        }

        let anyOk = false;
        for (let i = 0; i < rawLines.length; i++) {
            try {
                await importUrlFn(rawLines[i]);
                urlLog[i].status = 'ok';
                urlLog[i].message = '已提交酒馆导入完成';
                anyOk = true;
            } catch (err) {
                urlLog[i].status = 'err';
                urlLog[i].message = err?.message || '导入失败';
            }
            renderUrlLog();
        }

        if (anyOk) {
            await ctx?.getCharacters?.();
            onImportedCb?.();
        }
    } catch (err) {
        urlLog = rawLines.map(url => ({ url, status: 'err', message: err?.message || '导入失败' }));
    } finally {
        if (urlSkipAuthorTags && ctx?.powerUserSettings && prevTagSetting !== undefined && !restoredSetting) {
            ctx.powerUserSettings.tag_import_setting = prevTagSetting;
            restoredSetting = true;
        }
        urlBusy = false;
        renderUrlLog();
    }
}

async function addFiles(fileList) {
    const files = [...(fileList ?? [])];
    if (files.length === 0) return;

    // 若队列里全是上一批已完成项，新加文件时自动清掉旧完成项，保持界面干净
    if (queue.length > 0 && queue.every(i => i.status === 'ok')) {
        queue = [];
    }

    activeTab = 'local';
    existingCache = await collectExistingNames();
    const parsed = await Promise.all(files.map(inspectFile));
    queue.push(...parsed);
    if (autoRenameConflicts) {
        evaluateConflicts();
        batchAutoRenameConflicts();
    }
    openModal();
    renderModal();
}

async function runImportQueue() {
    if (importing) return;
    evaluateConflicts();

    const targets = queue.filter(i => i.action !== 'skip' && i.type !== 'unknown' && i.status !== 'ok');
    if (targets.length === 0) return;
    if (targets.some(i => i.conflict?.blocking)) {
        renderModal();
        return;
    }

    importing = true;
    renderModal();

    let okCount = 0;
    for (const item of targets) {
        item.status = 'running';
        item.message = '';
        renderModal();
        try {
            item.message = await importOneItem(item);
            item.status = 'ok';
            item.conflict = null;
            okCount += 1;
        } catch (err) {
            log('导入失败:', item.file.name, err);
            item.status = 'error';
            item.message = err?.message || '导入失败';
        }
        renderModal();
    }

    existingCache = await collectExistingNames();
    importing = false;
    renderModal();

    if (okCount > 0) {
        onImportedCb?.();
    }
}

export function openImporter({ tab = 'local' } = {}) {
    activeTab = tab === 'url' ? 'url' : 'local';
    queue = [];
    urlLog = [];
    void collectExistingNames().then(sets => {
        existingCache = sets;
        openModal();
        renderModal();
    });
}

function openModal() {
    if (!modal) return;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    syncModalOpenClass();
}

export function closeImporter() {
    if (!modal || importing) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    syncModalOpenClass();
    queue = [];
}

export function isImporterOpen() {
    return !!modal?.classList.contains('is-open');
}

/* ------------------------------------------------------------------ */
/* 全局拖拽监听（严格隔离书架内部卡片拖拽，仅响应外部文件拖入）           */
/* ------------------------------------------------------------------ */

const INTERNAL_DRAG_BODY_CLASSES = [
    'st-dragging-card',
    'st-dragging-tag',
    'st-dragging-wi-book',
    'st-dragging-wi-group',
];

const INTERNAL_DRAG_MIME_TYPES = [
    'application/x-st-char-idx',
    'application/x-st-char-avatars',
    'application/x-st-tag-ids',
    'application/x-st-wi-books',
    'application/x-st-wi-groups',
];

const INTERNAL_DROP_ZONE_SELECTOR = [
    '[data-drop-tag]',
    '[data-drop-fav]',
    '[data-drop-create-tag]',
    '[data-drop-tag-order]',
    '[data-drop-delete-chars]',
    '[data-drop-delete-tags]',
    '[data-idx]',
    '[data-drop-wi-group]',
    '[data-drop-wi-create-group]',
    '[data-drop-wi-global]',
    '[data-drop-wi-group-order]',
    '[data-drop-delete-wi]',
].join(', ');

function isInternalCardDrag(event) {
    if (INTERNAL_DRAG_BODY_CLASSES.some(cls => document.body.classList.contains(cls))) return true;
    const types = event.dataTransfer?.types;
    if (!types) return false;
    const list = [...types];
    return INTERNAL_DRAG_MIME_TYPES.some(mime => list.includes(mime));
}

function hasDraggedFiles(event) {
    if (isInternalCardDrag(event)) return false;
    const types = event.dataTransfer?.types;
    if (!types) return false;
    const list = [...types];
    if (!list.includes('Files')) return false;
    // 排除页面内图片/元素拖拽偶发携带 text/html 但无真实外部文件的情况
    const items = event.dataTransfer?.items;
    if (items && items.length > 0 && ![...items].some(it => it.kind === 'file')) {
        return false;
    }
    return true;
}

function onWindowDragEnter(event) {
    if (isInternalCardDrag(event) || !hasDraggedFiles(event)) return;
    event.preventDefault();
    dragDepth += 1;
    dropVeil?.classList.add('is-visible');
}

function onWindowDragOver(event) {
    if (isInternalCardDrag(event) || !hasDraggedFiles(event)) return;
    event.preventDefault();
    if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
}

function onWindowDragLeave(event) {
    if (isInternalCardDrag(event) || !hasDraggedFiles(event)) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (dragDepth === 0) dropVeil?.classList.remove('is-visible');
}

function onWindowDrop(event) {
    if (isInternalCardDrag(event)) {
        // 若落点不在插件内部合法投放区内，阻止事件继续落到酒馆原生导入器
        const inInternalDropZone = event.target?.closest?.(INTERNAL_DROP_ZONE_SELECTOR);
        if (!inInternalDropZone) {
            event.preventDefault();
            event.stopPropagation();
            for (const cls of INTERNAL_DRAG_BODY_CLASSES) {
                document.body.classList.remove(cls);
            }
        }
        return;
    }
    if (!hasDraggedFiles(event)) return;
    event.preventDefault();
    event.stopPropagation();
    dragDepth = 0;
    dropVeil?.classList.remove('is-visible');
    if (event.dataTransfer?.files?.length) {
        void addFiles(event.dataTransfer.files);
    }
}

export function mountImporter({ onImported } = {}) {
    if (modal || document.getElementById(MODAL_ID)) return;
    onImportedCb = onImported ?? null;

    dropVeil = document.createElement('div');
    dropVeil.id = DROP_ID;
    dropVeil.setAttribute('aria-hidden', 'true');
    dropVeil.innerHTML = `
        <div class="st-drop-box">
            <i class="fa-solid fa-file-arrow-up"></i>
            <div class="st-drop-t">松开鼠标导入文件</div>
            <div class="st-drop-s">自动识别角色卡（PNG / JSON / CHARX）、世界书、预设、正则、快速回复与 UI 主题，可自由改名及控制作者标签</div>
        </div>`;
    document.body.appendChild(dropVeil);

    modal = document.createElement('div');
    modal.id = MODAL_ID;
    modal.setAttribute('aria-hidden', 'true');
    modal.innerHTML = `
        <div class="st-imp-card" role="dialog" aria-label="导入中心">
            <header class="st-imp-head">
                <div class="st-imp-title-wrap">
                    <i class="fa-solid fa-file-arrow-up"></i>
                    <h3>导入中心</h3>
                </div>
                <div class="st-seg st-imp-tabs">
                    <button type="button" data-imp-tab="local" class="is-active"><i class="fa-solid fa-folder-open"></i> 本地文件</button>
                    <button type="button" data-imp-tab="url"><i class="fa-solid fa-link"></i> URL 链接</button>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs st-imp-pick-btn" data-act="pick-more">
                    <i class="fa-solid fa-plus"></i> 选择文件
                </button>
                <button type="button" class="st-icon-btn st-imp-close" data-act="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-imp-list"></div>
            <div class="st-imp-url-pane" hidden>
                <div class="st-imp-url-box">
                    <div class="st-imp-url-title">从外部链接 / 角色卡 UUID 导入</div>
                    <p class="st-imp-url-desc">支持 Chub / CharacterAI / Pygmalion / GitHub Raw / PNG 或 JSON 直链（角色卡与世界书均自动识别）。可粘贴多行链接批量导入。</p>
                    <textarea class="st-imp-url-input" rows="4" placeholder="粘贴一个或多个 URL（每行一个）&#10;例如：https://chub.ai/characters/... 或 https://.../card.png" spellcheck="false"></textarea>
                    <label class="st-imp-chk st-imp-url-opt">
                        <input type="checkbox" class="st-imp-url-skip-tags" checked>
                        <span>跳过作者自带标签（取消勾选则按酒馆原设置询问或导入）</span>
                    </label>
                    <div class="st-imp-url-bar">
                        <span class="st-imp-url-note">由酒馆服务端直接拉取解析，与原生 URL 导入完全一致</span>
                        <button type="button" class="st-btn st-btn-primary" data-act="run-url">
                            <i class="fa-solid fa-cloud-arrow-down"></i> 开始从 URL 导入
                        </button>
                    </div>
                </div>
                <div class="st-imp-url-log"></div>
            </div>
            <footer class="st-imp-foot">
                <span class="st-imp-summary"></span>
                <div class="st-imp-foot-btns">
                    <button type="button" class="st-btn st-btn-ghost" data-act="close">取消</button>
                    <button type="button" class="st-btn st-btn-primary" data-act="confirm" disabled>确认导入</button>
                </div>
            </footer>
            <input type="file" class="st-imp-file-input" multiple accept=".png,.json,.yaml,.yml,.charx" hidden>
            <datalist id="${WORLD_DATALIST_ID}"></datalist>
        </div>`;
    document.body.appendChild(modal);

    fileInput = modal.querySelector('.st-imp-file-input');
    fileInput.addEventListener('change', () => {
        if (fileInput.files?.length) void addFiles(fileInput.files);
        fileInput.value = '';
    });

    modal.addEventListener('click', event => {
        if (event.target === modal) {
            closeImporter();
            return;
        }
        const tabBtn = event.target.closest('[data-imp-tab]');
        if (tabBtn) {
            activeTab = tabBtn.dataset.impTab;
            renderModal();
            if (activeTab === 'url') modal.querySelector('.st-imp-url-input')?.focus();
            return;
        }
        const gtagBtn = event.target.closest('[data-gtag-mode]');
        if (gtagBtn && !importing) {
            globalTagMode = gtagBtn.dataset.gtagMode;
            for (const item of queue) applyTagModeToItem(item, globalTagMode);
            renderModal();
            return;
        }

        const el = event.target.closest('[data-act]');
        if (!el) return;
        const act = el.dataset.act;
        const id = el.dataset.id;

        if (act === 'close') return closeImporter();
        if (act === 'pick-more') return fileInput.click();
        if (act === 'confirm') return void runImportQueue();
        if (act === 'run-url') return void runUrlImport();
        if (act === 'clear-queue') {
            if (!importing) {
                queue = [];
                renderModal();
            }
            return;
        }
        if (act === 'batch-auto-rename') {
            if (!importing) {
                evaluateConflicts();
                const { renamedItems, renamedWorlds } = batchAutoRenameConflicts();
                const total = renamedItems + renamedWorlds;
                renderModal();
                if (total > 0) {
                    const parts = [];
                    if (renamedItems > 0) parts.push(`${renamedItems} 项名称`);
                    if (renamedWorlds > 0) parts.push(`${renamedWorlds} 本内嵌世界书`);
                    globalThis.toastr?.success?.(`已自动重命名 ${parts.join('与')}`);
                }
            }
            return;
        }

        const item = queue.find(x => x.id === id);
        if (!item) return;

        if (act === 'remove') {
            queue = queue.filter(x => x.id !== id);
            renderModal();
        } else if (act === 'auto-rename') {
            item.targetName = makeUniqueName(item);
            if (item.action === 'overwrite') item.action = 'import';
            renderModal();
        } else if (act === 'auto-rename-world') {
            item.targetWorldName = makeUniqueWorldName(item.targetWorldName || item.targetName);
            renderModal();
        } else if (act === 'toggle-overwrite') {
            item.action = item.action === 'overwrite' ? 'import' : 'overwrite';
            renderModal();
        } else if (act === 'toggle-skip') {
            item.action = item.action === 'skip' ? 'import' : 'skip';
            renderModal();
        } else if (act === 'toggle-tag') {
            const tagName = el.dataset.tagName;
            if (!tagName) return;
            if (!(item.selectedTags instanceof Set)) item.selectedTags = new Set();
            if (item.selectedTags.has(tagName)) item.selectedTags.delete(tagName);
            else item.selectedTags.add(tagName);
            renderModal();
        } else if (act === 'clear-item-tags') {
            item.selectedTags = new Set();
            renderModal();
        }
    });

    modal.addEventListener('input', event => {
        const nameInput = event.target.closest('.st-imp-name-input');
        if (nameInput) {
            const item = queue.find(x => x.id === nameInput.dataset.id);
            if (!item) return;
            item.targetName = nameInput.value;
            if (item.action === 'overwrite') item.action = 'import';
            if (item.status === 'error') {
                item.status = 'pending';
                item.message = '';
            }

            evaluateConflicts();
            // 同步刷新所有队列行的冲突提示（不重建输入框，避免打断打字焦点）
            for (const qItem of queue) {
                if (qItem.status === 'ok' || qItem.status === 'running') continue;
                const row = modal.querySelector(`.st-imp-row[data-row-id="${qItem.id}"]`);
                if (!row) continue;
                const hasConflict = !!qItem.conflict && qItem.action !== 'skip';
                const isBlocking = Boolean(qItem.conflict?.blocking);
                const willOverwrite = hasConflict && qItem.conflict.kind === 'existing' && qItem.action === 'overwrite';
                row.classList.toggle('is-conflict', hasConflict && isBlocking);

                const stateEl = row.querySelector('.st-imp-state');
                if (stateEl && qItem.status === 'pending') {
                    if (qItem.action === 'skip') {
                        stateEl.className = 'st-imp-state is-skip';
                        stateEl.textContent = '已跳过';
                    } else if (isBlocking) {
                        const blockText = qItem.conflict.kind === 'empty' ? '名称为空' : '同名冲突';
                        stateEl.className = 'st-imp-state is-err';
                        stateEl.innerHTML = `<i class="fa-solid fa-circle-exclamation"></i> ${blockText}`;
                    } else if (willOverwrite) {
                        stateEl.className = 'st-imp-state is-warn';
                        stateEl.textContent = '将覆盖原项';
                    } else if (hasConflict) {
                        stateEl.className = 'st-imp-state is-notice';
                        stateEl.innerHTML = `<i class="fa-solid fa-circle-info"></i> 同名提示`;
                    } else {
                        stateEl.className = 'st-imp-state is-ready';
                        stateEl.innerHTML = `<i class="fa-solid fa-circle-check"></i> 可导入`;
                    }
                }

                const existingBar = row.querySelector('.st-imp-warnbar');
                if (!hasConflict) {
                    existingBar?.remove();
                } else {
                    const barHtml = `<div class="st-imp-warnbar${isBlocking ? ' is-blocking' : ''}">
                        <span class="st-imp-warntxt">
                            <i class="fa-solid ${isBlocking ? 'fa-circle-exclamation' : 'fa-circle-info'}"></i>
                            ${esc(qItem.conflict.reason)}
                        </span>
                        <div class="st-imp-warnacts">
                            ${
                                qItem.conflict.kind !== 'empty'
                                    ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="auto-rename" data-id="${qItem.id}">自动改名</button>`
                                    : ''
                            }
                            ${
                                qItem.conflict.kind === 'existing' && qItem.type === 'character'
                                    ? `<button type="button" class="st-btn ${willOverwrite ? 'st-btn-danger' : 'st-btn-ghost'} st-btn-xs" data-act="toggle-overwrite" data-id="${qItem.id}">
                                           ${willOverwrite ? '取消覆盖' : '覆盖原卡'}
                                       </button>`
                                    : ''
                            }
                            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-skip" data-id="${qItem.id}">跳过</button>
                        </div>
                    </div>`;
                    if (existingBar) {
                        existingBar.outerHTML = barHtml;
                    } else {
                        row.querySelector('.st-imp-row-main')?.insertAdjacentHTML('beforeend', barHtml);
                    }
                }
            }
            updateFooterUI();
            return;
        }

        const worldInput = event.target.closest('.st-imp-world-input');
        if (worldInput) {
            const item = queue.find(x => x.id === worldInput.dataset.id);
            if (!item) return;
            item.targetWorldName = worldInput.value;
        }
    });

    modal.addEventListener('change', event => {
        if (event.target.classList?.contains('st-imp-url-skip-tags')) {
            urlSkipAuthorTags = event.target.checked;
            return;
        }

        const fieldEl = event.target.closest('[data-field]');
        if (fieldEl) {
            if (fieldEl.dataset.field === 'auto-rename-mode') {
                autoRenameConflicts = Boolean(fieldEl.checked);
                if (autoRenameConflicts && !importing) {
                    evaluateConflicts();
                    const { renamedItems, renamedWorlds } = batchAutoRenameConflicts();
                    if (renamedItems + renamedWorlds > 0) {
                        const parts = [];
                        if (renamedItems > 0) parts.push(`${renamedItems} 项名称`);
                        if (renamedWorlds > 0) parts.push(`${renamedWorlds} 本内嵌世界书`);
                        globalThis.toastr?.success?.(`已开启同名自动重命名，并处理 ${parts.join('与')}`);
                    }
                }
                renderModal();
                return;
            }
            const item = queue.find(x => x.id === fieldEl.dataset.id);
            if (!item) return;
            if (fieldEl.dataset.field === 'import-world') {
                item.importWorldBook = fieldEl.checked;
                renderModal();
            } else if (fieldEl.dataset.field === 'toggle-all-tags') {
                item.selectedTags = fieldEl.checked ? new Set(item.embeddedTags ?? []) : new Set();
                renderModal();
            }
            return;
        }

        const worldInput = event.target.closest('.st-imp-world-input');
        if (worldInput) {
            const item = queue.find(x => x.id === worldInput.dataset.id);
            if (!item) return;
            item.targetWorldName = worldInput.value;
            renderModal();
            return;
        }

        const sel = event.target.closest('.st-imp-type-sel');
        if (!sel) return;
        const item = queue.find(x => x.id === sel.dataset.id);
        if (!item) return;
        item.type = sel.value;
        item.action = item.type === 'unknown' ? 'skip' : 'import';
        if (item.type === 'preset' && !item.presetApi) item.presetApi = 'openai';
        if (item.type === 'character' && item.json && !('embeddedTags' in item)) {
            Object.assign(item, buildCharacterFields(extractCardMetaFromJson(item.json), item.targetName));
            applyTagModeToItem(item, globalTagMode);
        }
        renderModal();
    });

    // 捕获阶段拦截外部文件拖放，同时严格放行书架内部卡片拖拽
    window.addEventListener('dragenter', onWindowDragEnter, true);
    window.addEventListener('dragover', onWindowDragOver, true);
    window.addEventListener('dragleave', onWindowDragLeave, true);
    window.addEventListener('drop', onWindowDrop, true);
}

export function unmountImporter() {
    window.removeEventListener('dragenter', onWindowDragEnter, true);
    window.removeEventListener('dragover', onWindowDragOver, true);
    window.removeEventListener('dragleave', onWindowDragLeave, true);
    window.removeEventListener('drop', onWindowDrop, true);
    dropVeil?.remove();
    modal?.remove();
    syncModalOpenClass();
    dropVeil = null;
    modal = null;
    fileInput = null;
    queue = [];
}
