/**
 * 方案 2 压测适配器：仅在压测配置开启时，将硬链接克隆卡（BT_* 前缀）在前端内存中派生为
 * 不同的角色名、作者、收藏、创建时间、最近聊天、字数与绑定世界书。
 *
 * - 常规用户环境下（benchDiversify 未开启）直接短路返回，零耗时、零改写。
 * - 不改动 ch.avatar 与底层 PNG 文件，确保缩略图缓存、tagMap、打开/删除等交互按真实文件名隔离运行。
 */

const LS_FLAG_KEY = 'better-tavern-ui:bench-diversify';

const ADJECTIVES = [
    '苍穹', '暮色', '绯红', '银月', '深渊', '星海', '雾港', '极夜', '琉璃', '青冥',
    '余烬', '静默', '逆光', '浮空', '霜林', '永昼', '幻梦', '绯樱', '残响', '破晓',
    'Astral', 'Velvet', 'Crimson', 'Silver', 'Hollow', 'Shattered', 'Verdant', 'Silent',
];

const NOUNS = [
    '观测日志', '编年史', '回廊', '约定', '契约', '酒馆', '纪元', '手记', '档案', '诗篇',
    '幻境', '守望者', '旅人', '继承者', '学院', '庄园', '迷城', '往事', '灯塔', '列车',
    'Covenant', 'Nocturne', 'Chronicle', 'Archive', 'Sanctuary', 'Requiem', 'Vanguard', 'Eden',
];

const JP_FRAGMENTS = [
    '夜桜の記憶', '白銀の契約', '星屑の箱庭', '紅蓮の輪舞', '蒼穹の旅路',
    '黄昏の図書館', '黎明の聖域', '幽玄の詩',
];

const CREATORS = [
    '', '', '', '灰心鼬', '奶龙王', '时之写卡器', '遥远的他', '云璃', '泉此方',
    '路西法酱', 'black and white', '大辰辰皇工作区', 'KuroNeko', 'StarForge', 'EchoLab',
    'Moriarty', 'Lumiere', 'NoctisWorkshop', 'Vespera', 'AetherInk', 'SoraStudio',
    'YukiSora', 'ChronoCraft', 'PaperMoon', 'VelvetPen', 'NightOwl',
];

const patchedObjects = new WeakSet();

export function isBenchDiversifyEnabled(ctx) {
    try {
        if (ctx?.extensionSettings?.better_tavern_ui?.benchDiversify === true) {
            return true;
        }
    } catch {
        /* 忽略 */
    }
    try {
        return globalThis.localStorage?.getItem(LS_FLAG_KEY) === '1';
    } catch {
        return false;
    }
}

function hashStr(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function nextRand(state) {
    let x = (state + 0x6d2b79f5) | 0;
    x = Math.imul(x ^ (x >>> 15), 1 | x);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
}

function buildDisplayName(seqNum, origName, seed) {
    const mode = seed % 5;
    const tag = String(seqNum).padStart(4, '0');
    const adj = ADJECTIVES[seed % ADJECTIVES.length];
    const noun = NOUNS[(seed >>> 5) % NOUNS.length];
    const shortOrig = String(origName || '角色卡')
        .replace(/[\r\n]+/g, ' ')
        .trim()
        .slice(0, 10);

    if (mode === 0) return `${adj}${noun} · ${shortOrig} [${tag}]`;
    if (mode === 1) return `${adj} ${noun} #${tag}`;
    if (mode === 2) return `${shortOrig}｜${adj}${noun}·${tag}`;
    if (mode === 3) {
        const jp = JP_FRAGMENTS[(seed >>> 8) % JP_FRAGMENTS.length];
        return `${jp} · ${shortOrig} (${tag})`;
    }
    return `【${adj}】${noun}_${tag}`;
}

export function resetBenchDiversifyState() {
    /* WeakSet 自动随 GC 释放，保留空实现以匹配卸载契约 */
}

export function applyBenchDiversifyIfEnabled(ctx) {
    if (!ctx || !Array.isArray(ctx.characters) || ctx.characters.length === 0) return false;
    if (!isBenchDiversifyEnabled(ctx)) return false;

    const now = Date.now();
    const list = ctx.characters;

    const configuredWorlds = ctx?.extensionSettings?.better_tavern_ui?.benchWorldPool;
    const worldPool = Array.isArray(configuredWorlds) && configuredWorlds.length > 0
        ? configuredWorlds
        : [];
    if (worldPool.length === 0) {
        const seenW = new Set();
        for (const ch of list) {
            const w = ch?.data?.extensions?.world;
            if (w && !seenW.has(w)) {
                seenW.add(w);
                worldPool.push(w);
            }
        }
    }

    let touched = 0;
    for (let i = 0; i < list.length; i++) {
        const ch = list[i];
        if (!ch || typeof ch !== 'object' || patchedObjects.has(ch)) continue;
        const avatar = String(ch.avatar ?? '');
        const match = avatar.match(/^BT_(\d+)__/i);
        if (!match) {
            patchedObjects.add(ch);
            continue;
        }

        const seqNum = Number.parseInt(match[1], 10) || (i + 1);
        const seed = hashStr(avatar) ^ Math.imul(seqNum, 2654435761);
        const r1 = nextRand(seed);
        const r2 = nextRand(seed ^ 0x9e3779b9);
        const r3 = nextRand(seed ^ 0x85ebca6b);
        const r4 = nextRand(seed ^ 0xc2b2ae35);

        const origName = ch.name || ch.data?.name || '';
        const newName = buildDisplayName(seqNum, origName, seed >>> 0);
        const creator = CREATORS[(seed >>> 3) % CREATORS.length];
        const fav = r1 < 0.14;

        // 分散 2024~2026 创建时间与 0~365 天前最近聊天时间
        const createdOffsetMs = Math.floor(r2 * 730 * 86400 * 1000);
        const addedTs = now - createdOffsetMs;
        const hasRecentChat = r3 < 0.45;
        const lastChatTs = hasRecentChat ? now - Math.floor(Math.pow(r4, 2) * 360 * 86400 * 1000) : 0;

        ch.name = newName;
        ch.creator = creator;
        ch.fav = fav;
        ch.date_added = addedTs;
        ch.create_date = new Date(addedTs).toISOString();
        ch.date_last_chat = lastChatTs;
        ch.chat_size = hasRecentChat ? Math.floor((r1 + 0.05) * 4_500_000) : 0;
        ch.data_size = Math.floor(180 + Math.pow(r2, 2) * 180_000);

        if (!ch.data || typeof ch.data !== 'object') ch.data = {};
        ch.data.name = newName;
        ch.data.creator = creator;
        if (!ch.data.extensions || typeof ch.data.extensions !== 'object') {
            ch.data.extensions = {};
        }
        ch.data.extensions.fav = fav;

        if (worldPool.length > 0) {
            if (r3 < 0.84) {
                ch.data.extensions.world = worldPool[(seed >>> 4) % worldPool.length];
            } else {
                ch.data.extensions.world = '';
            }
        }

        patchedObjects.add(ch);
        touched++;
    }

    return touched > 0;
}
