/**
 * 全页面拖拽 & 批量文件导入器
 *
 * 双模式架构（通过设置页「实验性功能 -> 极速大批量导入引擎」开关切换，默认关闭）：
 *   1. 默认经典模式（100% 保留原有交互机制）：
 *      - 逐卡完整展示：类型切换 / 角色卡名输入 / 内嵌世界书勾选与改名 / 作者标签逐项点选 / 冲突条与覆盖操作
 *      - 与原版完全一致的顺序导入与酒馆即时刷新流程，适合日常几张到数十张文件精细导入
 *   2. 实验性极速大批量模式（prefs.experimentalBatchImporter === true，默认关闭）：
 *      - PNG 按块切片跳过 IDAT 像素读取 + 4 路并发解析，队列不常驻留存大 JSON/世界书对象
 *      - 3 路并发导入（UI 主题串行互斥），整批结束统一做 1 次 getCharacters/updateWorldInfoList 刷新
 *      - 队列 > 50 项时提供「紧凑行 / 完整卡片」一键切换的虚拟列表、内嵌世界书批量开关、进度条、暂停与失败重试
 */

import { esc, getCtx, relTime } from '../shelf/util.js';
import { syncModalOpenClass } from '../themes/palette.js';
import { getPrefs } from '../shelf/prefs.js';
import {
    allocateUniqueWorldName,
    buildCharacterMatchIndex,
    compareIncomingCardVersion,
    exportOldCharacterPng,
    findMatchingOldCharacters,
    getCharVersionInfo,
    getLiveWorldNameLowerSet,
    normalizeCharNameKey,
    pauseTauriAgentImportQueue,
    prepareActiveCharForReplace,
    restoreActiveCharAfterReplace,
    saveNewWorldInfoSafely,
    updateExistingCharacter,
} from '../shelf/char-update.js';

const DROP_ID = 'st-drop-veil';
const MODAL_ID = 'st-import-modal';
const WORLD_DATALIST_ID = 'st-imp-world-datalist';

const SCAN_CONCURRENCY = 4;
const IMPORT_CONCURRENCY = 3;
const COMPACT_THRESHOLD = 50;
const VLIST_OVERSCAN = 4;
const PROGRESS_THROTTLE_MS = 140;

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
let queueSeq = 0;
let activeTab = 'local'; // local | url
let globalTagMode = 'none'; // none | existing | all
let autoRenameConflicts = false;
let batchBackupOld = true;
let batchSettingsOpen = false;
let urlSkipAuthorTags = true;

// 按批次/弹窗生命周期锁定的模式标志（仅当 experimentalBatchImporter 为 true 时启用实验极速模式）
let sessionFastMode = false;

let scanning = false;
let scanDone = 0;
let scanTotal = 0;
let scanCancelRequested = false;

let importing = false;
let cancelImportRequested = false;
let finishingBatch = false;
let batchDoneTotal = 0;
let batchTargetTotal = 0;
let batchCurrentLabel = '';

let urlBusy = false;
let urlLog = []; // { url, status, message }
let onImportedCb = null;
let existingCache = null;
let lastDatalistWorldsRef = null;

// 实验性模式 UI 控制状态
let queueFilter = 'all'; // all | pending | conflict | error
let hideDoneInQueue = false;
let forceFullCardsInFast = false;
const expandedIds = new Set();

let progressTimer = 0;
let lastProgressDrawAt = 0;
let themeImportChain = Promise.resolve();

const vImp = {
    active: false,
    items: [],
    compact: false,
    offsets: [],
    totalHeight: 0,
    lastStart: 0,
    lastEnd: 0,
    lastItemsRef: null,
    heightCache: new Map(),
    listEl: null,
    vrowsEl: null,
    tpl: null,
};

function log(...args) {
    console.log('%c[BetterTavern UI / 导入器]', 'color:#4f8cff', ...args);
}

function isFastPrefEnabled() {
    return Boolean(getPrefs().experimentalBatchImporter);
}

function syncSessionFastMode() {
    if (queue.length === 0 && !importing && !scanning) {
        sessionFastMode = isFastPrefEnabled();
    }
    return sessionFastMode;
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
    const arr = Array.isArray(raw) ? raw : typeof raw === 'string' ? raw.split(',') : [];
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
            characterVersion: '',
            characterBook: null,
            bookEntryCount: 0,
            embeddedWorldName: '',
            linkedWorldName: '',
            embeddedTags: [],
        };
    }
    const d = json.data && typeof json.data === 'object' ? json.data : json;
    const name = String(d.name ?? json.name ?? '').trim();
    const characterVersion = String(d.character_version ?? json.character_version ?? '').trim();
    const book = d.character_book && typeof d.character_book === 'object' ? d.character_book : null;
    const bookEntryCount = getBookEntryCount(book);
    const hasBook = bookEntryCount > 0;
    const embeddedWorldName = hasBook ? String(book.name ?? '').trim() : '';
    const linkedWorldName = String(d.extensions?.world ?? '').trim();
    const embeddedTags = normalizeTagList(d.tags ?? json.tags);
    return {
        name,
        characterVersion,
        characterBook: hasBook ? book : null,
        bookEntryCount,
        embeddedWorldName,
        linkedWorldName,
        embeddedTags,
    };
}

/* ------------------------------------------------------------------ */
/* PNG 元数据解析（经典全读模式 + 实验性按块跳过 IDAT 切片模式）        */
/* ------------------------------------------------------------------ */

async function extractPngCardMetaClassic(file) {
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
                            /* 忽略损坏块 */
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

function decodeBase64Utf8Json(b64Text, dec) {
    const clean = String(b64Text ?? '').replace(/\s+/g, '');
    if (!clean) return null;
    const bin = atob(clean);
    const raw = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) raw[i] = bin.charCodeAt(i);
    return JSON.parse(dec.decode(raw));
}

function parsePngTextChunkPayload(type, chunkBuf, dec) {
    const bytes = new Uint8Array(chunkBuf);
    const nul = bytes.indexOf(0);
    if (nul <= 0) return null;
    const key = dec.decode(bytes.subarray(0, nul)).toLowerCase();
    if (key !== 'ccv3' && key !== 'chara') return null;

    try {
        if (type === 'tEXt') {
            const payload = dec.decode(bytes.subarray(nul + 1));
            return { key, parsed: decodeBase64Utf8Json(payload, dec) };
        }
        if (type === 'iTXt' && nul + 3 < bytes.length) {
            if (bytes[nul + 1] !== 0) return null;
            let pos = nul + 3;
            const langEnd = bytes.indexOf(0, pos);
            if (langEnd < 0) return null;
            pos = langEnd + 1;
            const transEnd = bytes.indexOf(0, pos);
            if (transEnd < 0) return null;
            pos = transEnd + 1;
            const rawStr = dec.decode(bytes.subarray(pos)).trim();
            if (!rawStr) return null;
            const parsed = rawStr.startsWith('{') ? JSON.parse(rawStr) : decodeBase64Utf8Json(rawStr, dec);
            return { key, parsed };
        }
    } catch {
        return null;
    }
    return null;
}

async function extractPngCardMetaSlice(file) {
    try {
        const size = Number(file?.size) || 0;
        if (size < 33) return extractCardMetaFromJson(null);

        const sigBuf = await file.slice(0, 8).arrayBuffer();
        const sig = new Uint8Array(sigBuf);
        if (sig[0] !== 0x89 || sig[1] !== 0x50 || sig[2] !== 0x4e || sig[3] !== 0x47) {
            return extractCardMetaFromJson(null);
        }

        const dec = new TextDecoder('utf-8', { fatal: false });
        let offset = 8;
        let jsonV3 = null;
        let jsonV2 = null;

        while (offset + 12 <= size) {
            const headBuf = await file.slice(offset, offset + 8).arrayBuffer();
            const headBytes = new Uint8Array(headBuf);
            const len = new DataView(headBuf).getUint32(0, false);
            const type = String.fromCharCode(headBytes[4], headBytes[5], headBytes[6], headBytes[7]);

            if (len > 64 * 1024 * 1024 || offset + 12 + len > size) break;

            if ((type === 'tEXt' || type === 'iTXt') && len > 6) {
                const payloadBuf = await file.slice(offset + 8, offset + 8 + len).arrayBuffer();
                const hit = parsePngTextChunkPayload(type, payloadBuf, dec);
                if (hit?.parsed) {
                    if (hit.key === 'ccv3') jsonV3 = hit.parsed;
                    else jsonV2 = hit.parsed;
                    if (jsonV3) break;
                }
            }

            if (type === 'IEND') break;
            offset += 12 + len;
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

function applyTagModeToItem(item, mode, existingSet = null) {
    if (!item || item.type !== 'character' || item.status === 'ok') return;
    const tags = Array.isArray(item.embeddedTags) ? item.embeddedTags : [];
    if (mode === 'all') {
        item.selectedTags = new Set(tags);
    } else if (mode === 'existing') {
        const existing = existingSet || getExistingTagLowerSet();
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
                name: stem || `正则合集 (${json.length} 条)`,
                detail: `${json.length} 条正则脚本`,
                presetApi: null,
                cardMeta: null,
            };
        }
        return { type: 'unknown', name: stem, detail: '无法识别的 JSON 文件', presetApi: null, cardMeta: null };
    }

    if (!json || typeof json !== 'object') {
        return { type: 'unknown', name: stem, detail: '无效的 JSON 文件', presetApi: null, cardMeta: null };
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
            detail: json.spec === 'chara_card_v3' ? '角色卡 (V3)' : json.spec === 'chara_card_v2' ? '角色卡 (V2)' : '角色卡 JSON',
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
        if (cssStr.length > 0) parts.push(`自定义 CSS ${(cssStr.length / 1024).toFixed(1)} KB`);
        if (cssStr.includes('@import')) parts.push('含外部样式引用');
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
            detail: '对话补全预设',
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

    return { type: 'unknown', name: stem, detail: '无法识别的文件类型', presetApi: null, cardMeta: null };
}

function buildCharacterFields(cardMeta, fallbackName, { dropHeavyBook = false } = {}) {
    const meta = cardMeta || extractCardMetaFromJson(null);
    const hasCharacterBook = Boolean(meta.characterBook);
    const defaultWorldName =
        meta.embeddedWorldName ||
        meta.linkedWorldName ||
        (hasCharacterBook ? `${meta.name || fallbackName} 的世界书` : '');
    return {
        characterVersion: String(meta.characterVersion ?? '').trim(),
        hasCharacterBook,
        characterBook: dropHeavyBook ? null : meta.characterBook,
        bookEntryCount: meta.bookEntryCount,
        linkedWorldName: meta.linkedWorldName,
        originalWorldName: defaultWorldName,
        targetWorldName: defaultWorldName,
        importWorldBook: hasCharacterBook,
        embeddedTags: meta.embeddedTags,
        selectedTags: new Set(),
        backupOld: true,
        updateTargetAvatar: '',
        updateWorldMode: 'keep',
        matchedChars: [],
    };
}

async function inspectFileClassic(file) {
    const ext = (file.name.match(/\.(\w+)$/)?.[1] ?? '').toLowerCase();
    queueSeq += 1;
    const id = `imp-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}-${queueSeq}`;
    const stem = stripExt(file.name);

    if (['png', 'charx', 'yaml', 'yml'].includes(ext)) {
        const meta = ext === 'png' ? await extractPngCardMetaClassic(file) : extractCardMetaFromJson(null);
        const cardName = meta.name || stem;
        const details = [];
        details.push(ext === 'png' ? 'PNG 角色卡' : `${ext.toUpperCase()} 角色卡`);
        if (meta.characterVersion) details.push(/^v/i.test(meta.characterVersion) ? meta.characterVersion : `v${meta.characterVersion}`);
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
            action: 'import',
            status: 'pending',
            message: '',
            conflict: null,
            ...buildCharacterFields(meta, stem, { dropHeavyBook: false }),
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
                info.type === 'character'
                    ? buildCharacterFields(info.cardMeta, info.name || stem, { dropHeavyBook: false })
                    : {};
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
                conflict: null,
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
                detail: '文件格式无效，无法解析 JSON',
                action: 'skip',
                status: 'pending',
                message: '',
                conflict: null,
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
        detail: ext ? `不支持的文件格式（.${ext}）` : '不支持的文件格式',
        action: 'skip',
        status: 'pending',
        message: '',
        conflict: null,
    };
}

async function inspectFileFast(file, existingTagSet = null) {
    const ext = (file.name.match(/\.(\w+)$/)?.[1] ?? '').toLowerCase();
    queueSeq += 1;
    const id = `imp-${queueSeq}-${Date.now().toString(36)}`;
    const stem = stripExt(file.name);

    if (['png', 'charx', 'yaml', 'yml'].includes(ext)) {
        const meta = ext === 'png' ? await extractPngCardMetaSlice(file) : extractCardMetaFromJson(null);
        const cardName = meta.name || stem;
        const details = [];
        details.push(ext === 'png' ? 'PNG 角色卡' : `${ext.toUpperCase()} 角色卡`);
        if (meta.characterVersion) details.push(/^v/i.test(meta.characterVersion) ? meta.characterVersion : `v${meta.characterVersion}`);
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
            action: 'import',
            status: 'pending',
            message: '',
            conflict: null,
            ...buildCharacterFields(meta, stem, { dropHeavyBook: true }),
        };
        applyTagModeToItem(item, globalTagMode, existingTagSet);
        return item;
    }

    if (ext === 'json') {
        try {
            const text = await file.text();
            const json = JSON.parse(text);
            const info = classifyJsonObject(json, file.name);
            const charFields =
                info.type === 'character'
                    ? buildCharacterFields(info.cardMeta, info.name || stem, { dropHeavyBook: true })
                    : {};
            const item = {
                id,
                file,
                ext,
                type: info.type,
                json: null,
                presetApi: info.presetApi,
                originalName: info.name,
                targetName: info.name,
                detail: info.detail,
                action: info.type === 'unknown' ? 'skip' : 'import',
                status: 'pending',
                message: '',
                conflict: null,
                ...charFields,
            };
            if (item.type === 'character') applyTagModeToItem(item, globalTagMode, existingTagSet);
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
                detail: '文件格式无效，无法解析 JSON',
                action: 'skip',
                status: 'pending',
                message: '',
                conflict: null,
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
        detail: ext ? `不支持的文件格式（.${ext}）` : '不支持的文件格式',
        action: 'skip',
        status: 'pending',
        message: '',
        conflict: null,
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
    const activeIdx = ctx?.characterId !== undefined && ctx?.characterId !== null ? Number(ctx.characterId) : -1;
    const activeAvatar =
        Number.isInteger(activeIdx) && activeIdx >= 0 ? String(ctx?.characters?.[activeIdx]?.avatar ?? '') : '';

    const sets = {
        charIndex: buildCharacterMatchIndex(ctx?.characters, activeAvatar),
        worldinfo: new Set(),
        worldList: [],
        preset: new Set(),
        regex: new Set(),
        quickreply: new Set(),
        theme: new Set(),
    };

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

function isCharNameOccupiedInLibrary(nameKey) {
    const idx = existingCache?.charIndex;
    if (!idx || !nameKey) return false;
    return idx.byName.has(nameKey) || idx.byAvatarStem.has(nameKey);
}

function resolveUpdateTargetChar(item) {
    const idx = existingCache?.charIndex;
    if (!idx || !item) return null;
    if (item.updateTargetAvatar) {
        const direct = idx.byAvatar.get(item.updateTargetAvatar);
        if (direct) return direct;
    }
    if (Array.isArray(item.matchedChars) && item.matchedChars.length > 0) {
        return item.matchedChars[0];
    }
    return item.conflict?.existingChar ?? null;
}

function enterUpdateMode(item, { backupOld = true, targetAvatar = '' } = {}) {
    if (!item || item.type !== 'character' || item.status === 'ok') return false;
    const idx = existingCache?.charIndex;
    const target =
        (targetAvatar && idx?.byAvatar?.get(targetAvatar)) ||
        resolveUpdateTargetChar(item);
    if (!target?.avatar) return false;

    item.action = 'update';
    item.updateTargetAvatar = target.avatar;
    item.backupOld = Boolean(backupOld);

    if (item.hasCharacterBook) {
        // 开启备份时旧世界书会自动按时间改名备份，新世界书沿用原名，默认选用新版世界书；不备份时默认保留旧书更安全
        const oldWorld = String(target?.data?.extensions?.world ?? '').trim();
        item.updateWorldMode = item.backupOld || !oldWorld ? 'import-new' : 'keep';
    } else {
        item.updateWorldMode = 'keep';
    }
    return true;
}

function exitUpdateMode(item) {
    if (!item) return;
    if (item.action === 'update') item.action = 'import';
    item.updateTargetAvatar = '';
}

function evaluateConflicts() {
    if (!existingCache) return;
    const batchSeen = new Map();
    const updateTargetSeen = new Map();

    for (const item of queue) {
        if (item.status === 'ok' || item.status === 'running' || item.action === 'skip' || item.type === 'unknown') {
            item.conflict = null;
            continue;
        }
        if (item.type === 'character' && item.action === 'update') {
            if (item.updateTargetAvatar) {
                updateTargetSeen.set(item.updateTargetAvatar, (updateTargetSeen.get(item.updateTargetAvatar) ?? 0) + 1);
            }
            continue;
        }
        const norm = item.type === 'character' ? normalizeCharNameKey(item.targetName) : item.targetName.trim().toLowerCase();
        const key = `${item.type}:${norm}`;
        batchSeen.set(key, (batchSeen.get(key) ?? 0) + 1);
    }

    for (const item of queue) {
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

        if (item.type === 'character') {
            const matchedChars = findMatchingOldCharacters(existingCache.charIndex, clean, stripExt(item.file?.name));
            item.matchedChars = matchedChars;

            if (item.action === 'update') {
                let targetChar = item.updateTargetAvatar
                    ? existingCache.charIndex?.byAvatar?.get(item.updateTargetAvatar) ?? null
                    : null;
                if (!targetChar && matchedChars.length > 0) {
                    targetChar = matchedChars[0];
                    item.updateTargetAvatar = targetChar.avatar;
                }
                if (!targetChar) {
                    exitUpdateMode(item);
                } else {
                    const dupTarget = (updateTargetSeen.get(targetChar.avatar) ?? 0) > 1;
                    if (dupTarget) {
                        item.conflict = {
                            kind: 'update-dup',
                            blocking: true,
                            existingChar: targetChar,
                            matchedChars,
                            reason: `队列中有多项同时指向旧卡「${targetChar.name || clean}」，请取消其中一项或改为新卡导入`,
                        };
                    } else {
                        item.conflict = {
                            kind: 'update',
                            blocking: false,
                            existingChar: targetChar,
                            matchedChars,
                            reason: item.backupOld
                                ? `将备份旧卡「${targetChar.name || clean}」后原位更新（保留聊天与收藏）`
                                : `将直接替换旧卡「${targetChar.name || clean}」（不备份，保留聊天与收藏）`,
                        };
                    }
                    continue;
                }
            }

            const charNorm = normalizeCharNameKey(clean);
            const dupInBatch = (batchSeen.get(`character:${charNorm}`) ?? 0) > 1;
            if (dupInBatch) {
                item.conflict = {
                    kind: 'batch',
                    blocking: false,
                    existingChar: matchedChars[0] ?? null,
                    matchedChars,
                    reason:
                        matchedChars.length > 0
                            ? `队列内有同名卡且卡库已有「${matchedChars[0].name || clean}」，可选择更新旧卡或保留多份`
                            : '队列中存在同名角色卡，直接导入将自动编号',
                };
            } else if (matchedChars.length > 0) {
                const hit = matchedChars[0];
                const verCmp = compareIncomingCardVersion(clean, item.characterVersion, hit);
                const multiHint = matchedChars.length > 1 ? `（共 ${matchedChars.length} 个旧版，已选最新）` : '';
                const verHint =
                    verCmp.relation === 'newer' && verCmp.existingLabel && verCmp.incomingLabel
                        ? `（${verCmp.existingLabel} → ${verCmp.incomingLabel}）`
                        : verCmp.relation === 'older' && verCmp.existingLabel && verCmp.incomingLabel
                          ? `（当前 ${verCmp.incomingLabel} 低于已有 ${verCmp.existingLabel}）`
                          : '';
                item.conflict = {
                    kind: 'existing',
                    blocking: false,
                    existingChar: hit,
                    matchedChars,
                    reason: `匹配到已有角色「${hit.name || clean}」${verHint}${multiHint}，可一键备份并更新旧卡`,
                };
            } else {
                item.conflict = null;
            }
            continue;
        }

        const dupInBatch = (batchSeen.get(`${item.type}:${lower}`) ?? 0) > 1;
        const existsInST = Boolean(existingCache[item.type]?.has(lower));

        if (dupInBatch) {
            const isTheme = item.type === 'theme';
            item.conflict = {
                kind: 'batch',
                blocking: isTheme,
                reason: isTheme
                    ? `队列中存在同名 UI 主题「${clean}」，无法重复导入，请改名或跳过`
                    : item.type === 'worldinfo'
                      ? '队列中存在同名世界书，导入时将自动另存新名，不会互相覆盖'
                      : '与队列中另一项同名，直接导入可能互相覆盖',
            };
        } else if (existsInST) {
            const isTheme = item.type === 'theme';
            item.conflict = {
                kind: 'existing',
                blocking: isTheme,
                reason: isTheme
                    ? `已存在同名 UI 主题「${clean}」，无法重复导入，请改名或跳过`
                    : item.type === 'worldinfo'
                      ? `书库已有同名世界书「${clean}」，为保护原数据将自动另存新名`
                      : `库中已有同名${TYPE_META[item.type].label}「${clean}」，直接导入将覆盖原项`,
                existingChar: null,
            };
        } else {
            item.conflict = null;
        }
    }
}

function makeUniqueName(item) {
    const base = item.targetName.trim() || stripExt(item.file.name) || '未命名';
    const cleanBase = base.replace(/\s*\(\d+\)$/, '');
    const queueOccupied = new Set();
    for (const other of queue) {
        if (other.id !== item.id && other.status !== 'ok' && other.type === item.type) {
            const k = item.type === 'character' ? normalizeCharNameKey(other.targetName) : other.targetName.trim().toLowerCase();
            if (k) queueOccupied.add(k);
        }
    }
    const isOccupied = candidate => {
        if (item.type === 'character') {
            const k = normalizeCharNameKey(candidate);
            return queueOccupied.has(k) || isCharNameOccupiedInLibrary(k);
        }
        const k = candidate.toLowerCase();
        return queueOccupied.has(k) || Boolean(existingCache?.[item.type]?.has(k));
    };
    for (let n = 2; n < 100000; n++) {
        const candidate = `${cleanBase} (${n})`;
        if (!isOccupied(candidate)) return candidate;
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

function batchAutoRenameConflicts() {
    if (!existingCache) return { renamedItems: 0, renamedWorlds: 0 };

    const batchAllocatedByType = new Map();
    const getAllocated = type => {
        let s = batchAllocatedByType.get(type);
        if (!s) {
            s = new Set();
            batchAllocatedByType.set(type, s);
        }
        return s;
    };

    const isTaken = (type, candidate) => {
        const alloc = getAllocated(type);
        if (type === 'character') {
            const k = normalizeCharNameKey(candidate);
            return alloc.has(k) || isCharNameOccupiedInLibrary(k);
        }
        const k = candidate.toLowerCase();
        return alloc.has(k) || Boolean(existingCache[type]?.has(k));
    };

    const markTaken = (type, name) => {
        const alloc = getAllocated(type);
        const k = type === 'character' ? normalizeCharNameKey(name) : name.toLowerCase();
        if (k) alloc.add(k);
    };

    const occupiedWorlds = new Set(existingCache.worldinfo ?? []);
    const nextIdxByKey = new Map();
    const nextWorldIdxByBase = new Map();

    const allocName = (type, rawBase) => {
        const cleanBase = String(rawBase ?? '').trim().replace(/\s*\(\d+\)$/, '') || '未命名';
        const key = `${type}:${cleanBase.toLowerCase()}`;
        let n = nextIdxByKey.get(key) ?? 2;
        while (n < 100000) {
            const candidate = `${cleanBase} (${n})`;
            n += 1;
            if (!isTaken(type, candidate)) {
                markTaken(type, candidate);
                nextIdxByKey.set(key, n);
                return candidate;
            }
        }
        const fallback = `${cleanBase}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
        markTaken(type, fallback);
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
        // 已明确选择「更新旧卡」的角色卡不参与自动重命名，保持原位更新
        if (item.type === 'character' && item.action === 'update') {
            if (item.hasCharacterBook && item.updateWorldMode === 'import-new') {
                const curWorld = String(item.targetWorldName ?? '').trim() || `${item.targetName} 的世界书`;
                const wLower = curWorld.toLowerCase();
                if (occupiedWorlds.has(wLower)) {
                    item.targetWorldName = allocWorldName(curWorld);
                    renamedWorlds += 1;
                } else {
                    occupiedWorlds.add(wLower);
                }
            }
            continue;
        }

        const curName = item.targetName.trim() || stripExt(item.file.name) || '未命名';
        if (!item.targetName.trim() || isTaken(item.type, curName)) {
            item.targetName = allocName(item.type, curName);
            renamedItems += 1;
        } else {
            markTaken(item.type, curName);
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
/* 为已导入角色卡绑定指定标签（经典版 + 批量版）                         */
/* ------------------------------------------------------------------ */

async function attachSelectedTagsToCharClassic(avatarFile, tagNames) {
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

function createTagBatchContext(ctx) {
    const byLower = new Map();
    let maxOrder = 0;
    for (const t of ctx?.tags ?? []) {
        if (t?.name) byLower.set(t.name.toLowerCase(), t);
        const ord = Number(t?.sort_order) || 0;
        if (ord > maxOrder) maxOrder = ord;
    }
    return { byLower, maxOrder };
}

function attachSelectedTagsInBatch(avatarFile, tagNames, tagCtx) {
    if (!avatarFile || !Array.isArray(tagNames) || tagNames.length === 0) return 0;
    const ctx = getCtx();
    if (!ctx || !Array.isArray(ctx.tags)) return 0;

    ctx.tagMap = ctx.tagMap || {};
    const cur = Array.isArray(ctx.tagMap[avatarFile]) ? ctx.tagMap[avatarFile] : [];
    const next = [...cur];
    let added = 0;

    for (const rawName of tagNames) {
        const name = String(rawName ?? '').trim();
        if (!name) continue;
        const lower = name.toLowerCase();
        let tagObj = tagCtx.byLower.get(lower);
        if (!tagObj) {
            tagCtx.maxOrder += 1;
            tagObj = {
                id:
                    typeof ctx.uuidv4 === 'function'
                        ? ctx.uuidv4()
                        : `tag-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
                name,
                folder_type: 'NONE',
                filter_state: 'UNDEFINED',
                sort_order: tagCtx.maxOrder,
                is_hidden_on_character_card: false,
                color: '',
                color2: '',
                create_date: Date.now(),
            };
            ctx.tags.push(tagObj);
            tagCtx.byLower.set(lower, tagObj);
        }
        if (!next.includes(tagObj.id)) next.push(tagObj.id);
        added += 1;
    }

    ctx.tagMap[avatarFile] = next;
    return added;
}

/* ------------------------------------------------------------------ */
/* 执行导入到酒馆原生后端/存储：经典逐卡导入 vs 实验性并发批导           */
/* ------------------------------------------------------------------ */

async function readJsonFile(file) {
    const text = await file.text();
    return JSON.parse(text);
}

function runSerializedThemeImport(task) {
    const next = themeImportChain.then(task, task);
    themeImportChain = next.catch(() => {});
    return next;
}

function recordImportedCharInCache(avatar, name, fullChar = null) {
    const idx = existingCache?.charIndex;
    if (!idx || !avatar) return;
    const ch = fullChar || { avatar, name };
    idx.byAvatar.set(avatar, ch);
    const nameKey = normalizeCharNameKey(name);
    if (nameKey) {
        let bucket = idx.byName.get(nameKey);
        if (!bucket) {
            bucket = [];
            idx.byName.set(nameKey, bucket);
        }
        const existingPos = bucket.findIndex(c => c?.avatar === avatar);
        if (existingPos >= 0) bucket[existingPos] = ch;
        else bucket.push(ch);
    }
    const stemKey = normalizeCharNameKey(stripExt(avatar));
    if (stemKey && !idx.byAvatarStem.has(stemKey)) {
        idx.byAvatarStem.set(stemKey, ch);
    }
}

async function importStandaloneWorldSafely(raw, targetName, { reservedWorlds = null, updateList = true } = {}) {
    const wiMod = await import('/scripts/world-info.js');
    if (raw && raw.entries && !Array.isArray(raw.entries) && typeof raw.entries === 'object') {
        const finalName = await saveNewWorldInfoSafely(targetName, structuredClone(raw), {
            wiMod,
            reservedWorlds,
            updateList,
        });
        existingCache?.worldinfo?.add(finalName.toLowerCase());
        return finalName;
    }

    const liveOccupied = await getLiveWorldNameLowerSet(wiMod);
    if (reservedWorlds instanceof Set) {
        for (const n of reservedWorlds) liveOccupied.add(String(n).toLowerCase());
    }
    const finalName = allocateUniqueWorldName(targetName, liveOccupied);
    if (reservedWorlds instanceof Set) reservedWorlds.add(finalName.toLowerCase());

    const renamedFile = new File([JSON.stringify(raw)], `${finalName}.json`, { type: 'application/json' });
    await wiMod.importWorldInfo(renamedFile);
    if (updateList) {
        await wiMod.updateWorldInfoList?.();
    }
    existingCache?.worldinfo?.add(finalName.toLowerCase());
    return finalName;
}

async function importOneItemClassic(item, reservedWorlds = null) {
    const ctx = getCtx();
    const targetName = item.targetName.trim();
    const isUpdate = item.type === 'character' && item.action === 'update';

    if (item.type === 'character') {
        let uploadFile = item.file;
        const format = item.ext;
        const desiredWorldName = String(item.targetWorldName ?? '').trim();

        if (format === 'json' && item.json) {
            const cloned = structuredClone(item.json);
            if (cloned.data && typeof cloned.data === 'object') {
                cloned.data.name = targetName;
                if (!isUpdate && !item.hasCharacterBook && desiredWorldName !== item.originalWorldName) {
                    cloned.data.extensions = cloned.data.extensions || {};
                    cloned.data.extensions.world = desiredWorldName;
                }
            }
            cloned.name = targetName;
            uploadFile = new File([JSON.stringify(cloned, null, 2)], `${targetName}.json`, {
                type: 'application/json',
            });
        }

        if (isUpdate) {
            const targetChar = resolveUpdateTargetChar(item);
            if (!targetChar?.avatar) {
                throw new Error('未找到对应的旧角色卡，请取消更新或重新扫描');
            }
            const worldPolicy = item.hasCharacterBook
                ? item.updateWorldMode === 'import-new'
                    ? 'import-new'
                    : 'keep'
                : desiredWorldName && desiredWorldName !== item.originalWorldName
                  ? 'bind-existing'
                  : 'keep';

            const outcome = await updateExistingCharacter({
                targetChar,
                file: uploadFile,
                fileExt: format,
                targetName,
                originalName: item.originalName,
                backupOld: Boolean(item.backupOld),
                worldPolicy,
                desiredWorldName,
                embeddedBook: item.characterBook || null,
                skipCharListRefresh: false,
                skipActiveSessionManage: true,
                reservedWorlds,
            });

            const importedChar = (ctx.characters ?? []).find(c => c?.avatar === outcome.avatar);
            recordImportedCharInCache(outcome.avatar, targetName, importedChar);
            if (outcome.worldName && outcome.worldAction === 'created') {
                existingCache?.worldinfo?.add(outcome.worldName.toLowerCase());
            }

            const notes = [...outcome.notes];
            const wantedTags = [...(item.selectedTags ?? [])];
            if (wantedTags.length > 0) {
                const addedCount = await attachSelectedTagsToCharClassic(outcome.avatar, wantedTags);
                if (addedCount > 0) notes.push(`附加 ${addedCount} 个标签`);
            }
            return `已更新角色卡「${targetName}」${notes.length ? `（${notes.join(' · ')}）` : ''}`;
        }

        const headers = ctx.getRequestHeaders({ omitContentType: true });
        const formData = new FormData();
        formData.append('avatar', uploadFile);
        formData.append('file_type', format);
        formData.append('user_name', ctx.name1 ?? 'User');

        const res = await fetch('/api/characters/import', {
            method: 'POST',
            headers,
            body: formData,
            cache: 'no-cache',
        });
        if (!res.ok) throw new Error(`请求失败（${res.status}）`);
        const data = await res.json();
        if (data?.error || !data?.file_name) throw new Error(String(data?.error || '导入失败，未获取到角色信息'));

        let finalAvatar = `${data.file_name}.png`;

        if (format !== 'json' && targetName !== item.originalName) {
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
        }

        await ctx.getCharacters?.();
        const importedChar = (ctx.characters ?? []).find(c => c?.avatar === finalAvatar);
        recordImportedCharInCache(finalAvatar, targetName, importedChar);
        const notes = [];

        const embeddedBook = item.characterBook || importedChar?.data?.character_book || null;
        const hasBook = getBookEntryCount(embeddedBook) > 0;
        const ttLorebook = data?.lorebook;

        if (hasBook && item.importWorldBook) {
            const wiMod = await import('/scripts/world-info.js');
            if (ttLorebook?.status === 'linked' && ttLorebook.world) {
                if (typeof wiMod.completeCharacterLorebookAdoption === 'function') {
                    await wiMod.completeCharacterLorebookAdoption(finalAvatar, ttLorebook, {
                        skipPopup: true,
                        notify: false,
                    });
                }
                existingCache?.worldinfo?.add(ttLorebook.world.toLowerCase());
                notes.push(`世界书「${ttLorebook.world}」`);
            } else {
                const baseWorldName = desiredWorldName || `${targetName} 的世界书`;
                const converted =
                    typeof wiMod.convertCharacterBook === 'function'
                        ? wiMod.convertCharacterBook(embeddedBook)
                        : { entries: {} };
                const finalWorldName = await saveNewWorldInfoSafely(baseWorldName, converted, {
                    wiMod,
                    reservedWorlds,
                    updateList: true,
                });
                existingCache?.worldinfo?.add(finalWorldName.toLowerCase());

                await fetch('/api/characters/merge-attributes', {
                    method: 'POST',
                    headers: ctx.getRequestHeaders(),
                    body: JSON.stringify({
                        avatar: finalAvatar,
                        data: { extensions: { world: finalWorldName } },
                    }),
                });
                notes.push(`世界书「${finalWorldName}」`);
            }

            try {
                const { accountStorage } = await import('/scripts/util/AccountStorage.js');
                accountStorage.setItem(`AlertWI_${finalAvatar}`, 'true');
            } catch {
                /* 忽略 */
            }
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
            if (ttLorebook?.status === 'linked' && ttLorebook.world) {
                await fetch('/api/characters/merge-attributes', {
                    method: 'POST',
                    headers: ctx.getRequestHeaders(),
                    body: JSON.stringify({
                        avatar: finalAvatar,
                        data: { extensions: { world: '' } },
                    }),
                });
            }
            try {
                const { accountStorage } = await import('/scripts/util/AccountStorage.js');
                accountStorage.setItem(`AlertWI_${finalAvatar}`, 'true');
            } catch {
                /* 忽略 */
            }
        }

        const wantedTags = [...(item.selectedTags ?? [])];
        if (wantedTags.length > 0) {
            const addedCount = await attachSelectedTagsToCharClassic(finalAvatar, wantedTags);
            if (addedCount > 0) notes.push(`导入 ${addedCount} 个标签`);
        } else if ((item.embeddedTags?.length ?? 0) > 0) {
            notes.push('已跳过作者标签');
        }

        await ctx.getCharacters?.();
        return `已导入角色卡「${targetName}」${notes.length ? `（${notes.join(' · ')}）` : ''}`;
    }

    if (item.type === 'worldinfo') {
        const finalName = await importStandaloneWorldSafely(item.json, targetName, {
            reservedWorlds,
            updateList: true,
        });
        return finalName !== targetName
            ? `已另存世界书「${finalName}」（未覆盖原书）`
            : `已导入世界书「${finalName}」`;
    }

    if (item.type === 'preset') {
        const pmMod = await import('/scripts/preset-manager.js');
        const api = item.presetApi || 'openai';
        const pm = pmMod.getPresetManager(api) ?? pmMod.getPresetManager('openai');
        if (!pm) throw new Error('当前无法保存预设，请刷新后重试');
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
            list.push(script);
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
        QuickReplySet.list.push(newSet);
        await newSet.save();
        return `已导入快速回复「${targetName}」`;
    }

    if (item.type === 'theme') {
        return await importThemeObject(targetName, item.json);
    }

    throw new Error('未识别的文件类型');
}

async function importThemeObject(targetName, themeData) {
    const ctx = getCtx();
    if (!themeData || typeof themeData !== 'object' || Array.isArray(themeData)) {
        throw new Error('无效的 UI 主题文件');
    }
    const cloned = structuredClone(themeData);
    cloned.name = targetName;

    return await runSerializedThemeImport(() =>
        withHydratedUserSettingsPanel(async () => {
            const currentNames = readNativeThemeNames();
            if (currentNames.some(n => n.toLowerCase() === targetName.toLowerCase())) {
                throw new Error(`已存在同名 UI 主题「${targetName}」，无法重复导入`);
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
                    if (inputCleared) break;
                    if (!document.querySelector('dialog.popup[open]')) {
                        idleElapsed += stepMs;
                    }
                }

                if (readNativeThemeNames().some(n => n === targetName)) {
                    existingCache?.theme?.add(targetName.toLowerCase());
                    return `已导入 UI 主题「${targetName}」（可在用户设置中切换）`;
                }
                throw new Error(`UI 主题「${targetName}」导入失败或已取消`);
            }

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
            if (!res.ok) throw new Error(`保存主题失败（${res.status}）`);

            const sel = document.getElementById('themes');
            if (sel instanceof HTMLSelectElement && ![...sel.options].some(o => o.value === targetName)) {
                const opt = document.createElement('option');
                opt.value = targetName;
                opt.textContent = targetName;
                sel.appendChild(opt);
            }
            existingCache?.theme?.add(targetName.toLowerCase());
            return `已导入 UI 主题「${targetName}」`;
        }),
    );
}

async function importOneItemFast(item, batchState) {
    const ctx = getCtx();
    const targetName = item.targetName.trim();
    const isUpdate = item.type === 'character' && item.action === 'update';

    if (item.type === 'character') {
        let uploadFile = item.file;
        const format = item.ext;
        const desiredWorldName = String(item.targetWorldName ?? '').trim();
        let jsonData = null;

        if (format === 'json') {
            jsonData = await readJsonFile(item.file);
            if (jsonData.data && typeof jsonData.data === 'object') {
                jsonData.data.name = targetName;
                if (!isUpdate && !item.hasCharacterBook && desiredWorldName !== item.originalWorldName) {
                    jsonData.data.extensions = jsonData.data.extensions || {};
                    jsonData.data.extensions.world = desiredWorldName;
                }
            }
            jsonData.name = targetName;
            uploadFile = new File([JSON.stringify(jsonData, null, 2)], `${targetName}.json`, {
                type: 'application/json',
            });
        }

        if (isUpdate) {
            const targetChar = resolveUpdateTargetChar(item);
            if (!targetChar?.avatar) {
                throw new Error('未找到对应的旧角色卡，请取消更新或重新扫描');
            }
            const worldPolicy = item.hasCharacterBook
                ? item.updateWorldMode === 'import-new'
                    ? 'import-new'
                    : 'keep'
                : desiredWorldName && desiredWorldName !== item.originalWorldName
                  ? 'bind-existing'
                  : 'keep';

            let embeddedBook = null;
            if (item.hasCharacterBook && worldPolicy === 'import-new') {
                if (jsonData) {
                    const d = jsonData.data && typeof jsonData.data === 'object' ? jsonData.data : jsonData;
                    embeddedBook = d?.character_book ?? null;
                } else if (format === 'png') {
                    const freshMeta = await extractPngCardMetaSlice(item.file);
                    embeddedBook = freshMeta.characterBook;
                }
            }
            jsonData = null;

            const outcome = await updateExistingCharacter({
                targetChar,
                file: uploadFile,
                fileExt: format,
                targetName,
                originalName: item.originalName,
                backupOld: Boolean(item.backupOld),
                worldPolicy,
                desiredWorldName,
                embeddedBook,
                skipCharListRefresh: true,
                skipActiveSessionManage: true,
                reservedWorlds: batchState.reservedWorlds,
            });
            uploadFile = null;
            embeddedBook = null;
            batchState.touchedChars = true;
            if (outcome.worldListTouched) batchState.touchedWorlds = true;
            if (outcome.worldName && outcome.worldAction === 'created') {
                existingCache?.worldinfo?.add(outcome.worldName.toLowerCase());
            }
            recordImportedCharInCache(outcome.avatar, targetName);

            const notes = [...outcome.notes];
            const wantedTags = item.selectedTags?.size > 0 ? [...item.selectedTags] : [];
            if (wantedTags.length > 0) {
                const addedCount = attachSelectedTagsInBatch(outcome.avatar, wantedTags, batchState.tagCtx);
                if (addedCount > 0) {
                    batchState.touchedSettings = true;
                    notes.push(`附加 ${addedCount} 个标签`);
                }
            }
            return `已更新角色卡「${targetName}」${notes.length ? `（${notes.join(' · ')}）` : ''}`;
        }

        const headers = ctx.getRequestHeaders({ omitContentType: true });
        const formData = new FormData();
        formData.append('avatar', uploadFile);
        formData.append('file_type', format);
        formData.append('user_name', ctx.name1 ?? 'User');

        const res = await fetch('/api/characters/import', {
            method: 'POST',
            headers,
            body: formData,
            cache: 'no-cache',
        });
        uploadFile = null;
        if (!res.ok) throw new Error(`请求失败（${res.status}）`);
        const data = await res.json();
        if (data?.error || !data?.file_name) throw new Error(String(data?.error || '导入失败，未获取到角色信息'));

        let finalAvatar = `${data.file_name}.png`;
        batchState.touchedChars = true;

        if (format !== 'json' && targetName !== item.originalName) {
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
        }

        recordImportedCharInCache(finalAvatar, targetName);
        const notes = [];
        const ttLorebook = data?.lorebook;

        let embeddedBook = null;
        if (item.hasCharacterBook && item.importWorldBook && !(ttLorebook?.status === 'linked' && ttLorebook.world)) {
            if (jsonData) {
                const d = jsonData.data && typeof jsonData.data === 'object' ? jsonData.data : jsonData;
                embeddedBook = d?.character_book ?? null;
            } else if (format === 'png') {
                const freshMeta = await extractPngCardMetaSlice(item.file);
                embeddedBook = freshMeta.characterBook;
            }
        }
        jsonData = null;

        if (item.hasCharacterBook && item.importWorldBook) {
            const wiMod = await import('/scripts/world-info.js');
            if (ttLorebook?.status === 'linked' && ttLorebook.world) {
                batchState.touchedWorlds = true;
                existingCache?.worldinfo?.add(ttLorebook.world.toLowerCase());
                batchState.reservedWorlds?.add(ttLorebook.world.toLowerCase());
                notes.push(`世界书「${ttLorebook.world}」`);
            } else if (getBookEntryCount(embeddedBook) > 0) {
                const baseWorldName = desiredWorldName || `${targetName} 的世界书`;
                const converted =
                    typeof wiMod.convertCharacterBook === 'function'
                        ? wiMod.convertCharacterBook(embeddedBook)
                        : { entries: {} };
                embeddedBook = null;
                const finalWorldName = await saveNewWorldInfoSafely(baseWorldName, converted, {
                    wiMod,
                    reservedWorlds: batchState.reservedWorlds,
                    updateList: false,
                });
                batchState.touchedWorlds = true;
                existingCache?.worldinfo?.add(finalWorldName.toLowerCase());

                await fetch('/api/characters/merge-attributes', {
                    method: 'POST',
                    headers: ctx.getRequestHeaders(),
                    body: JSON.stringify({
                        avatar: finalAvatar,
                        data: { extensions: { world: finalWorldName } },
                    }),
                });
                notes.push(`世界书「${finalWorldName}」`);
            }

            try {
                const { accountStorage } = await import('/scripts/util/AccountStorage.js');
                accountStorage.setItem(`AlertWI_${finalAvatar}`, 'true');
            } catch {
                /* 忽略 */
            }
        } else {
            embeddedBook = null;
            if (!item.hasCharacterBook && desiredWorldName !== item.originalWorldName) {
                await fetch('/api/characters/merge-attributes', {
                    method: 'POST',
                    headers: ctx.getRequestHeaders(),
                    body: JSON.stringify({
                        avatar: finalAvatar,
                        data: { extensions: { world: desiredWorldName } },
                    }),
                });
                if (desiredWorldName) notes.push(`绑定「${desiredWorldName}」`);
            } else if (item.hasCharacterBook && !item.importWorldBook) {
                if (ttLorebook?.status === 'linked' && ttLorebook.world) {
                    batchState.touchedWorlds = true;
                    await fetch('/api/characters/merge-attributes', {
                        method: 'POST',
                        headers: ctx.getRequestHeaders(),
                        body: JSON.stringify({
                            avatar: finalAvatar,
                            data: { extensions: { world: '' } },
                        }),
                    });
                }
                try {
                    const { accountStorage } = await import('/scripts/util/AccountStorage.js');
                    accountStorage.setItem(`AlertWI_${finalAvatar}`, 'true');
                } catch {
                    /* 忽略 */
                }
            }
        }

        const wantedTags = item.selectedTags?.size > 0 ? [...item.selectedTags] : [];
        if (wantedTags.length > 0) {
            const addedCount = attachSelectedTagsInBatch(finalAvatar, wantedTags, batchState.tagCtx);
            if (addedCount > 0) {
                batchState.touchedSettings = true;
                notes.push(`导入 ${addedCount} 个标签`);
            }
        } else if ((item.embeddedTags?.length ?? 0) > 0) {
            notes.push('已跳过作者标签');
        }

        return `已导入角色卡「${targetName}」${notes.length ? `（${notes.join(' · ')}）` : ''}`;
    }

    if (item.type === 'worldinfo') {
        const raw = await readJsonFile(item.file);
        const finalName = await importStandaloneWorldSafely(raw, targetName, {
            reservedWorlds: batchState.reservedWorlds,
            updateList: false,
        });
        batchState.touchedWorlds = true;
        return finalName !== targetName
            ? `已另存世界书「${finalName}」（未覆盖原书）`
            : `已导入世界书「${finalName}」`;
    }

    if (item.type === 'preset') {
        const pmMod = await import('/scripts/preset-manager.js');
        const api = item.presetApi || 'openai';
        const pm = pmMod.getPresetManager(api) ?? pmMod.getPresetManager('openai');
        if (!pm) throw new Error('当前无法保存预设，请刷新后重试');
        const raw = await readJsonFile(item.file);
        await pm.savePreset(targetName, raw);
        existingCache?.preset?.add(targetName.toLowerCase());
        return `已导入预设「${targetName}」`;
    }

    if (item.type === 'regex') {
        if (!Array.isArray(ctx.extensionSettings.regex)) ctx.extensionSettings.regex = [];
        const list = ctx.extensionSettings.regex;
        const raw = await readJsonFile(item.file);
        const items = Array.isArray(raw) ? raw : [raw];

        for (let i = 0; i < items.length; i++) {
            const script = items[i];
            if (!script || typeof script !== 'object') continue;
            const name = items.length === 1 ? targetName : String(script.scriptName || `${targetName} #${i + 1}`);
            script.scriptName = name;
            script.id = typeof ctx.uuidv4 === 'function' ? ctx.uuidv4() : `rx-${Date.now()}-${i}`;
            list.push(script);
            existingCache?.regex?.add(name.toLowerCase());
        }
        batchState.touchedSettings = true;
        return `已导入正则「${targetName}」`;
    }

    if (item.type === 'quickreply') {
        const qrMod = await import('/scripts/extensions/quick-reply/src/QuickReplySet.js');
        const { QuickReplySet } = qrMod;
        const data = await readJsonFile(item.file);
        data.name = targetName;
        const newSet = QuickReplySet.from(data);
        QuickReplySet.list.push(newSet);
        await newSet.save();
        existingCache?.quickreply?.add(targetName.toLowerCase());
        return `已导入快速回复「${targetName}」`;
    }

    if (item.type === 'theme') {
        const raw = await readJsonFile(item.file);
        return await importThemeObject(targetName, raw);
    }

    throw new Error('未识别的文件类型');
}

/* ------------------------------------------------------------------ */
/* UI 渲染（共用的卡片表单构建 + 经典全量视图 vs 实验性极速视图）         */
/* ------------------------------------------------------------------ */

function syncWorldDatalist() {
    const dl = modal?.querySelector(`#${WORLD_DATALIST_ID}`);
    if (!dl) return;
    const list = existingCache?.worldList ?? [];
    if (lastDatalistWorldsRef === list) return;
    lastDatalistWorldsRef = list;
    dl.innerHTML = list.map(w => `<option value="${esc(w)}"></option>`).join('');
}

function formatOldCharOptionLabel(ch, { isLatest = false } = {}) {
    const name = String(ch?.name || stripExt(ch?.avatar || '') || '未命名').trim();
    const stem = stripExt(ch?.avatar || '');
    const verInfo = getCharVersionInfo(ch);
    const last = ch?.date_last_chat ? relTime(ch.date_last_chat) : '';
    const parts = [name];
    if (verInfo.displayVersion && !name.toLowerCase().includes(verInfo.displayVersion.slice(1).toLowerCase())) {
        parts.push(verInfo.displayVersion);
    }
    if (isLatest) parts.push('· 最新');
    if (stem && stem !== name) parts.push(`(${stem})`);
    if (last) parts.push(`· ${last}聊过`);
    return parts.join(' ');
}

function renderCharacterExtraHtml(item, existingTagSet) {
    if (item.type !== 'character' || item.status === 'ok') return '';
    const isSkipped = item.action === 'skip';
    const isUpdate = item.action === 'update';
    const disabled = importing || isSkipped;

    const wName = String(item.targetWorldName ?? '');
    const worldExists = Boolean(wName.trim() && existingCache?.worldinfo?.has(wName.trim().toLowerCase()));
    const matches = Array.isArray(item.matchedChars) ? item.matchedChars : [];
    const targetChar = resolveUpdateTargetChar(item);
    const hasMatch = matches.length > 0 || Boolean(isUpdate && targetChar);

    let modeSwitchHtml = '';
    if (hasMatch && !isSkipped) {
        const hitName = String(targetChar?.name || item.targetName || '').trim();
        const verCmp = targetChar ? compareIncomingCardVersion(item.targetName, item.characterVersion, targetChar) : null;
        const isOlder = verCmp?.relation === 'older';
        const isNewer = verCmp?.relation === 'newer';
        const multiHint = matches.length > 1 ? ` · ${matches.length}版` : '';

        let verBadgeHtml = '';
        if (isNewer && verCmp.incomingLabel && verCmp.existingLabel) {
            verBadgeHtml = `<span class="st-imp-ver-badge is-newer">${esc(verCmp.existingLabel)} → ${esc(verCmp.incomingLabel)}</span>`;
        } else if (isNewer && verCmp.incomingLabel) {
            verBadgeHtml = `<span class="st-imp-ver-badge is-newer">新版 ${esc(verCmp.incomingLabel)}</span>`;
        } else if (isOlder) {
            const label = verCmp.existingLabel ? `低于 ${verCmp.existingLabel}` : '版本较旧';
            verBadgeHtml = `<span class="st-imp-ver-badge is-older">${esc(label)}</span>`;
        }

        modeSwitchHtml = `
            <div class="st-imp-mode-wrap">
                <div class="st-imp-mode-head">
                    <span class="st-imp-mode-match">
                        <i class="fa-solid fa-arrows-rotate"></i>
                        <span>已有「<strong>${esc(hitName)}</strong>」${multiHint}</span>
                    </span>
                    ${verBadgeHtml}
                </div>
                <div class="st-imp-mode-cards">
                    <button type="button" class="st-imp-mode-card${isUpdate ? ' is-active' : ''}" data-act="enter-update" data-id="${item.id}"${disabled ? ' disabled' : ''}>
                        <div class="st-imp-mode-t">
                            <span class="st-imp-mode-radio" aria-hidden="true"></span>
                            <strong>更新旧卡</strong>
                            ${isOlder ? '' : '<em class="st-imp-mode-tag">推荐</em>'}
                        </div>
                        <div class="st-imp-mode-s">保留聊天与收藏</div>
                    </button>
                    <button type="button" class="st-imp-mode-card${!isUpdate ? ' is-active' : ''}" data-act="exit-update" data-id="${item.id}"${disabled ? ' disabled' : ''}>
                        <div class="st-imp-mode-t">
                            <span class="st-imp-mode-radio" aria-hidden="true"></span>
                            <strong>另存新卡</strong>
                            ${isOlder ? '<em class="st-imp-mode-tag">推荐</em>' : ''}
                        </div>
                        <div class="st-imp-mode-s">不动旧卡，新建</div>
                    </button>
                </div>
            </div>`;
    }

    let bodyHtml = '';

    if (isUpdate) {
        const targetList = matches.length > 0 ? matches : targetChar ? [targetChar] : [];
        const oldWorld = String(targetChar?.data?.extensions?.world ?? '').trim();
        const targetSelectorHtml =
            targetList.length > 1
                ? `<div class="st-imp-update-head">
                       <div class="st-imp-update-target">
                           <span>替换目标：</span>
                           <select class="st-imp-target-sel" data-field="update-target" data-id="${item.id}"${disabled ? ' disabled' : ''}>
                               ${targetList
                                   .map(
                                       (c, idx) =>
                                           `<option value="${esc(c.avatar)}"${c.avatar === item.updateTargetAvatar ? ' selected' : ''}>${esc(formatOldCharOptionLabel(c, { isLatest: idx === 0 && targetList.length > 1 }))}</option>`,
                                   )
                                   .join('')}
                           </select>
                       </div>
                   </div>`
                : '';

        const updateWorldHtml = item.hasCharacterBook
            ? `<div class="st-imp-update-world-box">
                   <div class="st-imp-update-world">
                       <span class="st-imp-rename-lab">世界书（${item.bookEntryCount} 条）</span>
                       <div class="st-seg st-imp-uw-seg">
                           <button type="button" data-act="set-update-world" data-mode="import-new" data-id="${item.id}" class="${item.updateWorldMode === 'import-new' ? 'is-active' : ''}"${disabled ? ' disabled' : ''}>用新版</button>
                           <button type="button" data-act="set-update-world" data-mode="keep" data-id="${item.id}" class="${item.updateWorldMode !== 'import-new' ? 'is-active' : ''}"${disabled ? ' disabled' : ''}>留旧书</button>
                       </div>
                   </div>
               </div>`
            : `<div class="st-imp-rename-row">
                   <label class="st-imp-rename-lab">世界书</label>
                   <input type="text" class="st-imp-world-input" list="${WORLD_DATALIST_ID}" data-id="${item.id}" value="${esc(wName)}" placeholder="${
                       oldWorld ? `保持「${esc(oldWorld)}」` : '留空保持原绑定…'
                   }"${disabled ? ' disabled' : ''}>
               </div>`;

        bodyHtml = `
            <div class="st-imp-update-box${item.backupOld ? '' : ' is-direct'}">
                ${targetSelectorHtml}
                <div class="st-imp-update-opt">
                    <div class="st-imp-update-opt-main">
                        <label class="st-imp-chk">
                            <input type="checkbox" data-field="update-backup" data-id="${item.id}"${item.backupOld ? ' checked' : ''}${disabled ? ' disabled' : ''}>
                            <span>备份旧版</span>
                        </label>
                        <button type="button" class="st-imp-link-btn" data-act="export-old-char" data-id="${item.id}"${disabled ? ' disabled' : ''} title="将旧版角色卡 PNG 导出到本地">
                            <i class="fa-solid fa-download"></i> 导出旧卡
                        </button>
                    </div>
                    ${item.backupOld ? '' : '<span class="st-imp-update-hint is-direct">不备份，确认后直接替换原卡</span>'}
                </div>
                ${updateWorldHtml}
            </div>`;
    } else if (item.hasCharacterBook) {
        bodyHtml = `
            <div class="st-imp-subrow">
                <label class="st-imp-chk">
                    <input type="checkbox" data-field="import-world" data-id="${item.id}"${item.importWorldBook ? ' checked' : ''}${disabled ? ' disabled' : ''}>
                    <span>导入世界书（${item.bookEntryCount} 条）</span>
                </label>
                <div class="st-imp-world-edit">
                    <label class="st-imp-rename-lab">世界书名</label>
                    <input type="text" class="st-imp-world-input" data-id="${item.id}" value="${esc(wName)}" placeholder="输入世界书名称…"${disabled || !item.importWorldBook ? ' disabled' : ''}>
                    ${
                        worldExists && item.importWorldBook && !disabled
                            ? `<span class="st-imp-world-note is-safe">同名将自动另存新名，不覆盖旧书</span>`
                            : ''
                    }
                </div>
            </div>`;
    } else {
        bodyHtml = `
            <div class="st-imp-rename-row">
                <label class="st-imp-rename-lab">绑定世界书</label>
                <input type="text" class="st-imp-world-input" list="${WORLD_DATALIST_ID}" data-id="${item.id}" value="${esc(wName)}" placeholder="留空不修改，或选择已有世界书…"${disabled ? ' disabled' : ''}>
            </div>`;
    }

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
                    <button type="button" class="st-imp-tag-pill${on ? ' is-on' : ''}${exists ? ' is-known' : ''}" data-act="toggle-tag" data-id="${item.id}" data-tag-name="${esc(t)}"${disabled ? ' disabled' : ''} title="${exists ? '库中已有此标签 · ' : ''}点击切换是否导入">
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
                        <span>作者标签（${checkedCount}/${tags.length}）</span>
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

    return modeSwitchHtml + bodyHtml + tagsRowHtml;
}

function buildStateHtml(item, { hasConflict }) {
    if (item.status === 'ok') {
        return `<span class="st-imp-state is-ok"><i class="fa-solid fa-circle-check"></i> ${esc(item.message || '已完成')}</span>`;
    }
    if (item.status === 'running') {
        const runText = item.action === 'update' ? '更新中' : '导入中';
        return `<span class="st-imp-state is-run"><i class="fa-solid fa-spinner fa-spin"></i> ${runText}</span>`;
    }
    if (item.status === 'error') {
        return `<span class="st-imp-state is-err" title="${esc(item.message || '失败')}"><i class="fa-solid fa-triangle-exclamation"></i> ${esc(item.message || '失败')}</span>`;
    }
    if (item.action === 'skip') {
        return `<span class="st-imp-state is-skip">已跳过</span>`;
    }
    if (item.conflict?.blocking) {
        const blockText =
            item.conflict.kind === 'empty'
                ? '名称为空'
                : item.conflict.kind === 'update-dup'
                  ? '更新目标重复'
                  : '同名冲突';
        return `<span class="st-imp-state is-err"><i class="fa-solid fa-circle-exclamation"></i> ${blockText}</span>`;
    }
    if (item.type === 'character' && item.action === 'update') {
        return item.backupOld
            ? `<span class="st-imp-state is-update"><i class="fa-solid fa-arrows-rotate"></i> 将备份更新</span>`
            : `<span class="st-imp-state is-warn"><i class="fa-solid fa-triangle-exclamation"></i> 将直接替换</span>`;
    }
    if (hasConflict) {
        if (item.type === 'character' && item.matchedChars?.length > 0) {
            return `<span class="st-imp-state is-notice"><i class="fa-solid fa-arrows-rotate"></i> 可更新旧卡</span>`;
        }
        return `<span class="st-imp-state is-notice"><i class="fa-solid fa-circle-info"></i> 同名提示</span>`;
    }
    return `<span class="st-imp-state is-ready"><i class="fa-solid fa-circle-check"></i> 可导入</span>`;
}

function buildConflictBarHtml(item) {
    const isDone = item.status === 'ok';
    const isSkipped = item.action === 'skip';
    const hasConflict = !!item.conflict && !isSkipped && !isDone;
    if (!hasConflict || item.status === 'running') return '';

    // 匹配到同名旧卡的角色卡已在卡片顶部展示清晰的「更新已有旧卡 / 作为新卡另存」模式选择卡，
    // 仅在阻塞错误（名称为空、多个项指向同一旧卡、UI 主题冲突）或非角色卡冲突时展示提示条，消除重复与干扰。
    const hasCharModeCards =
        item.type === 'character' && ((item.matchedChars?.length ?? 0) > 0 || item.action === 'update');
    if (hasCharModeCards && !item.conflict.blocking) return '';

    return `<div class="st-imp-warnbar${item.conflict.blocking ? ' is-blocking' : ''}">
        <span class="st-imp-warntxt">
            <i class="fa-solid ${item.conflict.blocking ? 'fa-circle-exclamation' : 'fa-circle-info'}"></i>
            ${esc(item.conflict.reason)}
        </span>
        <div class="st-imp-warnacts">
            ${
                item.conflict.kind === 'update-dup'
                    ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="exit-update" data-id="${item.id}">改为新卡</button>`
                    : item.conflict.kind !== 'empty'
                      ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="auto-rename" data-id="${item.id}">自动改名</button>`
                      : ''
            }
            <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-skip" data-id="${item.id}">跳过</button>
        </div>
    </div>`;
}

function buildFullItemRowHtml(item, existingTagSet, { allowCollapseBtn = false } = {}) {
    const meta = TYPE_META[item.type] ?? TYPE_META.unknown;
    const isDone = item.status === 'ok';
    const isError = item.status === 'error';
    const isSkipped = item.action === 'skip';
    const isUpdate = item.type === 'character' && item.action === 'update' && !isDone;
    const hasConflict = !!item.conflict && !isSkipped && !isDone;
    const showInlineAutoRename =
        !isUpdate &&
        !isSkipped &&
        item.type === 'character' &&
        hasConflict &&
        item.conflict.kind !== 'empty';

    if (isDone) {
        return `
            <div class="st-imp-row is-done" data-row-id="${item.id}">
                <div class="st-imp-row-top">
                    <span class="st-imp-badge is-${meta.tone}"><i class="${meta.icon}"></i> ${meta.label}</span>
                    <span class="st-imp-file" title="${esc(item.file.name)}">${esc(item.targetName)}</span>
                    <span class="st-imp-state is-ok"><i class="fa-solid fa-circle-check"></i> ${esc(item.message || '已完成')}</span>
                    <button type="button" class="st-icon-btn st-imp-rm" data-act="remove" data-id="${item.id}" title="移出队列"${importing ? ' disabled' : ''}>
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>`;
    }

    const statusHtml = buildStateHtml(item, { hasConflict });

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

    const conflictBar = buildConflictBarHtml(item);
    const displayTitle = String(item.targetName || item.originalName || item.file?.name || '未命名').trim();
    const nameLab = item.type === 'theme' ? '主题名' : '名称';
    const metaSub = item.detail || '';

    return `
        <div class="st-imp-row${isUpdate ? ' is-updating' : ''}${hasConflict && item.conflict.blocking ? ' is-conflict' : ''}${isError ? ' is-error' : ''}${isSkipped ? ' is-skipped' : ''}" data-row-id="${item.id}">
            <div class="st-imp-row-main">
                <div class="st-imp-row-head">
                    <div class="st-imp-row-top">
                        ${typeOptions}
                        <span class="st-imp-file" title="${esc(item.file.name)}">${esc(displayTitle)}</span>
                        ${statusHtml}
                        ${
                            allowCollapseBtn && !isError && !item.conflict?.blocking
                                ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-expand" data-id="${item.id}">收起</button>`
                                : ''
                        }
                        <button type="button" class="st-icon-btn st-imp-rm" data-act="remove" data-id="${item.id}" title="移出队列"${importing ? ' disabled' : ''}>
                            <i class="fa-solid fa-xmark"></i>
                        </button>
                    </div>
                    ${metaSub ? `<div class="st-imp-row-sub" title="${esc(item.file.name)}">${esc(metaSub)}</div>` : ''}
                </div>
                ${item.type === 'character' ? renderCharacterExtraHtml(item, existingTagSet) : ''}
                <div class="st-imp-rename-row">
                    <label class="st-imp-rename-lab">${nameLab}</label>
                    <input type="text" class="st-imp-name-input" data-id="${item.id}" value="${esc(item.targetName)}" placeholder="输入名称…"${importing || isSkipped ? ' disabled' : ''}>
                    ${
                        showInlineAutoRename
                            ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="auto-rename" data-id="${item.id}"${importing ? ' disabled' : ''} title="为新卡追加编号避免同名">自动命名</button>`
                            : ''
                    }
                    ${
                        queue.length > 1 || isSkipped
                            ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-skip" data-id="${item.id}"${importing ? ' disabled' : ''}>
                                   ${isSkipped ? '恢复' : '跳过'}
                               </button>`
                            : ''
                    }
                </div>
                ${conflictBar}
            </div>
        </div>`;
}

function buildCompactRowHtml(item) {
    const meta = TYPE_META[item.type] ?? TYPE_META.unknown;
    const isDone = item.status === 'ok';
    const isError = item.status === 'error';
    const isSkipped = item.action === 'skip';
    const isUpdate = item.type === 'character' && item.action === 'update' && !isDone;
    const hasConflict = !!item.conflict && !isSkipped && !isDone;
    const stateHtml = buildStateHtml(item, { hasConflict });

    if (isDone) return buildFullItemRowHtml(item, new Set(), { allowCollapseBtn: false });

    const wiBtn =
        item.hasCharacterBook && !isUpdate
            ? `<button type="button" class="st-imp-wi-pill${item.importWorldBook ? ' is-on' : ''}" data-act="toggle-world-inline" data-id="${item.id}"${importing || isSkipped ? ' disabled' : ''} title="点击切换是否导入内嵌世界书">
                   <i class="fa-solid fa-book-atlas"></i> ${item.bookEntryCount} 条
               </button>`
            : '';

    const canOfferUpdate = item.type === 'character' && ((item.matchedChars?.length ?? 0) > 0 || isUpdate);
    const quickConflict =
        (hasConflict || isUpdate) && item.status !== 'running'
            ? `${
                  canOfferUpdate
                      ? `<button type="button" class="st-btn ${isUpdate ? 'st-btn-primary' : 'st-btn-ghost'} st-btn-xs" data-act="toggle-update" data-id="${item.id}">${
                            isUpdate ? '改为新卡' : '更新旧卡'
                        }</button>`
                      : ''
              }${
                  !isUpdate && item.conflict && item.conflict.kind !== 'empty'
                      ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="auto-rename" data-id="${item.id}" title="自动改名">改名</button>`
                      : ''
              }`
            : '';

    return `
        <div class="st-imp-row is-compact${isUpdate ? ' is-updating' : ''}${hasConflict && item.conflict.blocking ? ' is-conflict' : ''}${isError ? ' is-error' : ''}${isSkipped ? ' is-skipped' : ''}" data-row-id="${item.id}">
            <div class="st-imp-row-top">
                <span class="st-imp-badge is-${meta.tone}"><i class="${meta.icon}"></i> ${meta.label}</span>
                <span class="st-imp-file" title="${esc(item.file.name)} → ${esc(item.targetName)}">${esc(item.targetName)}</span>
                ${wiBtn}
                ${stateHtml}
                ${quickConflict}
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-expand" data-id="${item.id}" title="展开编辑">编辑</button>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-skip" data-id="${item.id}"${importing ? ' disabled' : ''}>${isSkipped ? '恢复' : '跳过'}</button>
                <button type="button" class="st-icon-btn st-imp-rm" data-act="remove" data-id="${item.id}" title="移出队列"${importing ? ' disabled' : ''}>
                    <i class="fa-solid fa-xmark"></i>
                </button>
            </div>
        </div>`;
}

function buildBatchControlsHtml(stats, { busy = false, showCompactToggle = false, isCompactNow = false } = {}) {
    if (queue.length <= 1) return '';

    const pendingItems = queue.filter(i => i.status !== 'ok' && i.action !== 'skip' && i.type !== 'unknown');
    let matchedCount = 0;
    let updatingCount = 0;
    let backupOnCount = 0;
    let pendingTaggedCount = 0;
    let nonUpdateConflictCount = 0;

    for (let i = 0; i < pendingItems.length; i++) {
        const it = pendingItems[i];
        const isChar = it.type === 'character';
        const isUpdate = isChar && it.action === 'update';
        const hasMatch = isChar && ((it.matchedChars?.length ?? 0) > 0 || Boolean(it.updateTargetAvatar));
        if (hasMatch) {
            matchedCount += 1;
            if (isUpdate) {
                updatingCount += 1;
                if (it.backupOld) backupOnCount += 1;
            }
        }
        if (isChar && (it.embeddedTags?.length ?? 0) > 0) {
            pendingTaggedCount += 1;
        }
        if (it.conflict && !isUpdate) {
            nonUpdateConflictCount += 1;
        }
    }

    const savingNewCount = Math.max(0, matchedCount - updatingCount);
    const directReplaceCount = Math.max(0, updatingCount - backupOnCount);
    const backupChecked = updatingCount > 0 ? backupOnCount === updatingCount : batchBackupOld;

    const hasWorldSetting = stats.pendingWorldBooks >= 2;
    const hasTagSetting = pendingTaggedCount >= 2;
    const hasRenameSetting = nonUpdateConflictCount > 0 || autoRenameConflicts || matchedCount > 0;
    const hasListSetting = stats.ok > 0 || showCompactToggle || queue.length >= 4;
    const hasAnyBatchSetting =
        matchedCount > 0 || hasRenameSetting || hasWorldSetting || hasTagSetting || hasListSetting;

    // 折叠态微缩状态摘要（不展开也能一眼看到当前生效策略）
    const briefParts = [];
    if (matchedCount > 0) briefParts.push(backupChecked ? '备份' : '不备份');
    if (hasWorldSetting) briefParts.push(stats.pendingWorldBooksOn > 0 ? '书开' : '书关');
    if (hasTagSetting) {
        briefParts.push(globalTagMode === 'all' ? '标全' : globalTagMode === 'existing' ? '标已有' : '标关');
    }
    const briefHtml =
        briefParts.length > 0 ? `<span class="st-imp-bset-brief">${esc(briefParts.join('·'))}</span>` : '';

    // 1. 顶部筛选 + 批量设置折叠入口（单行）
    const showFilterPills = queue.length >= 3 || stats.ok > 0 || stats.error > 0 || stats.conflict > 0;
    const conflictPillLabel = matchedCount > 0 && matchedCount === stats.conflict ? '可更新' : '可更新/同名';
    const topBarHtml =
        showFilterPills || hasAnyBatchSetting
            ? `<div class="st-imp-qfilters">
                   <div class="st-imp-qfilter-pills">
                       ${
                           showFilterPills
                               ? `<button type="button" class="st-imp-qf-btn${queueFilter === 'all' ? ' is-active' : ''}" data-qfilter="all">全部 (${stats.total})</button>
                                  <button type="button" class="st-imp-qf-btn${queueFilter === 'pending' ? ' is-active' : ''}" data-qfilter="pending">待处理 (${stats.pending})</button>
                                  ${
                                      stats.conflict > 0 || queueFilter === 'conflict'
                                          ? `<button type="button" class="st-imp-qf-btn${queueFilter === 'conflict' ? ' is-active' : ''}" data-qfilter="conflict">${conflictPillLabel} (${stats.conflict})</button>`
                                          : ''
                                  }
                                  ${
                                      stats.error > 0 || queueFilter === 'error'
                                          ? `<button type="button" class="st-imp-qf-btn${queueFilter === 'error' ? ' is-active' : ''}${stats.error > 0 ? ' has-err' : ''}" data-qfilter="error">失败 (${stats.error})</button>`
                                          : ''
                                  }`
                               : ''
                       }
                   </div>
                   ${
                       hasAnyBatchSetting
                           ? `<button type="button" class="st-imp-bset-toggle${batchSettingsOpen ? ' is-open' : ''}${!backupChecked && updatingCount > 0 ? ' is-warn' : ''}" data-act="toggle-batch-settings" aria-expanded="${batchSettingsOpen ? 'true' : 'false'}">
                                  <i class="fa-solid fa-sliders"></i>
                                  <span>批量设置</span>
                                  ${briefHtml}
                                  <i class="fa-solid fa-chevron-${batchSettingsOpen ? 'up' : 'down'} st-imp-bset-caret"></i>
                              </button>`
                           : ''
                   }
               </div>`
            : '';

    // 2. 命中可更新旧卡时的超紧凑单行预设条（使用次级分段控件，绝不用主色实心大按钮防误触）
    let quickMatchHtml = '';
    if (matchedCount > 0) {
        let statusText = '';
        if (updatingCount === matchedCount) {
            statusText =
                directReplaceCount > 0
                    ? `${matchedCount} 张旧卡 · 将不备份替换`
                    : `${matchedCount} 张旧卡 · 将全部备份更新`;
        } else if (updatingCount === 0) {
            statusText = `${matchedCount} 张旧卡 · 当前全部另存`;
        } else {
            statusText = `${matchedCount} 张旧卡（${updatingCount} 更新 / ${savingNewCount} 另存）`;
        }

        quickMatchHtml = `
            <div class="st-imp-qmatch-bar${directReplaceCount > 0 ? ' is-warn' : ''}">
                <span class="st-imp-qmatch-txt">
                    <i class="fa-solid ${directReplaceCount > 0 ? 'fa-triangle-exclamation' : 'fa-arrows-rotate'}"></i>
                    <span>${esc(statusText)}</span>
                </span>
                <div class="st-seg st-imp-qmatch-seg" role="group" aria-label="批量预设旧卡处理方式">
                    <button type="button" data-act="batch-update-all" class="${updatingCount === matchedCount ? 'is-active' : ''}"${busy ? ' disabled' : ''}>全部更新</button>
                    <button type="button" data-act="batch-update-cancel" class="${updatingCount === 0 ? 'is-active' : ''}"${busy ? ' disabled' : ''}>全部另存</button>
                </div>
            </div>`;
    }

    // 3. 可折叠「批量设置」面板（每项附 1 行直白说明）
    let panelHtml = '';
    if (batchSettingsOpen && hasAnyBatchSetting) {
        const rows = [];

        if (matchedCount > 0) {
            rows.push(`
                <div class="st-imp-bset-row">
                    <div class="st-imp-bset-info">
                        <strong>更新前备份旧版</strong>
                        <span>旧卡和旧世界书按时间改名归档至「备份」，防止误改</span>
                    </div>
                    <label class="st-imp-chk st-imp-bset-chk">
                        <input type="checkbox" data-field="batch-update-backup"${backupChecked ? ' checked' : ''}${busy ? ' disabled' : ''}>
                        <span>${backupChecked ? '已开启' : '不备份'}</span>
                    </label>
                </div>`);
        }

        if (hasRenameSetting) {
            rows.push(`
                <div class="st-imp-bset-row">
                    <div class="st-imp-bset-info">
                        <strong>新卡重名自动编号</strong>
                        <span>另存新卡若重名，自动加 (2)、(3) 区分，不影响更新项</span>
                    </div>
                    <label class="st-imp-chk st-imp-bset-chk">
                        <input type="checkbox" data-field="auto-rename-mode"${autoRenameConflicts ? ' checked' : ''}${busy ? ' disabled' : ''}>
                        <span>${autoRenameConflicts ? '已开启' : '关闭'}</span>
                    </label>
                </div>`);
        }

        if (hasWorldSetting) {
            rows.push(`
                <div class="st-imp-bset-row">
                    <div class="st-imp-bset-info">
                        <strong>内嵌世界书（已选 ${stats.pendingWorldBooksOn}/${stats.pendingWorldBooks}）</strong>
                        <span>仅作用于新导入角色卡，同名自动另存新名，不覆盖原世界书</span>
                    </div>
                    <div class="st-seg st-imp-bset-seg">
                        <button type="button" data-act="batch-world-on" class="${stats.pendingWorldBooksOn === stats.pendingWorldBooks ? 'is-active' : ''}"${busy ? ' disabled' : ''}>全部导入</button>
                        <button type="button" data-act="batch-world-off" class="${stats.pendingWorldBooksOn === 0 ? 'is-active' : ''}"${busy ? ' disabled' : ''}>全部不导入</button>
                    </div>
                </div>`);
        }

        if (hasTagSetting) {
            rows.push(`
                <div class="st-imp-bset-row">
                    <div class="st-imp-bset-info">
                        <strong>作者自带标签</strong>
                        <span>控制是否将角色卡自带标签写入你的标签库</span>
                    </div>
                    <div class="st-seg st-imp-bset-seg">
                        <button type="button" data-gtag-mode="none" class="${globalTagMode === 'none' ? 'is-active' : ''}"${busy ? ' disabled' : ''}>不导入</button>
                        <button type="button" data-gtag-mode="existing" class="${globalTagMode === 'existing' ? 'is-active' : ''}"${busy ? ' disabled' : ''}>仅已有</button>
                        <button type="button" data-gtag-mode="all" class="${globalTagMode === 'all' ? 'is-active' : ''}"${busy ? ' disabled' : ''}>全部</button>
                    </div>
                </div>`);
        }

        if (hasListSetting) {
            rows.push(`
                <div class="st-imp-bset-row">
                    <div class="st-imp-bset-info">
                        <strong>列表显示</strong>
                        <span>筛选已完成项或切换列表紧凑度</span>
                    </div>
                    <div class="st-imp-bset-listops">
                        <label class="st-imp-chk">
                            <input type="checkbox" data-field="hide-done"${hideDoneInQueue ? ' checked' : ''}>
                            <span>隐藏已完成</span>
                        </label>
                        ${
                            showCompactToggle
                                ? `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="toggle-full-view">
                                       <i class="fa-solid ${isCompactNow ? 'fa-expand' : 'fa-compress'}"></i>
                                       <span>${isCompactNow ? '完整卡片' : '紧凑列表'}</span>
                                   </button>`
                                : ''
                        }
                    </div>
                </div>`);
        }

        panelHtml = `
            <div class="st-imp-bset-panel">
                ${rows.join('')}
                <div class="st-imp-bset-note">
                    <i class="fa-solid fa-circle-info"></i>
                    <span>以上仅预设处理方式，点击底部「确认」后才会执行</span>
                </div>
            </div>`;
    }

    return topBarHtml + quickMatchHtml + panelHtml;
}

function renderClassicHeroHtml() {
    return `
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
                    <i class="fa-solid fa-folder-open"></i> 选择文件（支持多选）
                </button>
                <button type="button" class="st-btn st-btn-ghost" data-imp-tab="url">
                    <i class="fa-solid fa-link"></i> 从外部链接导入
                </button>
            </div>
            <div class="st-imp-hero-hint">导入前可修改名称、绑定世界书或选择是否保留作者标签</div>
        </div>`;
}

function updateFooterClassic() {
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
    const updateItems = pendingItems.filter(i => i.type === 'character' && i.action === 'update');
    const updateDirectCount = updateItems.filter(i => !i.backupOld).length;
    const newImportCount = pendingItems.length - updateItems.length;
    const noticeCount = pendingItems.filter(i => i.conflict && !i.conflict.blocking && i.action !== 'update').length;

    if (queue.length === 0) {
        summaryEl.textContent = '支持拖入或选择单个 / 多个文件';
        footBtns.innerHTML = `
            <button type="button" class="st-btn st-btn-ghost" data-act="close">关闭</button>
            <button type="button" class="st-btn st-btn-primary" data-act="confirm" disabled>确认导入</button>`;
        return;
    }

    if (!importing && pendingItems.length === 0 && doneItems.length > 0) {
        summaryEl.textContent = `处理完成：成功 ${doneItems.length} 项${skippedItems.length ? `，已跳过 ${skippedItems.length} 项` : ''}`;
        footBtns.innerHTML = `
            <button type="button" class="st-btn st-btn-ghost" data-act="clear-queue">清空并继续添加</button>
            <button type="button" class="st-btn st-btn-primary" data-act="close">完成并关闭</button>`;
        return;
    }

    if (importing) {
        summaryEl.textContent = `正在处理（已完成 ${doneItems.length} / ${doneItems.length + pendingItems.length}）…`;
    } else if (blockingItems.length > 0) {
        const reasons = [];
        if (blockingConflict.length > 0) reasons.push(`${blockingConflict.length} 项冲突`);
        if (blockingEmpty.length > 0) reasons.push(`${blockingEmpty.length} 项名称为空`);
        summaryEl.textContent = `存在 ${reasons.join('、')}，请调整或跳过后再继续`;
    } else {
        const parts = [];
        if (newImportCount > 0) parts.push(`新导入 ${newImportCount} 项`);
        if (updateItems.length > 0) {
            parts.push(
                updateDirectCount > 0
                    ? `更新 ${updateItems.length} 张旧卡（含 ${updateDirectCount} 张直接替换）`
                    : `备份并更新 ${updateItems.length} 张旧卡`,
            );
        }
        if (parts.length === 0) parts.push(`准备导入 ${pendingItems.length} 项`);
        if (doneItems.length > 0) parts.push(`已完成 ${doneItems.length} 项`);
        if (errorItems.length > 0) parts.push(`失败 ${errorItems.length} 项`);
        if (noticeCount > 0) parts.push(`${noticeCount} 项有同名提示`);
        summaryEl.textContent = parts.join(' · ');
    }

    const disabled = importing || pendingItems.length === 0 || blockingItems.length > 0;
    summaryEl.classList.toggle('is-warn', !importing && updateDirectCount > 0);
    const btnText = importing
        ? '正在处理…'
        : errorItems.length > 0 && pendingItems.length === errorItems.length
          ? `重试失败项（${errorItems.length}）`
          : updateItems.length > 0 && newImportCount === 0
            ? `确认更新（${updateItems.length}）`
            : updateItems.length > 0
              ? `确认导入并更新（${pendingItems.length}）`
              : `确认导入（${pendingItems.length}）`;

    footBtns.innerHTML = `
        <button type="button" class="st-btn st-btn-ghost" data-act="close"${importing ? ' disabled' : ''}>${doneItems.length > 0 ? '关闭' : '取消'}</button>
        <button type="button" class="st-btn st-btn-primary" data-act="confirm"${disabled ? ' disabled' : ''}>${esc(btnText)}</button>`;
}

function renderModalClassic() {
    const controlsEl = modal.querySelector('.st-imp-controls');
    const listEl = modal.querySelector('.st-imp-list');
    const footEl = modal.querySelector('.st-imp-foot');
    const urlPane = modal.querySelector('.st-imp-url-pane');

    modal.classList.remove('is-exp-fast');
    vImp.active = false;
    vImp.items = [];
    vImp.vrowsEl = null;
    vImp.lastItemsRef = null;
    listEl.style.paddingTop = '';
    listEl.style.paddingBottom = '';

    const isUrlTab = activeTab === 'url';
    modal.classList.toggle('has-queue', !isUrlTab && queue.length > 0);
    listEl.hidden = isUrlTab;
    footEl.hidden = isUrlTab;
    urlPane.hidden = !isUrlTab;

    if (isUrlTab) {
        if (controlsEl) {
            controlsEl.hidden = true;
            controlsEl.innerHTML = '';
        }
        renderUrlLog();
        return;
    }

    if (queue.length === 0) {
        if (controlsEl) {
            controlsEl.hidden = true;
            controlsEl.innerHTML = '';
        }
        listEl.innerHTML = renderClassicHeroHtml();
        updateFooterClassic();
        return;
    }

    const stats = getQueueStatsFast();
    const barsHtml = buildBatchControlsHtml(stats, { busy: importing, showCompactToggle: false, isCompactNow: false });
    if (controlsEl) {
        controlsEl.hidden = !barsHtml;
        controlsEl.innerHTML = barsHtml;
    }

    const existingTagSet = getExistingTagLowerSet();
    const visibleItems = getFilteredQueueFast();
    if (visibleItems.length === 0) {
        listEl.innerHTML = `
            <div class="st-imp-empty-filter">
                <i class="fa-regular fa-circle-check"></i>
                <span>当前筛选下没有项目</span>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-qfilter="all">查看全部（${queue.length}）</button>
            </div>`;
    } else {
        listEl.innerHTML = visibleItems.map(item => buildFullItemRowHtml(item, existingTagSet)).join('');
    }
    updateFooterClassic();
}

/* ---------- 实验性极速批量模式 UI（仅在开启实验选项后启用） ---------- */

function getQueueStatsFast() {
    let ok = 0;
    let error = 0;
    let skipped = 0;
    let pending = 0;
    let conflict = 0;
    let blockingConflict = 0;
    let blockingEmpty = 0;
    let notice = 0;
    let updatingCount = 0;
    let updateDirectCount = 0;
    let hasPendingTaggedChars = false;
    let pendingWorldBooks = 0;
    let pendingWorldBooksOn = 0;
    let conflictWorldCount = 0;
    let renameNeededConflicts = 0;
    const worldSet = existingCache?.worldinfo;

    for (let i = 0; i < queue.length; i++) {
        const item = queue[i];
        if (item.status === 'ok') {
            ok += 1;
            continue;
        }
        if (item.action === 'skip' || item.type === 'unknown') {
            skipped += 1;
            continue;
        }
        if (item.status === 'error') error += 1;
        pending += 1;

        const isUpdate = item.type === 'character' && item.action === 'update';
        if (isUpdate) {
            updatingCount += 1;
            if (!item.backupOld) updateDirectCount += 1;
        }

        if (item.type === 'character') {
            if ((item.embeddedTags?.length ?? 0) > 0) hasPendingTaggedChars = true;
            if (item.hasCharacterBook && !isUpdate) {
                pendingWorldBooks += 1;
                if (item.importWorldBook) pendingWorldBooksOn += 1;
            }
            const willWriteWorld = isUpdate ? item.updateWorldMode === 'import-new' : item.importWorldBook;
            if (
                worldSet &&
                item.hasCharacterBook &&
                willWriteWorld &&
                item.targetWorldName?.trim() &&
                worldSet.has(item.targetWorldName.trim().toLowerCase())
            ) {
                conflictWorldCount += 1;
            }
        }
        if (item.conflict) {
            conflict += 1;
            if (!isUpdate) renameNeededConflicts += 1;
            if (item.conflict.blocking) {
                if (item.conflict.kind === 'empty') blockingEmpty += 1;
                else blockingConflict += 1;
            } else if (!isUpdate) {
                notice += 1;
            }
        }
    }

    return {
        total: queue.length,
        ok,
        error,
        skipped,
        pending,
        conflict,
        updatingCount,
        updateDirectCount,
        blockingTotal: blockingConflict + blockingEmpty,
        blockingConflict,
        blockingEmpty,
        notice,
        hasPendingTaggedChars,
        pendingWorldBooks,
        pendingWorldBooksOn,
        totalRenameNeeded: renameNeededConflicts + conflictWorldCount,
    };
}

function getFilteredQueueFast() {
    if (queueFilter === 'all' && !hideDoneInQueue) return queue;
    const out = [];
    for (let i = 0; i < queue.length; i++) {
        const item = queue[i];
        if (hideDoneInQueue && item.status === 'ok') continue;
        if (queueFilter === 'conflict') {
            if (!(item.status !== 'ok' && item.action !== 'skip' && item.conflict)) continue;
        } else if (queueFilter === 'error') {
            if (item.status !== 'error') continue;
        } else if (queueFilter === 'pending') {
            if (!(item.status !== 'ok' && item.action !== 'skip' && item.type !== 'unknown')) continue;
        }
        out.push(item);
    }
    return out;
}

function renderProgressBarFast(stats = null) {
    if (!modal) return;
    const bar = modal.querySelector('.st-imp-progress');
    if (!bar) return;

    const busy = scanning || importing || finishingBatch;
    const s = stats || getQueueStatsFast();
    const show = scanning || importing || finishingBatch || s.ok > 0 || s.error > 0;
    bar.hidden = !show;
    if (!show) return;

    let pct = 0;
    let labelHtml = '';
    let actHtml = '';

    if (scanning) {
        const total = Math.max(1, scanTotal);
        pct = Math.min(100, Math.round((scanDone / total) * 100));
        labelHtml = `<i class="fa-solid fa-spinner fa-spin"></i> 正在扫描文件：<strong>${scanDone}</strong> / ${scanTotal}`;
        actHtml = `<button type="button" class="st-btn st-btn-ghost st-btn-xs" data-act="cancel-scan">停止扫描</button>`;
    } else if (finishingBatch) {
        pct = 100;
        labelHtml = `<i class="fa-solid fa-spinner fa-spin"></i> 正在刷新列表…`;
    } else if (importing) {
        const total = Math.max(1, batchTargetTotal);
        pct = Math.min(100, Math.round((batchDoneTotal / total) * 100));
        const curHint = batchCurrentLabel ? ` · ${esc(batchCurrentLabel)}` : '';
        labelHtml = `<i class="fa-solid fa-spinner fa-spin"></i> 正在导入：${batchDoneTotal} / ${total} (${pct}%) · 成功 <strong>${s.ok}</strong> · 失败 <strong class="is-err">${s.error}</strong>${curHint}`;
        actHtml = `<button type="button" class="st-btn st-btn-danger st-btn-xs" data-act="cancel-import"${cancelImportRequested ? ' disabled' : ''}>${
            cancelImportRequested ? '正在停止…' : '停止导入'
        }</button>`;
    } else {
        const denom = Math.max(1, s.ok + s.pending);
        pct = Math.min(100, Math.round((s.ok / denom) * 100));
        labelHtml = `已成功 <strong>${s.ok}</strong> · 失败 <strong class="is-err">${s.error}</strong> · 待导入 ${Math.max(0, s.pending - s.error)} · 已跳过 ${s.skipped}（共 ${s.total}）`;
        if (s.error > 0 && !busy) {
            actHtml = `<button type="button" class="st-btn st-btn-primary st-btn-xs" data-act="retry-errors">重试失败项（${s.error}）</button>`;
        }
    }

    bar.innerHTML = `
        <div class="st-imp-prog-top">
            <span class="st-imp-prog-txt">${labelHtml}</span>
            <div class="st-imp-prog-ops">${actHtml}</div>
        </div>
        <div class="st-imp-prog-track"><div class="st-imp-prog-fill" style="width:${pct}%"></div></div>`;
}

function updateFooterFast(stats = null) {
    if (!modal) return;
    const summaryEl = modal.querySelector('.st-imp-summary');
    const footBtns = modal.querySelector('.st-imp-foot-btns');
    if (!summaryEl || !footBtns) return;

    const busy = scanning || importing || finishingBatch;
    if (scanning) {
        summaryEl.textContent = `正在扫描文件（${scanDone} / ${scanTotal}）…`;
        footBtns.innerHTML = `
            <button type="button" class="st-btn st-btn-ghost" data-act="cancel-scan">停止扫描</button>
            <button type="button" class="st-btn st-btn-primary" data-act="confirm" disabled>扫描中…</button>`;
        return;
    }

    if (queue.length === 0) {
        summaryEl.textContent = '支持拖入或选择单个 / 多个文件';
        footBtns.innerHTML = `
            <button type="button" class="st-btn st-btn-ghost" data-act="close">关闭</button>
            <button type="button" class="st-btn st-btn-primary" data-act="confirm" disabled>确认导入</button>`;
        return;
    }

    const s = stats || getQueueStatsFast();
    if (!busy && s.pending === 0 && s.ok > 0) {
        summaryEl.textContent = `导入完成：成功 ${s.ok} 项${s.skipped ? `，已跳过 ${s.skipped} 项` : ''}`;
        footBtns.innerHTML = `
            <button type="button" class="st-btn st-btn-ghost" data-act="clear-queue">清空并继续添加</button>
            <button type="button" class="st-btn st-btn-primary" data-act="close">完成并关闭</button>`;
        return;
    }

    if (finishingBatch) {
        summaryEl.textContent = '正在刷新列表…';
    } else if (importing) {
        summaryEl.textContent = `正在处理（成功 ${s.ok}，失败 ${s.error}，剩余 ${Math.max(0, batchTargetTotal - batchDoneTotal)}）…`;
    } else if (s.blockingTotal > 0) {
        const reasons = [];
        if (s.blockingConflict > 0) reasons.push(`${s.blockingConflict} 项冲突`);
        if (s.blockingEmpty > 0) reasons.push(`${s.blockingEmpty} 项名称为空`);
        summaryEl.textContent = `存在 ${reasons.join('、')}，请调整或跳过后再继续`;
    } else {
        const newImportCount = Math.max(0, s.pending - s.updatingCount);
        const parts = [];
        if (newImportCount > 0) parts.push(`新导入 ${newImportCount} 项`);
        if (s.updatingCount > 0) {
            parts.push(
                s.updateDirectCount > 0
                    ? `更新 ${s.updatingCount} 张旧卡（含 ${s.updateDirectCount} 张直接替换）`
                    : `备份并更新 ${s.updatingCount} 张旧卡`,
            );
        }
        if (parts.length === 0) parts.push(`准备导入 ${s.pending} 项`);
        if (s.ok > 0) parts.push(`已完成 ${s.ok} 项`);
        if (s.error > 0) parts.push(`失败 ${s.error} 项`);
        if (s.notice > 0) parts.push(`${s.notice} 项有同名提示`);
        summaryEl.textContent = parts.join(' · ');
    }

    const newImportCount = Math.max(0, s.pending - s.updatingCount);
    const disabled = busy || s.pending === 0 || s.blockingTotal > 0;
    summaryEl.classList.toggle('is-warn', !busy && s.updateDirectCount > 0);
    const btnText = finishingBatch
        ? '正在刷新…'
        : importing
          ? '正在处理…'
          : s.error > 0 && s.pending === s.error
            ? `重试失败项（${s.error}）`
            : s.updatingCount > 0 && newImportCount === 0
              ? `确认更新（${s.updatingCount}）`
              : s.updatingCount > 0
                ? `确认导入并更新（${s.pending}）`
                : `确认导入（${s.pending}）`;

    const leftBtn = importing
        ? `<button type="button" class="st-btn st-btn-danger" data-act="cancel-import"${cancelImportRequested ? ' disabled' : ''}>${
              cancelImportRequested ? '正在停止…' : '停止导入'
          }</button>`
        : `<button type="button" class="st-btn st-btn-ghost" data-act="close">${s.ok > 0 ? '关闭' : '取消'}</button>`;

    footBtns.innerHTML = `
        ${leftBtn}
        <button type="button" class="st-btn st-btn-primary" data-act="confirm"${disabled ? ' disabled' : ''}>${esc(btnText)}</button>`;
}

function renderControlsFast(stats = null) {
    if (!modal) return;
    const controlsEl = modal.querySelector('.st-imp-controls');
    if (!controlsEl) return;

    const isUrlTab = activeTab === 'url';
    modal.classList.toggle('has-queue', !isUrlTab && (queue.length > 0 || scanning));

    if (isUrlTab || (queue.length === 0 && !scanning)) {
        controlsEl.hidden = true;
        controlsEl.innerHTML = '';
        return;
    }

    const s = stats || getQueueStatsFast();
    const busy = scanning || importing || finishingBatch;
    const canCompact = queue.length > COMPACT_THRESHOLD;
    const isCompactNow = canCompact && !forceFullCardsInFast;

    const showProgress = scanning || importing || finishingBatch || s.ok > 0 || s.error > 0;
    const barsHtml = buildBatchControlsHtml(s, {
        busy,
        showCompactToggle: canCompact,
        isCompactNow,
    });

    if (!showProgress && !barsHtml) {
        controlsEl.hidden = true;
        controlsEl.innerHTML = '';
        return;
    }

    controlsEl.hidden = false;
    controlsEl.innerHTML = `<div class="st-imp-progress" hidden></div>` + barsHtml;
    renderProgressBarFast(s);
}

function scheduleProgressUiUpdate() {
    const now = performance.now();
    if (now - lastProgressDrawAt >= PROGRESS_THROTTLE_MS) {
        lastProgressDrawAt = now;
        const stats = getQueueStatsFast();
        renderProgressBarFast(stats);
        updateFooterFast(stats);
        return;
    }
    if (progressTimer) return;
    progressTimer = window.setTimeout(() => {
        progressTimer = 0;
        lastProgressDrawAt = performance.now();
        const stats = getQueueStatsFast();
        renderProgressBarFast(stats);
        updateFooterFast(stats);
    }, PROGRESS_THROTTLE_MS);
}

function estimateRowHeight(item, compactMode) {
    const cached = vImp.heightCache.get(item.id);
    if (cached && cached > 24) return cached;
    if (item.status === 'ok') return 54;
    const isExpanded = !compactMode || expandedIds.has(item.id) || Boolean(item.conflict?.blocking) || item.status === 'error';
    if (!isExpanded) return 56;
    let h = 104;
    if (item.type === 'character') {
        if (item.action === 'update') h += item.hasCharacterBook ? 168 : 124;
        else h += item.hasCharacterBook ? 76 : 44;
    }
    if (item.embeddedTags?.length > 0) h += 68;
    if (item.conflict && item.action !== 'update') h += 44;
    return h;
}

function buildVirtualOffsets(items, compactMode) {
    const offsets = new Float64Array(items.length + 1);
    let acc = 0;
    for (let i = 0; i < items.length; i++) {
        offsets[i] = acc;
        acc += estimateRowHeight(items[i], compactMode);
    }
    offsets[items.length] = acc;
    vImp.offsets = offsets;
    vImp.totalHeight = acc;
}

function findOffsetIndex(offsets, y) {
    let lo = 0;
    let hi = Math.max(0, offsets.length - 2);
    while (lo < hi) {
        const mid = (lo + hi + 1) >>> 1;
        if (offsets[mid] <= y) lo = mid;
        else hi = mid - 1;
    }
    return lo;
}

function parseImpFragment(html) {
    if (!vImp.tpl) vImp.tpl = document.createElement('template');
    vImp.tpl.innerHTML = html;
    return vImp.tpl.content;
}

function buildSliceRowsHtml(items, start, end, compactMode) {
    const existingTagSet = getExistingTagLowerSet();
    let html = '';
    for (let i = start; i < end; i++) {
        const item = items[i];
        const useFull =
            !compactMode ||
            item.status === 'ok' ||
            expandedIds.has(item.id) ||
            Boolean(item.conflict?.blocking) ||
            item.status === 'error';
        html += useFull
            ? buildFullItemRowHtml(item, existingTagSet, { allowCollapseBtn: compactMode })
            : buildCompactRowHtml(item);
    }
    return html;
}

function ensureVirtualRowsHost(listEl) {
    if (vImp.vrowsEl && vImp.vrowsEl.parentElement === listEl) {
        return vImp.vrowsEl;
    }
    listEl.style.paddingTop = '';
    listEl.style.paddingBottom = '';
    listEl.innerHTML = '<div class="st-imp-vrows"></div>';
    vImp.vrowsEl = listEl.firstElementChild;
    vImp.lastItemsRef = null;
    return vImp.vrowsEl;
}

function renderVirtualQueueSlice({ forceFull = false } = {}) {
    if (!vImp.active || !vImp.listEl) return;
    const listEl = vImp.listEl;
    const items = vImp.items;
    if (items.length === 0) return;

    const vrowsEl = ensureVirtualRowsHost(listEl);
    const scrollTop = Math.max(0, listEl.scrollTop - 14);
    const viewH = Math.max(200, listEl.clientHeight || 420);

    const firstVis = findOffsetIndex(vImp.offsets, scrollTop);
    const lastVis = findOffsetIndex(vImp.offsets, scrollTop + viewH);

    const start = Math.max(0, firstVis - VLIST_OVERSCAN);
    const end = Math.min(items.length, lastVis + 1 + VLIST_OVERSCAN);

    const canIncremental =
        !forceFull &&
        vImp.lastItemsRef === items &&
        start < vImp.lastEnd &&
        end > vImp.lastStart;

    if (canIncremental && start === vImp.lastStart && end === vImp.lastEnd) {
        return;
    }

    if (canIncremental) {
        const oldStart = vImp.lastStart;
        const oldEnd = vImp.lastEnd;
        const overlapStart = Math.max(oldStart, start);
        const overlapEnd = Math.min(oldEnd, end);

        for (let i = oldStart; i < overlapStart; i++) {
            vrowsEl.firstElementChild?.remove();
        }
        for (let i = overlapEnd; i < oldEnd; i++) {
            vrowsEl.lastElementChild?.remove();
        }
        if (start < overlapStart) {
            vrowsEl.prepend(parseImpFragment(buildSliceRowsHtml(items, start, overlapStart, vImp.compact)));
        }
        if (overlapEnd < end) {
            vrowsEl.append(parseImpFragment(buildSliceRowsHtml(items, overlapEnd, end, vImp.compact)));
        }
    } else {
        vrowsEl.innerHTML = buildSliceRowsHtml(items, start, end, vImp.compact);
    }

    const padTop = vImp.offsets[start];
    const padBot = Math.max(0, vImp.totalHeight - vImp.offsets[end]);

    vrowsEl.style.paddingTop = `${padTop}px`;
    vrowsEl.style.paddingBottom = `${padBot}px`;
    vImp.lastStart = start;
    vImp.lastEnd = end;
    vImp.lastItemsRef = items;

    const rows = vrowsEl.children;
    let heightChanged = false;
    for (let i = 0; i < rows.length; i++) {
        const el = rows[i];
        const rid = el.dataset?.rowId;
        if (!rid) continue;
        const measured = Math.round(el.getBoundingClientRect().height) + 10;
        if (measured > 24 && vImp.heightCache.get(rid) !== measured) {
            vImp.heightCache.set(rid, measured);
            heightChanged = true;
        }
    }
    if (heightChanged) {
        buildVirtualOffsets(items, vImp.compact);
        vrowsEl.style.paddingTop = `${vImp.offsets[start]}px`;
        vrowsEl.style.paddingBottom = `${Math.max(0, vImp.totalHeight - vImp.offsets[end])}px`;
    }
}

function patchMountedRowDom(item) {
    const listEl = vImp.listEl || modal?.querySelector('.st-imp-list');
    const host = vImp.active && vImp.vrowsEl ? vImp.vrowsEl : listEl;
    if (!host || !item) return;
    let targetRow = null;
    for (const child of host.children) {
        if (child.dataset?.rowId === item.id) {
            targetRow = child;
            break;
        }
    }
    if (!targetRow) return;

    const isDone = item.status === 'ok';
    const isError = item.status === 'error';
    const isRunning = item.status === 'running';
    const isSkipped = item.action === 'skip';
    const isUpdate = item.type === 'character' && item.action === 'update' && !isDone;
    const hasConflict = !!item.conflict && !isSkipped && !isDone;

    targetRow.classList.toggle('is-done', isDone);
    targetRow.classList.toggle('is-error', isError);
    targetRow.classList.toggle('is-updating', isUpdate);
    targetRow.classList.toggle('is-conflict', hasConflict && Boolean(item.conflict?.blocking));

    const stateEl = targetRow.querySelector('.st-imp-state');
    if (stateEl) {
        stateEl.outerHTML = buildStateHtml(item, { hasConflict });
    }
    if (isDone) {
        targetRow.classList.remove('is-compact', 'is-updating');
        const fileEl = targetRow.querySelector('.st-imp-file');
        if (fileEl) fileEl.textContent = item.targetName;
        targetRow.querySelector('.st-imp-detail')?.remove();
        targetRow.querySelector('.st-imp-wi-pill')?.remove();
        targetRow.querySelector('[data-act="toggle-expand"]')?.remove();
        targetRow.querySelector('[data-act="toggle-skip"]')?.remove();
        targetRow.querySelector('[data-act="toggle-update"]')?.remove();
        targetRow.querySelector('.st-imp-rename-row')?.remove();
        targetRow.querySelector('.st-imp-mode-wrap')?.remove();
        targetRow.querySelector('.st-imp-update-box')?.remove();
        targetRow.querySelector('.st-imp-subrow')?.remove();
        targetRow.querySelector('.st-imp-tags-box')?.remove();
        targetRow.querySelector('.st-imp-warnbar')?.remove();
    } else if (isRunning) {
        for (const ctl of targetRow.querySelectorAll('input, select, button')) {
            if (ctl.dataset?.act !== 'toggle-expand') ctl.disabled = true;
        }
    }
}

function renderModalFast({ preserveScroll = false } = {}) {
    const controlsEl = modal.querySelector('.st-imp-controls');
    const listEl = modal.querySelector('.st-imp-list');
    const footEl = modal.querySelector('.st-imp-foot');
    const urlPane = modal.querySelector('.st-imp-url-pane');

    modal.classList.add('is-exp-fast');
    vImp.listEl = listEl;

    const isUrlTab = activeTab === 'url';
    if (controlsEl) controlsEl.hidden = isUrlTab || (queue.length === 0 && !scanning);
    listEl.hidden = isUrlTab;
    footEl.hidden = isUrlTab;
    urlPane.hidden = !isUrlTab;

    if (isUrlTab) {
        renderUrlLog();
        return;
    }

    const prevScroll = preserveScroll ? listEl.scrollTop : 0;
    const stats = getQueueStatsFast();
    const filtered = getFilteredQueueFast();

    renderControlsFast(stats);

    if (queue.length === 0) {
        vImp.active = false;
        vImp.items = [];
        vImp.vrowsEl = null;
        vImp.lastItemsRef = null;
        listEl.style.paddingTop = '';
        listEl.style.paddingBottom = '';
        listEl.innerHTML = scanning
            ? `<div class="st-imp-hero">
                   <div class="st-imp-hero-ico"><i class="fa-solid fa-spinner fa-spin"></i></div>
                   <div class="st-imp-hero-t">正在扫描文件…</div>
                   <div class="st-imp-hero-hint">已完成 ${scanDone} / ${scanTotal}</div>
               </div>`
            : renderClassicHeroHtml();
    } else if (filtered.length === 0) {
        vImp.active = false;
        vImp.items = [];
        vImp.vrowsEl = null;
        vImp.lastItemsRef = null;
        listEl.style.paddingTop = '';
        listEl.style.paddingBottom = '';
        listEl.innerHTML = `
            <div class="st-imp-empty-filter">
                <i class="fa-regular fa-filter"></i>
                <span>当前筛选下没有匹配项（共 ${stats.total} 项）</span>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs" data-qfilter="all">查看全部</button>
            </div>`;
    } else if (filtered.length <= COMPACT_THRESHOLD) {
        vImp.active = false;
        vImp.items = filtered;
        vImp.compact = false;
        vImp.vrowsEl = null;
        vImp.lastItemsRef = null;
        listEl.style.paddingTop = '';
        listEl.style.paddingBottom = '';
        const existingTagSet = getExistingTagLowerSet();
        listEl.innerHTML = filtered.map(item => buildFullItemRowHtml(item, existingTagSet)).join('');
    } else {
        const compactMode = !forceFullCardsInFast;
        vImp.active = true;
        vImp.items = filtered;
        vImp.compact = compactMode;
        buildVirtualOffsets(filtered, compactMode);
        renderVirtualQueueSlice({ forceFull: true });
    }

    updateFooterFast(stats);

    if (preserveScroll) {
        listEl.scrollTop = prevScroll;
        if (vImp.active) renderVirtualQueueSlice({ forceFull: false });
    }
}

function renderModal({ preserveScroll = false } = {}) {
    if (!modal) return;
    evaluateConflicts();
    syncWorldDatalist();

    for (const tabBtn of modal.querySelectorAll('[data-imp-tab]')) {
        tabBtn.classList.toggle('is-active', tabBtn.dataset.impTab === activeTab);
    }

    if (syncSessionFastMode()) {
        renderModalFast({ preserveScroll });
    } else {
        renderModalClassic();
    }
}

function renderUrlLog() {
    const logEl = modal?.querySelector('.st-imp-url-log');
    const runBtn = modal?.querySelector('[data-act="run-url"]');
    const skipChk = modal?.querySelector('.st-imp-url-skip-tags');
    if (skipChk) skipChk.checked = urlSkipAuthorTags;

    if (runBtn) {
        runBtn.disabled = urlBusy;
        runBtn.innerHTML = urlBusy
            ? '<i class="fa-solid fa-spinner fa-spin"></i> 正在导入…'
            : '<i class="fa-solid fa-cloud-arrow-down"></i> 开始导入';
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
    urlLog = rawLines.map(url => ({ url, status: 'run', message: '正在导入…' }));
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
            throw new Error('当前酒馆版本不支持从外部链接导入');
        }

        let anyOk = false;
        for (let i = 0; i < rawLines.length; i++) {
            try {
                await importUrlFn(rawLines[i]);
                urlLog[i].status = 'ok';
                urlLog[i].message = '导入完成';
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

/* ------------------------------------------------------------------ */
/* 添加文件 + 执行导入分流                                             */
/* ------------------------------------------------------------------ */

function autoSelectSingleMatchedUpdate() {
    // 单文件导入命中旧卡且非降级旧版本时，直接预选「更新已有旧卡（备份旧版）」，零多余点击
    if (queue.length !== 1) return;
    const only = queue[0];
    if (only.status !== 'pending' || only.type !== 'character' || only.action !== 'import') return;
    evaluateConflicts();
    if ((only.matchedChars?.length ?? 0) > 0) {
        const cmp = compareIncomingCardVersion(only.targetName, only.characterVersion, only.matchedChars[0]);
        if (cmp.relation !== 'older') {
            enterUpdateMode(only, { backupOld: true });
        }
    }
}

async function addFiles(fileList) {
    const files = [...(fileList ?? [])];
    if (files.length === 0 || scanning || importing) return;

    if (queue.length > 0 && queue.every(i => i.status === 'ok')) {
        queue = [];
        vImp.heightCache.clear();
        expandedIds.clear();
    }

    activeTab = 'local';
    const useFast = syncSessionFastMode();

    if (!useFast) {
        existingCache = await collectExistingNames();
        const parsed = await Promise.all(files.map(inspectFileClassic));
        queue.push(...parsed);
        autoSelectSingleMatchedUpdate();
        if (autoRenameConflicts) {
            evaluateConflicts();
            batchAutoRenameConflicts();
        }
        openModal();
        renderModal();
        return;
    }

    scanning = true;
    scanTotal = files.length;
    scanDone = 0;
    scanCancelRequested = false;

    openModal();
    renderModal();

    try {
        existingCache = await collectExistingNames();
        const existingTagSet = getExistingTagLowerSet();
        const results = new Array(files.length);

        let cursor = 0;
        const workerCount = Math.min(SCAN_CONCURRENCY, files.length);
        await Promise.all(
            Array.from({ length: workerCount }, async () => {
                while (cursor < files.length && !scanCancelRequested) {
                    const idx = cursor++;
                    results[idx] = await inspectFileFast(files[idx], existingTagSet);
                    scanDone += 1;
                    scheduleProgressUiUpdate();
                }
            }),
        );

        for (let i = 0; i < results.length; i++) {
            if (results[i]) queue.push(results[i]);
        }
        autoSelectSingleMatchedUpdate();
        if (autoRenameConflicts) {
            evaluateConflicts();
            batchAutoRenameConflicts();
        }
    } finally {
        window.clearTimeout(progressTimer);
        progressTimer = 0;
        scanning = false;
        scanCancelRequested = false;
        renderModal();
    }
}

async function runImportQueueClassic() {
    if (importing) return;
    evaluateConflicts();

    const targets = queue.filter(i => i.action !== 'skip' && i.type !== 'unknown' && i.status !== 'ok');
    if (targets.length === 0) return;
    if (targets.some(i => i.conflict?.blocking)) {
        renderModal();
        return;
    }

    const updatingAvatars = targets
        .filter(i => i.type === 'character' && i.action === 'update' && i.updateTargetAvatar)
        .map(i => i.updateTargetAvatar);

    let activeSession = { wasActive: false, avatar: '', chatFile: '', releaseGuard: null };
    if (updatingAvatars.length > 0) {
        try {
            activeSession = await prepareActiveCharForReplace(updatingAvatars);
        } catch (err) {
            globalThis.toastr?.error?.(err?.message || '当前无法更新角色卡');
            return;
        }
    }

    const resumeAgentQueue = await pauseTauriAgentImportQueue();
    const reservedWorlds = new Set();

    importing = true;
    renderModal();

    let okCount = 0;
    try {
        for (const item of targets) {
            item.status = 'running';
            item.message = '';
            renderModal();
            try {
                item.message = await importOneItemClassic(item, reservedWorlds);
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
    } finally {
        await restoreActiveCharAfterReplace(activeSession, { refreshCharacters: true });
        resumeAgentQueue();
        existingCache = await collectExistingNames();
        importing = false;
        renderModal();

        if (okCount > 0) {
            onImportedCb?.();
        }
    }
}

async function runImportQueueFast() {
    if (importing || scanning) return;
    evaluateConflicts();

    const targets = queue.filter(i => i.action !== 'skip' && i.type !== 'unknown' && i.status !== 'ok');
    if (targets.length === 0) return;
    if (targets.some(i => i.conflict?.blocking)) {
        renderModal({ preserveScroll: true });
        return;
    }

    const updatingAvatars = targets
        .filter(i => i.type === 'character' && i.action === 'update' && i.updateTargetAvatar)
        .map(i => i.updateTargetAvatar);

    let activeSession = { wasActive: false, avatar: '', chatFile: '', releaseGuard: null };
    if (updatingAvatars.length > 0) {
        try {
            activeSession = await prepareActiveCharForReplace(updatingAvatars);
        } catch (err) {
            globalThis.toastr?.error?.(err?.message || '当前无法更新角色卡');
            return;
        }
    }

    const resumeAgentQueue = await pauseTauriAgentImportQueue();

    importing = true;
    cancelImportRequested = false;
    finishingBatch = false;
    batchDoneTotal = 0;
    batchTargetTotal = targets.length;
    batchCurrentLabel = '';

    const ctx = getCtx();
    const batchState = {
        touchedChars: false,
        touchedWorlds: false,
        touchedSettings: false,
        reservedWorlds: new Set(),
        tagCtx: createTagBatchContext(ctx),
    };

    renderModal({ preserveScroll: true });

    let okCount = 0;
    let cursor = 0;
    const workerCount = Math.min(IMPORT_CONCURRENCY, targets.length);

    try {
        await Promise.all(
            Array.from({ length: workerCount }, async () => {
                while (cursor < targets.length && !cancelImportRequested) {
                    const item = targets[cursor++];
                    item.status = 'running';
                    item.message = '';
                    batchCurrentLabel = item.targetName;
                    patchMountedRowDom(item);
                    scheduleProgressUiUpdate();

                    try {
                        item.message = await importOneItemFast(item, batchState);
                        item.status = 'ok';
                        item.conflict = null;
                        okCount += 1;
                    } catch (err) {
                        log('导入失败:', item.file.name, err);
                        item.status = 'error';
                        item.message = err?.message || '导入失败';
                    } finally {
                        batchDoneTotal += 1;
                        vImp.heightCache.delete(item.id);
                        patchMountedRowDom(item);
                        scheduleProgressUiUpdate();
                    }
                }
            }),
        );

        if (batchState.touchedSettings || batchState.touchedWorlds || batchState.touchedChars) {
            finishingBatch = true;
            renderProgressBarFast();
            updateFooterFast();

            if (batchState.touchedSettings) {
                try {
                    ctx?.saveSettingsDebounced?.();
                } catch {
                    /* 忽略 */
                }
            }
            if (batchState.touchedWorlds) {
                try {
                    const wiMod = await import('/scripts/world-info.js');
                    await wiMod.updateWorldInfoList?.();
                } catch (err) {
                    log('收尾刷新世界书列表失败:', err);
                }
            }
            if (batchState.touchedChars) {
                try {
                    await ctx?.getCharacters?.();
                } catch (err) {
                    log('收尾刷新角色列表失败:', err);
                }
            }
            existingCache = await collectExistingNames();
        }
    } finally {
        await restoreActiveCharAfterReplace(activeSession, { refreshCharacters: !batchState.touchedChars });
        resumeAgentQueue();
        window.clearTimeout(progressTimer);
        progressTimer = 0;
        finishingBatch = false;
        importing = false;
        batchCurrentLabel = '';
        const cancelled = cancelImportRequested;
        cancelImportRequested = false;

        renderModal({ preserveScroll: !cancelled });

        if (okCount > 0) {
            onImportedCb?.();
        }
        if (cancelled) {
            globalThis.toastr?.info?.(`已停止导入：已完成 ${okCount} 项，剩余项目仍保留在队列中`);
        }
    }
}

async function runImportQueue() {
    if (syncSessionFastMode()) return runImportQueueFast();
    return runImportQueueClassic();
}

export function openImporter({ tab = 'local' } = {}) {
    activeTab = tab === 'url' ? 'url' : 'local';
    if (!scanning && !importing) {
        queue = [];
        vImp.heightCache.clear();
        expandedIds.clear();
        queueFilter = 'all';
        hideDoneInQueue = false;
        forceFullCardsInFast = false;
        sessionFastMode = isFastPrefEnabled();
    }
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
    if (!modal || importing || scanning || finishingBatch) return;
    modal.classList.remove('is-open', 'is-exp-fast');
    modal.setAttribute('aria-hidden', 'true');
    syncModalOpenClass();
    queue = [];
    vImp.active = false;
    vImp.items = [];
    vImp.vrowsEl = null;
    vImp.lastItemsRef = null;
    vImp.heightCache.clear();
    expandedIds.clear();
    forceFullCardsInFast = false;
    sessionFastMode = isFastPrefEnabled();
}

export function isImporterOpen() {
    return !!modal?.classList.contains('is-open');
}

export function importDroppedFiles(fileList) {
    return addFiles(fileList);
}

export function syncEarlyDragDepth(depth) {
    dragDepth = Math.max(0, Number(depth) || 0);
    dropVeil?.classList.toggle('is-visible', dragDepth > 0);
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
    dropVeil.className = 'st-shell-root';
    dropVeil.setAttribute('aria-hidden', 'true');
    dropVeil.innerHTML = `
        <div class="st-drop-box">
            <i class="fa-solid fa-file-arrow-up"></i>
            <div class="st-drop-t">松开鼠标导入文件</div>
            <div class="st-drop-s">支持角色卡、世界书、预设、正则、快速回复与 UI 主题</div>
        </div>`;
    document.body.appendChild(dropVeil);

    modal = document.createElement('div');
    modal.id = MODAL_ID;
    modal.className = 'st-shell-root';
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
                    <button type="button" data-imp-tab="url"><i class="fa-solid fa-link"></i> 外部链接</button>
                </div>
                <button type="button" class="st-btn st-btn-ghost st-btn-xs st-imp-pick-btn" data-act="pick-more">
                    <i class="fa-solid fa-plus"></i> 选择文件
                </button>
                <button type="button" class="st-icon-btn st-imp-close" data-act="close" title="关闭"><i class="fa-solid fa-xmark"></i></button>
            </header>
            <div class="st-imp-controls" hidden></div>
            <div class="st-imp-list"></div>
            <div class="st-imp-url-pane" hidden>
                <div class="st-imp-url-box">
                    <div class="st-imp-url-title">从外部链接导入</div>
                    <p class="st-imp-url-desc">支持 Chub、CharacterAI、Pygmalion 及角色卡/世界书直链，每行一个可批量导入。</p>
                    <textarea class="st-imp-url-input" rows="4" placeholder="粘贴一个或多个链接（每行一个）&#10;例如：https://chub.ai/characters/... 或 https://.../card.png" spellcheck="false"></textarea>
                    <label class="st-imp-chk st-imp-url-opt">
                        <input type="checkbox" class="st-imp-url-skip-tags" checked>
                        <span>跳过作者自带标签</span>
                    </label>
                    <div class="st-imp-url-bar">
                        <span class="st-imp-url-note">导入完成后自动刷新列表</span>
                        <button type="button" class="st-btn st-btn-primary" data-act="run-url">
                            <i class="fa-solid fa-cloud-arrow-down"></i> 开始导入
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
            <input type="file" class="st-imp-file-input" multiple accept=".png,.json,.yaml,.yml,.charx,.byaf" hidden>
            <datalist id="${WORLD_DATALIST_ID}"></datalist>
        </div>`;
    document.body.appendChild(modal);

    const listEl = modal.querySelector('.st-imp-list');
    vImp.listEl = listEl;
    listEl.addEventListener(
        'scroll',
        () => {
            if (!vImp.active) return;
            renderVirtualQueueSlice({ forceFull: false });
        },
        { passive: true },
    );

    fileInput = modal.querySelector('.st-imp-file-input');
    fileInput.addEventListener('change', () => {
        if (fileInput.files?.length) void addFiles(fileInput.files);
        fileInput.value = '';
    });

    const queueById = new Map();
    const resolveItemById = id => {
        const hit = queueById.get(id);
        if (hit && queue.includes(hit)) return hit;
        queueById.clear();
        for (let i = 0; i < queue.length; i++) queueById.set(queue[i].id, queue[i]);
        return queueById.get(id) ?? null;
    };

    modal.addEventListener('click', async event => {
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
        const qfBtn = event.target.closest('[data-qfilter]');
        if (qfBtn) {
            queueFilter = qfBtn.dataset.qfilter || 'all';
            renderModal();
            return;
        }
        const gtagBtn = event.target.closest('[data-gtag-mode]');
        if (gtagBtn && !importing && !scanning) {
            globalTagMode = gtagBtn.dataset.gtagMode;
            const existingSet = globalTagMode === 'existing' ? getExistingTagLowerSet() : null;
            for (const item of queue) applyTagModeToItem(item, globalTagMode, existingSet);
            renderModal({ preserveScroll: sessionFastMode });
            return;
        }

        const el = event.target.closest('[data-act]');
        if (!el) return;
        const act = el.dataset.act;
        const id = el.dataset.id;

        if (act === 'close') return closeImporter();
        if (act === 'pick-more') {
            if (!importing && !scanning) fileInput.click();
            return;
        }
        if (act === 'confirm') return void runImportQueue();
        if (act === 'run-url') return void runUrlImport();
        if (act === 'cancel-scan') {
            scanCancelRequested = true;
            return;
        }
        if (act === 'cancel-import') {
            if (importing) {
                cancelImportRequested = true;
                renderProgressBarFast();
                updateFooterFast();
            }
            return;
        }
        if (act === 'retry-errors') {
            if (importing || scanning) return;
            for (const item of queue) {
                if (item.status === 'error') {
                    item.status = 'pending';
                    item.message = '';
                }
            }
            void runImportQueue();
            return;
        }
        if (act === 'toggle-batch-settings') {
            batchSettingsOpen = !batchSettingsOpen;
            renderModal({ preserveScroll: sessionFastMode });
            return;
        }
        if (act === 'toggle-full-view') {
            forceFullCardsInFast = !forceFullCardsInFast;
            vImp.heightCache.clear();
            renderModal();
            return;
        }
        if (act === 'batch-world-on' || act === 'batch-world-off') {
            if (!importing && !scanning) {
                const on = act === 'batch-world-on';
                for (const item of queue) {
                    if (item.status !== 'ok' && item.type === 'character' && item.hasCharacterBook) {
                        item.importWorldBook = on;
                        vImp.heightCache.delete(item.id);
                    }
                }
                renderModal({ preserveScroll: sessionFastMode });
            }
            return;
        }
        if (act === 'clear-queue') {
            if (!importing && !scanning) {
                queue = [];
                vImp.heightCache.clear();
                expandedIds.clear();
                queueFilter = 'all';
                batchSettingsOpen = false;
                forceFullCardsInFast = false;
                renderModal();
            }
            return;
        }
        if (act === 'batch-update-all') {
            if (!importing && !scanning) {
                evaluateConflicts();
                const usedAvatars = new Set();
                for (const it of queue) {
                    if (it.status !== 'ok' && it.type === 'character' && it.action === 'update' && it.updateTargetAvatar) {
                        usedAvatars.add(it.updateTargetAvatar);
                    }
                }
                let switched = 0;
                for (const it of queue) {
                    if (it.status === 'ok' || it.action === 'skip' || it.action === 'update' || it.type !== 'character') {
                        continue;
                    }
                    const cand = (it.matchedChars ?? []).find(c => c?.avatar && !usedAvatars.has(c.avatar));
                    if (cand && enterUpdateMode(it, { backupOld: batchBackupOld, targetAvatar: cand.avatar })) {
                        usedAvatars.add(cand.avatar);
                        vImp.heightCache.delete(it.id);
                        switched += 1;
                    }
                }
                renderModal({ preserveScroll: sessionFastMode });
                if (switched > 0) {
                    globalThis.toastr?.info?.(
                        batchBackupOld
                            ? `已预设 ${switched} 张旧卡为「备份并更新」，点击底部确认后执行`
                            : `已预设 ${switched} 张旧卡为「直接替换（不备份）」，点击底部确认后执行`,
                    );
                }
            }
            return;
        }
        if (act === 'batch-update-cancel') {
            if (!importing && !scanning) {
                let changed = 0;
                for (const it of queue) {
                    if (it.status !== 'ok' && it.type === 'character' && it.action === 'update') {
                        exitUpdateMode(it);
                        vImp.heightCache.delete(it.id);
                        changed += 1;
                    }
                }
                renderModal({ preserveScroll: sessionFastMode });
                if (changed > 0) {
                    globalThis.toastr?.info?.(`已预设 ${changed} 项为「另存新卡」（不动旧卡），点击底部确认后执行`);
                }
            }
            return;
        }
        if (act === 'batch-auto-rename') {
            if (!importing && !scanning) {
                evaluateConflicts();
                const { renamedItems, renamedWorlds } = batchAutoRenameConflicts();
                const total = renamedItems + renamedWorlds;
                renderModal({ preserveScroll: sessionFastMode });
                if (total > 0) {
                    const parts = [];
                    if (renamedItems > 0) parts.push(`${renamedItems} 个文件`);
                    if (renamedWorlds > 0) parts.push(`${renamedWorlds} 本世界书`);
                    globalThis.toastr?.success?.(`已自动改名 ${parts.join('和')}`);
                }
            }
            return;
        }

        const item = resolveItemById(id);
        if (!item) return;

        if (act === 'toggle-expand') {
            if (expandedIds.has(id)) expandedIds.delete(id);
            else expandedIds.add(id);
            vImp.heightCache.delete(id);
            renderModal({ preserveScroll: true });
        } else if (act === 'toggle-world-inline') {
            if (!importing && item.hasCharacterBook) {
                item.importWorldBook = !item.importWorldBook;
                renderModal({ preserveScroll: sessionFastMode });
            }
        } else if (act === 'remove') {
            queue = queue.filter(x => x.id !== id);
            expandedIds.delete(id);
            vImp.heightCache.delete(id);
            renderModal({ preserveScroll: sessionFastMode });
        } else if (act === 'auto-rename') {
            item.targetName = makeUniqueName(item);
            exitUpdateMode(item);
            vImp.heightCache.delete(id);
            renderModal({ preserveScroll: sessionFastMode });
        } else if (act === 'auto-rename-world') {
            item.targetWorldName = makeUniqueWorldName(item.targetWorldName || item.targetName);
            renderModal({ preserveScroll: sessionFastMode });
        } else if (act === 'enter-update') {
            if (!importing && enterUpdateMode(item, { backupOld: true })) {
                vImp.heightCache.delete(id);
                renderModal({ preserveScroll: sessionFastMode });
            }
        } else if (act === 'exit-update') {
            if (!importing) {
                exitUpdateMode(item);
                vImp.heightCache.delete(id);
                renderModal({ preserveScroll: sessionFastMode });
            }
        } else if (act === 'toggle-update') {
            if (!importing) {
                if (item.action === 'update') exitUpdateMode(item);
                else enterUpdateMode(item, { backupOld: true });
                vImp.heightCache.delete(id);
                renderModal({ preserveScroll: sessionFastMode });
            }
        } else if (act === 'set-update-world') {
            if (!importing && item.action === 'update') {
                item.updateWorldMode = el.dataset.mode === 'import-new' ? 'import-new' : 'keep';
                vImp.heightCache.delete(id);
                renderModal({ preserveScroll: sessionFastMode });
            }
        } else if (act === 'export-old-char') {
            const targetChar = resolveUpdateTargetChar(item);
            if (!targetChar) return;
            try {
                const filename = await exportOldCharacterPng(targetChar);
                globalThis.toastr?.success?.(`已导出旧版角色卡：${filename}`);
            } catch (err) {
                globalThis.toastr?.error?.(err?.message || '导出旧版角色卡失败');
            }
        } else if (act === 'toggle-skip') {
            if (item.action === 'skip') {
                item.action = 'import';
            } else {
                exitUpdateMode(item);
                item.action = 'skip';
            }
            vImp.heightCache.delete(id);
            renderModal({ preserveScroll: sessionFastMode });
        } else if (act === 'toggle-tag') {
            const tagName = el.dataset.tagName;
            if (!tagName) return;
            if (!(item.selectedTags instanceof Set)) item.selectedTags = new Set();
            if (item.selectedTags.has(tagName)) item.selectedTags.delete(tagName);
            else item.selectedTags.add(tagName);
            renderModal({ preserveScroll: sessionFastMode });
        } else if (act === 'clear-item-tags') {
            item.selectedTags = new Set();
            renderModal({ preserveScroll: sessionFastMode });
        }
    });

    modal.addEventListener('input', event => {
        const nameInput = event.target.closest('.st-imp-name-input');
        if (nameInput) {
            const item = resolveItemById(nameInput.dataset.id);
            if (!item) return;
            const prevMatched = (item.matchedChars?.length ?? 0) > 0;
            item.targetName = nameInput.value;
            if (item.status === 'error') {
                item.status = 'pending';
                item.message = '';
            }

            evaluateConflicts();
            const nextMatched = (item.matchedChars?.length ?? 0) > 0;
            if (item.type === 'character' && prevMatched !== nextMatched) {
                const selStart = nameInput.selectionStart;
                const selEnd = nameInput.selectionEnd;
                renderModal({ preserveScroll: sessionFastMode });
                const freshInput = modal?.querySelector(`.st-imp-name-input[data-id="${CSS.escape(item.id)}"]`);
                if (freshInput instanceof HTMLInputElement) {
                    freshInput.focus();
                    if (typeof selStart === 'number' && typeof selEnd === 'number') {
                        freshInput.setSelectionRange(selStart, selEnd);
                    }
                }
                return;
            }
            const rowHost = vImp.active && vImp.vrowsEl ? vImp.vrowsEl : listEl;
            for (const row of rowHost.children) {
                const rid = row.dataset?.rowId;
                if (!rid) continue;
                const qItem = resolveItemById(rid);
                if (!qItem || qItem.status === 'ok' || qItem.status === 'running') continue;
                const hasConflict = !!qItem.conflict && qItem.action !== 'skip';
                const isBlocking = Boolean(qItem.conflict?.blocking);
                row.classList.toggle('is-conflict', hasConflict && isBlocking);

                const titleEl = row.querySelector('.st-imp-file');
                if (titleEl && rid === item.id) {
                    titleEl.textContent = item.targetName.trim() || item.originalName || item.file?.name || '未命名';
                }

                const stateEl = row.querySelector('.st-imp-state');
                if (stateEl && qItem.status === 'pending') {
                    stateEl.outerHTML = buildStateHtml(qItem, { hasConflict });
                }

                const existingBar = row.querySelector('.st-imp-warnbar');
                if (!row.classList.contains('is-compact')) {
                    const barHtml = buildConflictBarHtml(qItem);
                    if (!barHtml) {
                        existingBar?.remove();
                    } else if (existingBar) {
                        existingBar.outerHTML = barHtml;
                    } else {
                        row.querySelector('.st-imp-row-main')?.insertAdjacentHTML('beforeend', barHtml);
                    }
                }
            }
            if (sessionFastMode) {
                const stats = getQueueStatsFast();
                updateFooterFast(stats);
                renderProgressBarFast(stats);
            } else {
                updateFooterClassic();
            }
            return;
        }

        const worldInput = event.target.closest('.st-imp-world-input');
        if (worldInput) {
            const item = resolveItemById(worldInput.dataset.id);
            if (!item) return;
            item.targetWorldName = worldInput.value;
        }
    });

    modal.addEventListener('change', async event => {
        if (event.target.classList?.contains('st-imp-url-skip-tags')) {
            urlSkipAuthorTags = event.target.checked;
            return;
        }

        const fieldEl = event.target.closest('[data-field]');
        if (fieldEl) {
            if (fieldEl.dataset.field === 'hide-done') {
                hideDoneInQueue = Boolean(fieldEl.checked);
                renderModal();
                return;
            }
            if (fieldEl.dataset.field === 'batch-update-backup') {
                const nextBackup = Boolean(fieldEl.checked);
                batchBackupOld = nextBackup;
                for (const it of queue) {
                    if (it.status !== 'ok' && it.type === 'character' && it.action === 'update') {
                        it.backupOld = nextBackup;
                    }
                }
                renderModal({ preserveScroll: sessionFastMode });
                return;
            }
            if (fieldEl.dataset.field === 'auto-rename-mode') {
                autoRenameConflicts = Boolean(fieldEl.checked);
                if (autoRenameConflicts && !importing && !scanning) {
                    evaluateConflicts();
                    const { renamedItems, renamedWorlds } = batchAutoRenameConflicts();
                    if (renamedItems + renamedWorlds > 0) {
                        const parts = [];
                        if (renamedItems > 0) parts.push(`${renamedItems} 个文件`);
                        if (renamedWorlds > 0) parts.push(`${renamedWorlds} 本世界书`);
                        globalThis.toastr?.success?.(`已开启同名自动改名，并处理 ${parts.join('和')}`);
                    }
                }
                renderModal({ preserveScroll: sessionFastMode });
                return;
            }
            const item = resolveItemById(fieldEl.dataset.id);
            if (!item) return;
            if (fieldEl.dataset.field === 'update-backup') {
                item.backupOld = Boolean(fieldEl.checked);
                renderModal({ preserveScroll: sessionFastMode });
            } else if (fieldEl.dataset.field === 'update-target') {
                const nextAvatar = String(fieldEl.value ?? '').trim();
                if (nextAvatar) {
                    item.updateTargetAvatar = nextAvatar;
                    const nextTarget = existingCache?.charIndex?.byAvatar?.get(nextAvatar);
                    if (item.hasCharacterBook && nextTarget) {
                        const oldWorld = String(nextTarget?.data?.extensions?.world ?? '').trim();
                        item.updateWorldMode = oldWorld ? 'keep' : item.importWorldBook ? 'import-new' : 'keep';
                    }
                }
                renderModal({ preserveScroll: sessionFastMode });
            } else if (fieldEl.dataset.field === 'import-world') {
                item.importWorldBook = fieldEl.checked;
                vImp.heightCache.delete(item.id);
                renderModal({ preserveScroll: sessionFastMode });
            } else if (fieldEl.dataset.field === 'toggle-all-tags') {
                item.selectedTags = fieldEl.checked ? new Set(item.embeddedTags ?? []) : new Set();
                renderModal({ preserveScroll: sessionFastMode });
            }
            return;
        }

        const worldInput = event.target.closest('.st-imp-world-input');
        if (worldInput) {
            const item = resolveItemById(worldInput.dataset.id);
            if (!item) return;
            item.targetWorldName = worldInput.value;
            renderModal({ preserveScroll: sessionFastMode });
            return;
        }

        const sel = event.target.closest('.st-imp-type-sel');
        if (!sel) return;
        const item = resolveItemById(sel.dataset.id);
        if (!item) return;
        item.type = sel.value;
        item.action = item.type === 'unknown' ? 'skip' : 'import';
        if (item.type === 'preset' && !item.presetApi) item.presetApi = 'openai';
        if (item.type === 'character' && !('embeddedTags' in item)) {
            try {
                const rawJson = item.json ?? (await readJsonFile(item.file));
                Object.assign(
                    item,
                    buildCharacterFields(extractCardMetaFromJson(rawJson), item.targetName, {
                        dropHeavyBook: sessionFastMode,
                    }),
                );
                applyTagModeToItem(item, globalTagMode);
            } catch {
                /* 忽略损坏文件 */
            }
        }
        vImp.heightCache.delete(item.id);
        renderModal({ preserveScroll: sessionFastMode });
    });

    window.addEventListener('dragenter', onWindowDragEnter, true);
    window.addEventListener('dragover', onWindowDragOver, true);
    window.addEventListener('dragleave', onWindowDragLeave, true);
    window.addEventListener('drop', onWindowDrop, true);
}

export function unmountImporter() {
    window.clearTimeout(progressTimer);
    progressTimer = 0;
    scanCancelRequested = true;
    cancelImportRequested = true;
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
    vImp.active = false;
    vImp.items = [];
    vImp.listEl = null;
    vImp.vrowsEl = null;
    vImp.lastItemsRef = null;
    vImp.heightCache.clear();
    expandedIds.clear();
    queue = [];
    lastDatalistWorldsRef = null;
}
