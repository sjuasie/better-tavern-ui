/**
 * 阅读页划词高亮、笔记、书签与全文检索引擎（ReaderMarks v1.0）
 *
 * 设计要点：
 *   1. 零原文污染：绝不向 chat[i].mes 写入 HTML 标签，也不向全局正则插入规则；
 *      通过酒馆 ST/TT 原生 ctx.messageFormatter（afterMarkdown 阶段）在显示层注入
 *      DOMPurify 白名单兼容的 <mark class="note-btu-hl"> 与 <span class="note-btu-badge">。
 *   2. 稀疏存储与 O(1) 渲染：主存保存在当前聊天的 chat_metadata.btu_marks / btu_bookmarks，
 *      加载时建立 Map<mesId, Mark[]> 内存索引；未标记楼层耗时仅一次 Map.get()，
 *      天然兼容 TauriTavern ChatSurface 有界虚拟化滑出销毁与滑回重建。
 *   3. 跨格式精确映射与防跳屏编辑：通过剥离成对 Markdown/HTML 标签的字符索引表，
 *      结合前后文指纹与相对位置比例，将渲染态选区精确定位回 chat[mesId].mes 原文区间，
 *      并在打开 #curEditTextarea 时补偿 #chat 滚动与移动端软键盘视口变化。
 *   4. 重 Roll（Swipe）/ 编辑 / 删楼闭环：每条标记绑定 swipeId 与轻量文本指纹 mesSig，
 *      切换 swipe 自动显隐对应标注，删楼后按 mesSig 自动纠偏 mesId。
 */

import { getCtx, isTauriTavern } from '../shelf/util.js';
import { getPrefs } from '../shelf/prefs.js';

export const HIGHLIGHT_COLORS = [
    { id: 'amber', label: '荧光黄' },
    { id: 'lime', label: '荧光绿' },
    { id: 'cyan', label: '荧光青' },
    { id: 'rose', label: '荧光粉' },
    { id: 'orange', label: '明橙橘' },
    { id: 'sky', label: '亮天蓝' },
    { id: 'mint', label: '薄荷绿' },
    { id: 'lavender', label: '亮紫罗兰' },
];

const HIGHLIGHT_COLOR_SET = new Set(HIGHLIGHT_COLORS.map(c => c.id));
const SKIP_TEXT_CONTAINER_SELECTOR = 'pre, code, style, script, textarea, button, select, input, .mes_reasoning, .note-btu-badge';
const MAX_CHAT_SEARCH_HITS = 160;
const MAX_WI_SEARCH_HITS = 60;

let mounted = false;
let hookInstalled = false;
let scriptModCache = null;
let wiModCache = null;
let marksByMesId = new Map();
let boundEvents = [];
let onMarksChangeCb = null;

async function getScriptMod() {
    if (!scriptModCache) {
        scriptModCache = await import('/script.js').catch(() => null);
    }
    return scriptModCache;
}

async function getWiMod() {
    if (!wiModCache) {
        wiModCache = await import('/scripts/world-info.js').catch(() => null);
    }
    return wiModCache;
}

function isFeatureEnabled() {
    return getPrefs().readSelectionToolbar !== false;
}

function hashString(str) {
    let h = 2166136261;
    const s = String(str || '');
    for (let i = 0; i < s.length; i += 1) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(36);
}

export function computeMesSignature(mes) {
    const s = String(mes ?? '');
    return `${s.length}:${hashString(s.slice(0, 80))}:${hashString(s.slice(-48))}`;
}

export function getMessageSwipeId(msg) {
    const id = Number(msg?.swipe_id);
    return Number.isInteger(id) && id >= 0 ? id : 0;
}

function genId(prefix = 'm') {
    return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

function ensureMetadataArrays({ create = false } = {}) {
    const ctx = getCtx();
    const meta = ctx?.chatMetadata;
    if (!meta || typeof meta !== 'object') {
        return { ctx, meta: null, marks: [], bookmarks: [] };
    }
    if (!Array.isArray(meta.btu_marks)) {
        if (!create) return { ctx, meta, marks: [], bookmarks: [] };
        meta.btu_marks = [];
    }
    if (!Array.isArray(meta.btu_bookmarks)) {
        if (!create) return { ctx, meta, marks: meta.btu_marks, bookmarks: [] };
        meta.btu_bookmarks = [];
    }
    return { ctx, meta, marks: meta.btu_marks, bookmarks: meta.btu_bookmarks };
}

function saveChatMetadata() {
    const ctx = getCtx();
    try {
        if (typeof ctx?.saveMetadataDebounced === 'function') {
            ctx.saveMetadataDebounced();
            return;
        }
        if (typeof ctx?.saveMetadata === 'function') {
            void ctx.saveMetadata();
        }
    } catch {
        /* 忽略 */
    }
}

export function rebuildMarksIndex() {
    marksByMesId = new Map();
    const { marks } = ensureMetadataArrays({ create: false });
    for (const mark of marks) {
        if (!mark || typeof mark !== 'object' || !mark.exact) continue;
        const mesId = Number(mark.mesId);
        if (!Number.isInteger(mesId) || mesId < 0) continue;
        let list = marksByMesId.get(mesId);
        if (!list) {
            list = [];
            marksByMesId.set(mesId, list);
        }
        list.push(mark);
    }
}

/**
 * 删楼或外部变动后按 mesSig 自动纠偏 mesId
 */
export function reconcileMarksOnChatChange() {
    const { ctx, marks, bookmarks } = ensureMetadataArrays({ create: false });
    const chat = ctx?.chat;
    if (!Array.isArray(chat) || chat.length === 0) {
        marksByMesId = new Map();
        return;
    }

    let changed = false;
    const findMesIdBySig = (sig, preferredMesId) => {
        if (!sig) return -1;
        if (Number.isInteger(preferredMesId) && preferredMesId >= 0 && preferredMesId < chat.length) {
            if (computeMesSignature(chat[preferredMesId]?.mes) === sig) return preferredMesId;
        }
        for (let i = 0; i < chat.length; i += 1) {
            if (computeMesSignature(chat[i]?.mes) === sig) return i;
        }
        return -1;
    };

    for (const mark of marks) {
        if (!mark || typeof mark !== 'object' || !mark.mesSig) continue;
        const curMes = chat[mark.mesId];
        if (curMes && computeMesSignature(curMes.mes) === mark.mesSig) {
            if (mark.orphaned) {
                delete mark.orphaned;
                changed = true;
            }
            continue;
        }
        // 只在当前楼层 swipe 也一致时才认领，避免误把其他 swipe 覆盖标成丢失
        const matchedIdx = findMesIdBySig(mark.mesSig, mark.mesId);
        if (matchedIdx >= 0 && matchedIdx !== mark.mesId) {
            mark.mesId = matchedIdx;
            delete mark.orphaned;
            changed = true;
        }
    }

    for (const bm of bookmarks) {
        if (!bm || typeof bm !== 'object' || !bm.mesSig) continue;
        const curMes = chat[bm.mesId];
        if (curMes && computeMesSignature(curMes.mes) === bm.mesSig) continue;
        const matchedIdx = findMesIdBySig(bm.mesSig, bm.mesId);
        if (matchedIdx >= 0 && matchedIdx !== bm.mesId) {
            bm.mesId = matchedIdx;
            changed = true;
        }
    }

    rebuildMarksIndex();
    if (changed) {
        saveChatMetadata();
        onMarksChangeCb?.();
    }
}

/* ------------------------------------------------------------------ */
/* 文本归一化、渲染态定位与原文索引映射                                  */
/* ------------------------------------------------------------------ */

function normalizeChar(ch) {
    if (ch === '“' || ch === '”') return '"';
    if (ch === '‘' || ch === '’') return "'";
    return ch;
}

/**
 * 构建“去空白与轻量标点规范化”的搜索串及回映射表，用于跨越空格/换行/软分隔的稳健匹配
 */
function buildNormalizedMap(text) {
    const chars = [];
    const map = [];
    const str = String(text ?? '');
    for (let i = 0; i < str.length; i += 1) {
        const ch = str[i];
        if (/[\s\u200B-\u200D\uFEFF]/.test(ch)) continue;
        chars.push(normalizeChar(ch));
        map.push(i);
    }
    return { norm: chars.join(''), map };
}

function scoreMatchCandidate(normText, hitStart, hitLen, normPrefix, normSuffix, ratio) {
    let score = 0;
    if (normPrefix) {
        const before = normText.slice(Math.max(0, hitStart - normPrefix.length), hitStart);
        let matchedTail = 0;
        const minLen = Math.min(before.length, normPrefix.length);
        for (let i = 1; i <= minLen; i += 1) {
            if (before[before.length - i] === normPrefix[normPrefix.length - i]) matchedTail += 1;
            else break;
        }
        score += (matchedTail / Math.max(1, normPrefix.length)) * 50;
    }
    if (normSuffix) {
        const after = normText.slice(hitStart + hitLen, hitStart + hitLen + normSuffix.length);
        let matchedHead = 0;
        const minLen = Math.min(after.length, normSuffix.length);
        for (let i = 0; i < minLen; i += 1) {
            if (after[i] === normSuffix[i]) matchedHead += 1;
            else break;
        }
        score += (matchedHead / Math.max(1, normSuffix.length)) * 50;
    }
    if (Number.isFinite(ratio)) {
        const candRatio = normText.length > 0 ? hitStart / normText.length : 0;
        score += Math.max(0, 12 - Math.abs(candRatio - ratio) * 18);
    }
    return score;
}

function findBestNormalizedRange(haystack, anchor) {
    const exactNorm = buildNormalizedMap(anchor?.exact || '').norm;
    if (!exactNorm) return null;
    const { norm, map } = buildNormalizedMap(haystack);
    if (!norm) return null;

    const normPrefix = buildNormalizedMap(anchor?.prefix || '').norm;
    const normSuffix = buildNormalizedMap(anchor?.suffix || '').norm;
    const ratio = Number(anchor?.ratio);

    const hits = [];
    let pos = norm.indexOf(exactNorm);
    while (pos >= 0 && hits.length < 48) {
        hits.push(pos);
        pos = norm.indexOf(exactNorm, pos + 1);
    }
    if (hits.length === 0) return null;

    let bestHit = hits[0];
    if (hits.length > 1) {
        let bestScore = -1;
        for (const h of hits) {
            const s = scoreMatchCandidate(norm, h, exactNorm.length, normPrefix, normSuffix, ratio);
            if (s > bestScore) {
                bestScore = s;
                bestHit = h;
            }
        }
    }

    const startIdx = map[bestHit];
    const endIdx = map[bestHit + exactNorm.length - 1] + 1;
    return { start: startIdx, end: endIdx };
}

/**
 * 将聊天原文 (Markdown + 常见内嵌 HTML) 剥离语法符并保留每个可见字符的原文下标
 */
function buildStrippedRawIndexMap(raw) {
    const src = String(raw ?? '');
    const chars = [];
    const indexMap = [];
    let i = 0;
    let atLineStart = true;

    while (i < src.length) {
        const ch = src[i];

        if (ch === '\n' || ch === '\r') {
            chars.push(ch);
            indexMap.push(i);
            i += 1;
            atLineStart = true;
            continue;
        }

        // 跳过行首引用/标题/列表标记
        if (atLineStart) {
            const linePrefix = src.slice(i).match(/^[ \t]*(?:>+[ \t]*|#{1,6}[ \t]+|[-+*][ \t]+|\d+[.)][ \t]+)/);
            if (linePrefix) {
                i += linePrefix[0].length;
                atLineStart = false;
                continue;
            }
            if (ch !== ' ' && ch !== '\t') atLineStart = false;
        }

        // 跳过 HTML 注释与标签
        if (ch === '<') {
            if (src.startsWith('<!--', i)) {
                const endC = src.indexOf('-->', i + 4);
                i = endC >= 0 ? endC + 3 : src.length;
                continue;
            }
            const tagMatch = src.slice(i).match(/^<\/?[a-zA-Z][^>]*>/);
            if (tagMatch) {
                i += tagMatch[0].length;
                continue;
            }
        }

        // 反斜杠转义符
        if (ch === '\\' && i + 1 < src.length && /[\\`*_{}[\]()#+\-.!~|>"']/.test(src[i + 1])) {
            chars.push(src[i + 1]);
            indexMap.push(i + 1);
            i += 2;
            continue;
        }

        // Markdown 行内修饰符
        if (ch === '*' || ch === '_' || ch === '~' || ch === '`') {
            i += 1;
            continue;
        }

        chars.push(ch);
        indexMap.push(i);
        i += 1;
    }

    return { stripped: chars.join(''), indexMap };
}

/**
 * 根据选区锚点精确还原在 chat[mesId].mes 原文中的 [rawStart, rawEnd]
 */
export function locateRawRange(rawMes, anchor) {
    const raw = String(rawMes ?? '');
    if (!raw || !anchor?.exact) return null;

    // 1. 先尝试原文剥离 Markdown/HTML 后精确消歧匹配（解决跨加粗/斜体/引号划词）
    const { stripped, indexMap } = buildStrippedRawIndexMap(raw);
    const hitInStripped = findBestNormalizedRange(stripped, anchor);
    if (hitInStripped) {
        const rawStart = indexMap[hitInStripped.start];
        const rawEnd = indexMap[hitInStripped.end - 1] + 1;
        if (Number.isInteger(rawStart) && Number.isInteger(rawEnd) && rawEnd > rawStart) {
            return { start: rawStart, end: rawEnd };
        }
    }

    // 2. 兜底：直接在原始字符串上做归一化匹配
    return findBestNormalizedRange(raw, anchor);
}

/**
 * 提取选区在渲染 DOM .mes_text 中的文本锚点（exact + prefix + suffix + ratio）
 */
export function extractSelectionAnchor(range, mesTextEl) {
    if (!range || !mesTextEl || range.collapsed) return null;
    const walker = document.createTreeWalker(mesTextEl, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            if (parent.closest(SKIP_TEXT_CONTAINER_SELECTOR)) return NodeFilter.FILTER_REJECT;
            return node.nodeValue ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        },
    });

    let fullText = '';
    let startOffset = -1;
    let endOffset = -1;
    const segments = [];
    let node;
    while ((node = walker.nextNode())) {
        const len = node.nodeValue.length;
        const start = fullText.length;
        fullText += node.nodeValue;
        segments.push({ node, start, end: start + len });
    }

    if (!fullText) return null;

    // 映射 Range 起止到拼接文本偏移
    const resolveBoundary = (container, offset, isEnd) => {
        if (container.nodeType === Node.TEXT_NODE) {
            const seg = segments.find(s => s.node === container);
            if (seg) return seg.start + Math.min(offset, container.nodeValue.length);
        }
        // Element 边界回退：用 compareBoundaryPoints 查找首个/最后一个交集文本节点
        for (let i = 0; i < segments.length; i += 1) {
            const seg = segments[i];
            try {
                const cmpStart = range.comparePoint(seg.node, 0);
                const cmpEnd = range.comparePoint(seg.node, seg.node.nodeValue.length);
                if (!isEnd && cmpEnd >= 0) {
                    return cmpStart <= 0 ? seg.start : seg.start;
                }
                if (isEnd && cmpStart <= 0) {
                    endOffset = seg.end;
                }
            } catch {
                /* 忽略 */
            }
        }
        return isEnd ? endOffset : -1;
    };

    startOffset = resolveBoundary(range.startContainer, range.startOffset, false);
    endOffset = resolveBoundary(range.endContainer, range.endOffset, true);

    if (startOffset < 0 || endOffset <= startOffset) {
        const rawSel = String(range.toString() || '').trim();
        if (!rawSel) return null;
        const fallbackHit = fullText.indexOf(rawSel);
        if (fallbackHit < 0) return { exact: rawSel, prefix: '', suffix: '', ratio: 0.5 };
        startOffset = fallbackHit;
        endOffset = fallbackHit + rawSel.length;
    }

    const exact = fullText.slice(startOffset, endOffset).trim();
    if (!exact) return null;
    const trimmedLead = fullText.slice(startOffset, endOffset).search(/\S/);
    const realStart = startOffset + Math.max(0, trimmedLead);
    const realEnd = realStart + exact.length;

    return {
        exact,
        prefix: fullText.slice(Math.max(0, realStart - 18), realStart),
        suffix: fullText.slice(realEnd, Math.min(fullText.length, realEnd + 18)),
        ratio: fullText.length > 0 ? realStart / fullText.length : 0,
    };
}

/* ------------------------------------------------------------------ */
/* MessageFormatter 渲染层安全高亮包裹                                   */
/* ------------------------------------------------------------------ */

function wrapRangeInTextSegments(rootFrag, startOffset, endOffset, mark) {
    const walker = document.createTreeWalker(rootFrag, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            if (parent.closest(SKIP_TEXT_CONTAINER_SELECTOR)) return NodeFilter.FILTER_REJECT;
            return node.nodeValue ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        },
    });

    let cursor = 0;
    const targets = [];
    let node;
    while ((node = walker.nextNode())) {
        const len = node.nodeValue.length;
        const segStart = cursor;
        const segEnd = cursor + len;
        cursor = segEnd;
        if (segEnd <= startOffset) continue;
        if (segStart >= endOffset) break;
        const localStart = Math.max(0, startOffset - segStart);
        const localEnd = Math.min(len, endOffset - segStart);
        if (localEnd > localStart) {
            targets.push({ node, localStart, localEnd });
        }
    }

    if (targets.length === 0) return false;
    const color = HIGHLIGHT_COLOR_SET.has(mark.color) ? mark.color : 'amber';
    const hasNote = Boolean(mark.note && String(mark.note).trim());
    let lastMarkEl = null;

    for (const { node: textNode, localStart, localEnd } of targets) {
        const text = textNode.nodeValue;
        const frag = document.createDocumentFragment();
        if (localStart > 0) {
            frag.appendChild(document.createTextNode(text.slice(0, localStart)));
        }
        const markEl = document.createElement('mark');
        markEl.className = `note-btu-hl note-btu-c-${color}${hasNote ? ' note-btu-has-note' : ''}`;
        markEl.setAttribute('data-btu-mark-id', mark.id);
        markEl.setAttribute('data-btu-color', color);
        if (hasNote) markEl.setAttribute('data-btu-has-note', '1');
        markEl.textContent = text.slice(localStart, localEnd);
        frag.appendChild(markEl);
        lastMarkEl = markEl;
        if (localEnd < text.length) {
            frag.appendChild(document.createTextNode(text.slice(localEnd)));
        }
        textNode.replaceWith(frag);
    }

    if (hasNote && lastMarkEl?.parentNode) {
        const badge = document.createElement('span');
        badge.className = 'note-btu-badge';
        badge.setAttribute('data-btu-note-id', mark.id);
        badge.setAttribute('title', String(mark.note).trim().slice(0, 120));
        const ico = document.createElement('i');
        ico.className = 'fa-regular fa-comment-dots';
        ico.setAttribute('aria-hidden', 'true');
        badge.appendChild(ico);
        lastMarkEl.after(badge);
    }

    return true;
}

function collectVisibleTextFromDom(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            const parent = node.parentElement;
            if (!parent) return NodeFilter.FILTER_REJECT;
            if (parent.closest(SKIP_TEXT_CONTAINER_SELECTOR)) return NodeFilter.FILTER_REJECT;
            return node.nodeValue ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
        },
    });
    let out = '';
    let n;
    while ((n = walker.nextNode())) {
        out += n.nodeValue;
    }
    return out;
}

function formatMessageWithMarks(html, context) {
    if (!mounted || !isFeatureEnabled()) return html;
    if (!html || context?.isSystem || context?.isReasoning) return html;

    const mesId = Number(context?.messageId);
    if (!Number.isInteger(mesId) || mesId < 0) return html;

    const list = marksByMesId.get(mesId);
    if (!list || list.length === 0) return html;

    const msg = getCtx()?.chat?.[mesId];
    if (!msg) return html;

    const activeSwipe = getMessageSwipeId(msg);
    const activeMarks = list.filter(m => Number(m.swipeId ?? 0) === activeSwipe);
    if (activeMarks.length === 0) return html;

    try {
        const tpl = document.createElement('template');
        tpl.innerHTML = html;
        for (const mark of activeMarks) {
            const visibleText = collectVisibleTextFromDom(tpl.content);
            const range = findBestNormalizedRange(visibleText, mark);
            if (!range) continue;
            wrapRangeInTextSegments(tpl.content, range.start, range.end, mark);
        }
        return tpl.innerHTML;
    } catch (err) {
        console.warn('[BetterTavern UI] 渲染划词高亮失败:', err);
        return html;
    }
}

/* ------------------------------------------------------------------ */
/* 增删改查 API 与楼层重绘                                            */
/* ------------------------------------------------------------------ */

export async function rerenderMessageById(mesId) {
    const id = Number(mesId);
    if (!Number.isInteger(id) || id < 0) return;
    const ctx = getCtx();
    const msg = ctx?.chat?.[id];
    if (!msg) return;

    try {
        if (isTauriTavern()) {
            const mod = await getScriptMod();
            if (typeof mod?.rerenderChatMessage === 'function' && mod?.isBoundedChatSurfaceView?.()) {
                mod.rerenderChatMessage(id);
                return;
            }
        }
        if (typeof ctx?.updateMessageBlock === 'function') {
            ctx.updateMessageBlock(id, msg, { rerenderMessage: true });
            return;
        }
        const mod = await getScriptMod();
        mod?.updateMessageBlock?.(id, msg, { rerenderMessage: true });
    } catch (err) {
        console.warn('[BetterTavern UI] 重绘楼层失败:', err);
    }
}

export function getAllMarks() {
    const { marks } = ensureMetadataArrays({ create: false });
    return [...marks];
}

export function getMarkById(id) {
    const { marks } = ensureMetadataArrays({ create: false });
    return marks.find(m => m.id === id) || null;
}

export function getMarksForMessage(mesId) {
    return marksByMesId.get(Number(mesId)) || [];
}

export function findMarkMatchingAnchor(mesId, anchor) {
    const ctx = getCtx();
    const msg = ctx?.chat?.[mesId];
    if (!msg || !anchor?.exact) return null;
    const swipeId = getMessageSwipeId(msg);
    const list = (marksByMesId.get(Number(mesId)) || []).filter(m => Number(m.swipeId ?? 0) === swipeId);
    const targetNorm = buildNormalizedMap(anchor.exact).norm;
    if (!targetNorm) return null;
    return (
        list.find(m => {
            const mNorm = buildNormalizedMap(m.exact).norm;
            return mNorm === targetNorm && (!anchor.prefix || !m.prefix || m.prefix.slice(-8) === anchor.prefix.slice(-8));
        }) ||
        list.find(m => {
            const mNorm = buildNormalizedMap(m.exact).norm;
            return mNorm.includes(targetNorm) || targetNorm.includes(mNorm);
        }) ||
        null
    );
}

export async function upsertMark({ id = '', mesId, anchor, color = 'amber', note = '', type = '' }) {
    const { ctx, marks } = ensureMetadataArrays({ create: true });
    const msg = ctx?.chat?.[mesId];
    if (!msg || !anchor?.exact) return null;

    const cleanColor = HIGHLIGHT_COLOR_SET.has(color) ? color : 'amber';
    const cleanNote = String(note ?? '').trim();
    const resolvedType = type || (cleanNote ? 'note' : 'highlight');
    const swipeId = getMessageSwipeId(msg);
    const mesSig = computeMesSignature(msg.mes);

    let target = id ? marks.find(m => m.id === id) : null;
    if (target) {
        target.color = cleanColor;
        target.note = cleanNote;
        target.type = cleanNote ? 'note' : resolvedType;
        target.updatedAt = Date.now();
    } else {
        target = {
            id: genId('hl'),
            type: resolvedType,
            color: cleanColor,
            mesId: Number(mesId),
            swipeId,
            mesSig,
            exact: anchor.exact,
            prefix: anchor.prefix || '',
            suffix: anchor.suffix || '',
            ratio: Number.isFinite(anchor.ratio) ? Number(anchor.ratio.toFixed(4)) : 0,
            note: cleanNote,
            createdAt: Date.now(),
        };
        marks.push(target);
    }

    rebuildMarksIndex();
    saveChatMetadata();
    onMarksChangeCb?.();
    await rerenderMessageById(mesId);
    return target;
}

export async function removeMarkById(id) {
    const { marks } = ensureMetadataArrays({ create: false });
    const idx = marks.findIndex(m => m.id === id);
    if (idx < 0) return false;
    const [removed] = marks.splice(idx, 1);
    rebuildMarksIndex();
    saveChatMetadata();
    onMarksChangeCb?.();
    if (removed) {
        await rerenderMessageById(removed.mesId);
    }
    return true;
}

export function getAllBookmarks() {
    const { bookmarks } = ensureMetadataArrays({ create: false });
    return [...bookmarks];
}

export function addFloorBookmark(mesId, label = '') {
    const { ctx, bookmarks } = ensureMetadataArrays({ create: true });
    const id = Number(mesId);
    const msg = ctx?.chat?.[id];
    if (!msg) return null;
    const swipeId = getMessageSwipeId(msg);
    const mesSig = computeMesSignature(msg.mes);
    const preview = String(msg.mes || '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[*_`~#>-]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .slice(0, 72);

    const existing = bookmarks.find(b => b.mesId === id && b.swipeId === swipeId);
    if (existing) {
        if (label.trim()) existing.label = label.trim();
        existing.updatedAt = Date.now();
        saveChatMetadata();
        onMarksChangeCb?.();
        return existing;
    }

    const item = {
        id: genId('bm'),
        mesId: id,
        swipeId,
        mesSig,
        label: label.trim() || `第 ${id + 1} 楼`,
        preview,
        createdAt: Date.now(),
    };
    bookmarks.push(item);
    saveChatMetadata();
    onMarksChangeCb?.();
    return item;
}

export function removeFloorBookmark(id) {
    const { bookmarks } = ensureMetadataArrays({ create: false });
    const idx = bookmarks.findIndex(b => b.id === id);
    if (idx < 0) return false;
    bookmarks.splice(idx, 1);
    saveChatMetadata();
    onMarksChangeCb?.();
    return true;
}

export function isMarkAnchorValid(mark) {
    const msg = getCtx()?.chat?.[mark?.mesId];
    if (!msg) return { valid: false, reason: 'missing-floor', swipeMismatch: false };
    const curSwipe = getMessageSwipeId(msg);
    if (Number(mark.swipeId ?? 0) !== curSwipe) {
        return { valid: false, reason: 'swipe-mismatch', swipeMismatch: true, curSwipe };
    }
    const { stripped } = buildStrippedRawIndexMap(msg.mes);
    const hit = findBestNormalizedRange(stripped, mark) || findBestNormalizedRange(msg.mes, mark);
    return { valid: Boolean(hit), reason: hit ? 'ok' : 'edited', swipeMismatch: false };
}

/* ------------------------------------------------------------------ */
/* 防跳屏划词编辑（在 #curEditTextarea 内自动选中精确原文区间）          */
/* ------------------------------------------------------------------ */

function waitNextFrame() {
    return new Promise(resolve => requestAnimationFrame(() => resolve()));
}

function estimateCaretOffsetTop(textarea, pos) {
    const val = textarea.value || '';
    const before = val.slice(0, pos);
    const totalLines = Math.max(1, val.split('\n').length);
    const cs = getComputedStyle(textarea);
    const lineH = parseFloat(cs.lineHeight) || (parseFloat(cs.fontSize) || 14) * 1.45;
    const padTop = parseFloat(cs.paddingTop) || 0;

    // 结合换行与折行字符数做平滑估算，大文本无需同步构建镜像 DOM 也能精准定位
    const innerW = Math.max(160, textarea.clientWidth - (parseFloat(cs.paddingLeft) || 0) - (parseFloat(cs.paddingRight) || 0));
    const avgCharW = Math.max(7, (parseFloat(cs.fontSize) || 14) * 0.72);
    const charsPerLine = Math.max(12, Math.floor(innerW / avgCharW));

    let visualLines = 0;
    for (const line of before.split('\n')) {
        visualLines += Math.max(1, Math.ceil((line.length + 1) / charsPerLine));
    }
    const estY = padTop + Math.max(0, visualLines - 1) * lineH;
    const maxY = Math.max(0, textarea.scrollHeight - textarea.clientHeight);
    if (totalLines > 1 && textarea.scrollHeight > lineH * 2) {
        return Math.min(Math.max(0, textarea.scrollHeight - lineH), estY);
    }
    return Math.min(maxY, estY);
}

export async function editSelectionInMessage(mesId, anchor, selRectTop = null) {
    const id = Number(mesId);
    const ctx = getCtx();
    const msg = ctx?.chat?.[id];
    if (!msg) return false;

    const chatEl = document.getElementById('chat');
    const mesEl = chatEl?.querySelector(`.mes[mesid="${id}"]`);
    const editBtn = mesEl?.querySelector('.mes_edit');
    if (!(editBtn instanceof HTMLElement)) return false;

    const prevScrollTop = chatEl ? chatEl.scrollTop : 0;
    const targetViewportY = Number.isFinite(selRectTop) ? selRectTop : (window.innerHeight || 780) * 0.36;

    editBtn.click();

    let textarea = null;
    for (let i = 0; i < 8; i += 1) {
        await waitNextFrame();
        const candidate = mesEl.querySelector('#curEditTextarea');
        if (candidate instanceof HTMLTextAreaElement) {
            textarea = candidate;
            break;
        }
    }
    if (!textarea) return false;

    const rawRange = locateRawRange(textarea.value, anchor);
    try {
        textarea.focus({ preventScroll: true });
    } catch {
        textarea.focus();
    }

    if (rawRange) {
        textarea.setSelectionRange(rawRange.start, rawRange.end);
    }

    const alignScrollToSelection = () => {
        if (!chatEl || !textarea.isConnected) return;
        const caretYInBox = rawRange ? estimateCaretOffsetTop(textarea, rawRange.start) : 0;
        if (textarea.scrollHeight > textarea.clientHeight + 8) {
            textarea.scrollTop = Math.max(0, caretYInBox - textarea.clientHeight * 0.35);
        }
        const boxRect = textarea.getBoundingClientRect();
        const caretViewportY = boxRect.top + (caretYInBox - textarea.scrollTop);
        const delta = caretViewportY - targetViewportY;
        if (Math.abs(delta) > 14) {
            chatEl.scrollTop = Math.max(0, chatEl.scrollTop + delta);
        }
    };

    // 先撤销原生 click 触发的瞬间跳滚，再定位到选中行
    if (chatEl && Math.abs(chatEl.scrollTop - prevScrollTop) > 40) {
        chatEl.scrollTop = prevScrollTop;
    }
    alignScrollToSelection();

    // 移动端软键盘弹出后补一次防跳屏锚定（只在短窗口内生效，不打断用户手动滑动）
    const vv = window.visualViewport;
    if (vv) {
        let userTouched = false;
        const markTouched = () => {
            userTouched = true;
        };
        const onVvResize = () => {
            if (!userTouched) alignScrollToSelection();
        };
        chatEl?.addEventListener('touchstart', markTouched, { once: true, passive: true });
        vv.addEventListener('resize', onVvResize, { passive: true });
        window.setTimeout(() => {
            vv.removeEventListener('resize', onVvResize);
            chatEl?.removeEventListener('touchstart', markTouched);
        }, 650);
    }

    return true;
}

/* ------------------------------------------------------------------ */
/* 全对话千楼检索、绑定世界书检索与 ST/TT 双端楼层跳转                   */
/* ------------------------------------------------------------------ */

function stripDisplayMarkup(text) {
    return String(text ?? '')
        .replace(/<[^>]+>/g, ' ')
        .replace(/[*_`~#>]+/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

export function searchChatMessages(query, { maxResults = MAX_CHAT_SEARCH_HITS } = {}) {
    const q = String(query ?? '').trim();
    if (!q) return [];
    const qLower = q.toLowerCase();
    const chat = getCtx()?.chat;
    if (!Array.isArray(chat) || chat.length === 0) return [];

    const results = [];
    for (let i = chat.length - 1; i >= 0; i -= 1) {
        const msg = chat[i];
        if (!msg || typeof msg.mes !== 'string') continue;
        const clean = stripDisplayMarkup(msg.mes);
        const idx = clean.toLowerCase().indexOf(qLower);
        if (idx < 0) continue;

        const sliceStart = Math.max(0, idx - 26);
        const sliceEnd = Math.min(clean.length, idx + q.length + 52);
        const snippet = `${sliceStart > 0 ? '…' : ''}${clean.slice(sliceStart, sliceEnd)}${sliceEnd < clean.length ? '…' : ''}`;
        results.push({
            mesId: i,
            isUser: Boolean(msg.is_user),
            name: msg.name || (msg.is_user ? '我' : '角色'),
            snippet,
            matchStart: idx - sliceStart + (sliceStart > 0 ? 1 : 0),
            matchLen: q.length,
            sendDate: msg.send_date || '',
        });
        if (results.length >= maxResults) break;
    }
    return results;
}

export async function getActiveCharacterWorldBooks() {
    const ctx = getCtx();
    const books = new Set();
    const char = ctx?.characters?.[ctx?.characterId];
    const mainBook = char?.data?.extensions?.world;
    if (mainBook) books.add(mainBook);

    const wi = await getWiMod();
    const fileBase = String(char?.avatar || '').replace(/\.[^.]+$/, '');
    if (fileBase && Array.isArray(wi?.world_info?.charLore)) {
        const found = wi.world_info.charLore.find(item => item?.name === fileBase);
        if (Array.isArray(found?.extraBooks)) {
            for (const b of found.extraBooks) if (b) books.add(b);
        }
    }
    const chatBook = ctx?.chatMetadata?.world_info;
    if (chatBook) books.add(chatBook);
    if (Array.isArray(wi?.selected_world_info)) {
        for (const b of wi.selected_world_info) if (b) books.add(b);
    }
    return [...books];
}

export async function searchActiveWorldInfo(query, { maxResults = MAX_WI_SEARCH_HITS } = {}) {
    const q = String(query ?? '').trim().toLowerCase();
    if (!q) return [];
    const wi = await getWiMod();
    if (typeof wi?.loadWorldInfo !== 'function') return [];

    const books = await getActiveCharacterWorldBooks();
    const hits = [];
    for (const bookName of books) {
        let data = null;
        try {
            data = await wi.loadWorldInfo(bookName);
        } catch {
            continue;
        }
        const entries = data?.entries;
        if (!entries || typeof entries !== 'object') continue;
        for (const entry of Object.values(entries)) {
            if (!entry || entry.disable) continue;
            const keys = Array.isArray(entry.key) ? entry.key.join(', ') : String(entry.key || '');
            const comment = String(entry.comment || '');
            const content = String(entry.content || '');
            if (
                keys.toLowerCase().includes(q) ||
                comment.toLowerCase().includes(q) ||
                content.toLowerCase().includes(q)
            ) {
                hits.push({
                    bookName,
                    uid: entry.uid,
                    title: comment || keys || `条目 #${entry.uid}`,
                    keys,
                    content: content.slice(0, 180),
                });
                if (hits.length >= maxResults) return hits;
            }
        }
    }
    return hits;
}

function flashTargetMessage(mesEl, { markId = '', query = '' } = {}) {
    if (!mesEl) return;
    let targetEl = mesEl;
    if (markId) {
        const markEl = mesEl.querySelector(`.note-btu-hl[data-btu-mark-id="${CSS.escape(markId)}"]`);
        if (markEl) targetEl = markEl;
    }
    targetEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    mesEl.classList.remove('st-btu-jump-flash');
    void mesEl.offsetWidth;
    mesEl.classList.add('st-btu-jump-flash');
    window.setTimeout(() => mesEl.classList.remove('st-btu-jump-flash'), 1700);
    if (markId && targetEl !== mesEl) {
        targetEl.classList.remove('st-btu-mark-flash');
        void targetEl.offsetWidth;
        targetEl.classList.add('st-btu-mark-flash');
        window.setTimeout(() => targetEl.classList.remove('st-btu-mark-flash'), 1700);
    }
    if (query) {
        // 仅做视觉震荡定位，不改动正文 DOM
        mesEl.dataset.btuJumpQuery = query;
        window.setTimeout(() => delete mesEl.dataset.btuJumpQuery, 1800);
    }
}

/**
 * 跨 ST / TT 虚拟化跳转到任意楼层（支持先切回指定 swipeId）
 */
export async function jumpToChatMessage(mesId, { swipeId = null, markId = '', query = '' } = {}) {
    const id = Number(mesId);
    const ctx = getCtx();
    const chat = ctx?.chat;
    if (!Array.isArray(chat) || !chat[id]) return false;

    const chatEl = document.getElementById('chat');
    if (!chatEl) return false;

    // 1. 确保目标楼层挂载到 DOM
    let mesEl = chatEl.querySelector(`.mes[mesid="${id}"]`);
    if (!mesEl) {
        const mod = await getScriptMod();
        if (isTauriTavern() && mod?.isBoundedChatSurfaceView?.() && typeof mod?.jumpBoundedChatSurfaceToMessage === 'function') {
            mesEl = mod.jumpBoundedChatSurfaceToMessage(id);
        } else if (typeof mod?.showMoreMessages === 'function') {
            const firstMes = chatEl.querySelector('.mes[mesid]');
            const firstId = firstMes ? Number(firstMes.getAttribute('mesid')) : chat.length;
            const needed = Math.max(1, firstId - id + 4);
            await mod.showMoreMessages(needed);
            mesEl = chatEl.querySelector(`.mes[mesid="${id}"]`);
        }
    }

    if (!mesEl) return false;

    // 2. 若需切回对应 swipe
    if (Number.isInteger(swipeId) && swipeId >= 0) {
        const curSwipe = getMessageSwipeId(chat[id]);
        if (curSwipe !== swipeId && Array.isArray(chat[id].swipes) && swipeId < chat[id].swipes.length) {
            if (typeof ctx?.swipe?.to === 'function') {
                await ctx.swipe.to(null, undefined, {
                    forceMesId: id,
                    forceSwipeId: swipeId,
                    source: 'swipe_picker',
                });
            }
            mesEl = chatEl.querySelector(`.mes[mesid="${id}"]`) || mesEl;
        }
    }

    flashTargetMessage(mesEl, { markId, query });
    return true;
}

/* ------------------------------------------------------------------ */
/* 生命周期挂载 / 卸载                                                  */
/* ------------------------------------------------------------------ */

export function mountReaderMarks({ onChange } = {}) {
    onMarksChangeCb = typeof onChange === 'function' ? onChange : null;
    mounted = true;

    const ctx = getCtx();
    if (!hookInstalled && ctx?.messageFormatter?.addHook) {
        try {
            const order = ctx.messageFormatter.order?.LATE ?? 90;
            const stage = ctx.messageFormatter.stage?.AFTER_MARKDOWN ?? 'afterMarkdown';
            ctx.messageFormatter.addHook(formatMessageWithMarks, { stage, order });
            hookInstalled = true;
        } catch (err) {
            console.warn('[BetterTavern UI] 注册 MessageFormatter 钩子失败:', err);
        }
    }

    rebuildMarksIndex();
    hydrateMountedMarkedMessages();

    const es = ctx?.eventSource;
    const et = ctx?.eventTypes;
    if (es && et && boundEvents.length === 0) {
        const onChatChanged = () => {
            reconcileMarksOnChatChange();
        };
        const onMesDeleted = () => {
            reconcileMarksOnChatChange();
        };
        const onMesUpdated = () => {
            onMarksChangeCb?.();
        };

        for (const [key, fn] of [
            ['CHAT_CHANGED', onChatChanged],
            ['MESSAGE_DELETED', onMesDeleted],
            ['MESSAGE_SWIPED', onMesUpdated],
            ['MESSAGE_EDITED', onMesUpdated],
        ]) {
            const ev = et[key];
            if (!ev) continue;
            es.on(ev, fn);
            boundEvents.push([es, ev, fn]);
        }
    }
}

export function unmountReaderMarks() {
    mounted = false;
    onMarksChangeCb = null;
    for (const [es, ev, fn] of boundEvents) {
        try {
            es.removeListener?.(ev, fn);
        } catch {
            /* 忽略 */
        }
    }
    boundEvents = [];
    marksByMesId = new Map();
}

export function hydrateMountedMarkedMessages() {
    if (!mounted || !isFeatureEnabled() || marksByMesId.size === 0) return;
    const chatEl = document.getElementById('chat');
    if (!chatEl) return;
    const ctx = getCtx();
    for (const mesEl of chatEl.querySelectorAll(':scope > .mes[mesid]')) {
        const mesId = Number(mesEl.getAttribute('mesid'));
        if (!marksByMesId.has(mesId)) continue;
        const msg = ctx?.chat?.[mesId];
        if (!msg) continue;
        const activeSwipe = getMessageSwipeId(msg);
        const hasActiveMarks = marksByMesId.get(mesId).some(m => Number(m.swipeId ?? 0) === activeSwipe);
        if (!hasActiveMarks) continue;
        if (!mesEl.querySelector('.note-btu-hl')) {
            void rerenderMessageById(mesId);
        }
    }
}
