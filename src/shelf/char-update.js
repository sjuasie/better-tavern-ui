/**
 * 统一角色卡更新与数据保护引擎（对齐 SillyTavern / TauriTavern 原生替换机制）
 *
 * 核心保障：
 *   1. 严格校验 HTTP 状态与响应体，绝不吞错误或失败弹成功
 *   2. 支持一键备份旧版（后端无损复制 + 清晰命名，备份失败立即中止更新）
 *   3. 保留原有聊天目录、默认聊天指针 chat、收藏 fav、标签与附加世界书，活跃角色更新后自动重载原聊天
 *   4. 零覆盖世界书保护：任何导入/更新/重绑均不覆盖已有独立世界书或聊天世界书
 *   5. 兼容 TauriTavern 的 lorebook 接管、flushWorldInfoSaves、refreshCharacterAvatarImages 与 Agent 资产扫描
 *   6. 活跃角色更新前静默退回空闲态再重进，安全刷新酒馆助手内存且绝不触发其强制覆盖世界书逻辑
 */

import {
    buildMultipartHeaders,
    bumpAvatarVersion,
    getCtx,
    isFav,
    isTauriTavern,
} from './util.js';
import {
    BACKUP_TAG_NAME,
    ensureBackupWorldInfoGroup,
    isBackupTagName,
} from './sync-store.js';

let replaceGuardDepth = 0;

export function isCharacterReplaceInProgress() {
    return replaceGuardDepth > 0;
}

export function beginCharacterReplaceGuard() {
    replaceGuardDepth += 1;
    return () => {
        replaceGuardDepth = Math.max(0, replaceGuardDepth - 1);
    };
}

export function stripAvatarExt(name) {
    return String(name ?? '').replace(/\.[^.]+$/, '').trim();
}

/**
 * 弱匹配名称归一化（去除首尾空白、折叠连续空白、转小写）
 */
export function normalizeCharNameKey(name) {
    return String(name ?? '')
        .trim()
        .replace(/\s+/g, ' ')
        .toLowerCase();
}

/**
 * 提取版本号数字段（如 "v2.10" -> [2, 10]，"2.9.1" -> [2, 9, 1]）
 */
export function parseVersionSegments(raw) {
    const str = String(raw ?? '').trim();
    if (!str) return null;
    const m = str.match(/(\d+(?:\.\d+)*)/);
    if (!m) return null;
    const segs = m[1].split('.').map(s => Number.parseInt(s, 10));
    if (segs.length === 0 || segs.some(n => !Number.isFinite(n))) return null;
    return segs;
}

export function formatVersionSegments(segs) {
    if (!Array.isArray(segs) || segs.length === 0) return '';
    return `v${segs.join('.')}`;
}

/**
 * 按段比较版本号数字（2.10 > 2.9；1.2.0 与 1.2 视为相等）
 */
export function compareVersionSegments(a, b) {
    const hasA = Array.isArray(a) && a.length > 0;
    const hasB = Array.isArray(b) && b.length > 0;
    if (!hasA && !hasB) return 0;
    if (hasA && !hasB) return 1;
    if (!hasA && hasB) return -1;
    const len = Math.max(a.length, b.length);
    for (let i = 0; i < len; i++) {
        const va = i < a.length ? a[i] : 0;
        const vb = i < b.length ? b[i] : 0;
        if (va !== vb) return va - vb;
    }
    return 0;
}

// 括号包住的版本尾缀：(v2) / (1.2) / （v1.2.3） / [ver 2] / 【版本 2】 / (第2版)
const RE_VER_BRACKET =
    /\s*[(\[（【]\s*(?:(?:(?:version|ver\.?|v|版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?)|(\d+\.\d+(?:\.\d+)*)\s*版?|(\d+(?:\.\d+)*)\s*版)\s*[)\]）】]\s*$/i;

// 关键字版本尾缀：v1.2 / ver 2 / version 3 / 版本 2 / 第2版 / 2.0版（避免误切 Dev 2 等英文词尾）
const RE_VER_KEYWORD =
    /(?:(?:[\s\-_—–·~|/]*)(?<![a-zA-Z])(?:version|ver\.?|v)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(?:版本|第)\s*[:：._\-]?\s*(\d+(?:\.\d+)*)\s*版?|(?:[\s\-_—–·~|/]*)(\d+(?:\.\d+)*)\s*版)\s*$/i;

// 分隔符或空格后直接跟一串小数：- 1.2 / _1.2 / 空格 1.2 / 空格 2.0.1（不误切 EVA-01 或 1999）
const RE_VER_DECIMAL = /(?:[\s\-_—–·~|/]+)(\d+\.\d+(?:\.\d+)*)\s*$/i;

const RE_TRAILING_SEP = /[\s\-_—–·~|/]+$/;

/**
 * 剥离卡名末尾的版本尾缀，返回归一化基名与剥离出的版本数字段
 */
export function parseCharNameVersion(rawName) {
    const original = String(rawName ?? '').trim();
    if (!original) {
        return { baseName: '', baseKey: '', nameVersion: null, rawVersionText: '' };
    }

    let working = original;
    let firstSegs = null;
    let rawVerText = '';

    for (let pass = 0; pass < 2; pass++) {
        let m = working.match(RE_VER_BRACKET);
        let numStr = m ? m[1] || m[2] || m[3] : '';
        if (!m) {
            m = working.match(RE_VER_KEYWORD);
            numStr = m ? m[1] || m[2] || m[3] : '';
        }
        if (!m) {
            m = working.match(RE_VER_DECIMAL);
            numStr = m ? m[1] : '';
        }
        if (!m || !numStr) break;

        const candidateBase = working.slice(0, m.index).replace(RE_TRAILING_SEP, '').trim();
        if (!candidateBase) break;

        const segs = parseVersionSegments(numStr);
        if (!segs) break;

        working = candidateBase;
        if (!firstSegs) {
            firstSegs = segs;
            rawVerText = numStr;
        }
    }

    return {
        baseName: working,
        baseKey: normalizeCharNameKey(working),
        nameVersion: firstSegs,
        rawVersionText: rawVerText,
    };
}

function toTimestampMs(raw) {
    if (typeof raw === 'number' && Number.isFinite(raw)) return raw;
    const str = String(raw ?? '').trim();
    if (!str) return 0;
    const num = Number(str);
    if (Number.isFinite(num) && num > 0) return num;
    // 兼容 ST humanizedDateTime 格式：YYYY-M-D @Hh Mm Ss msm
    const stMatch = str.match(
        /^(\d{4})-(\d{1,2})-(\d{1,2})\s*@(\d{1,2})h\s*(\d{1,2})m\s*(\d{1,2})s(?:\s*(\d{1,3})ms)?/i,
    );
    if (stMatch) {
        const dt = new Date(
            Number(stMatch[1]),
            Number(stMatch[2]) - 1,
            Number(stMatch[3]),
            Number(stMatch[4]),
            Number(stMatch[5]),
            Number(stMatch[6]),
            Number(stMatch[7] || 0),
        );
        const ms = dt.getTime();
        if (Number.isFinite(ms)) return ms;
    }
    const parsed = Date.parse(str);
    return Number.isFinite(parsed) ? parsed : 0;
}

export function getCharVersionInfo(ch) {
    const parsed = parseCharNameVersion(ch?.name);
    const fieldRaw = String(ch?.data?.character_version ?? ch?.character_version ?? '').trim();
    const fieldVersion = parseVersionSegments(fieldRaw);
    const importTs = toTimestampMs(ch?.date_added) || toTimestampMs(ch?.create_date);
    const displayVersion =
        formatVersionSegments(parsed.nameVersion) || formatVersionSegments(fieldVersion) || '';
    return {
        baseName: parsed.baseName,
        baseKey: parsed.baseKey,
        nameVersion: parsed.nameVersion,
        fieldVersion,
        fieldRaw,
        importTs,
        displayVersion,
    };
}

/**
 * 角色卡版本优先级比较（返回 >0 表示 a 更新，<0 表示 b 更新，0 表示相同）：
 *   1. 第一优先：卡名末尾剥离的版本数字段
 *   2. 第二优先：卡内 character_version 字段数字段（按段比，2.10 > 2.9）
 *   3. 第三优先：导入时间（date_added / create_date，可选关闭）
 */
export function compareCharacterVersionInfo(a, b, { compareImportTime = true } = {}) {
    const aName = a?.nameVersion;
    const bName = b?.nameVersion;
    const aField = a?.fieldVersion;
    const bField = b?.fieldVersion;

    if (aName && bName) {
        const d = compareVersionSegments(aName, bName);
        if (d !== 0) return d;
    } else if (aName || bName) {
        const aEff = aName || aField;
        const bEff = bName || bField;
        const d = compareVersionSegments(aEff, bEff);
        if (d !== 0) return d;
    }

    const fieldDiff = compareVersionSegments(aField, bField);
    if (fieldDiff !== 0) return fieldDiff;

    if (!compareImportTime) return 0;
    return (a?.importTs || 0) - (b?.importTs || 0);
}

/**
 * 比较待导入角色卡与卡库已有角色卡的新旧关系
 */
export function compareIncomingCardVersion(incomingCardName, incomingFieldVersion, existingChar) {
    const inParsed = parseCharNameVersion(incomingCardName);
    const inFieldSegs = parseVersionSegments(incomingFieldVersion);
    const inInfo = {
        nameVersion: inParsed.nameVersion,
        fieldVersion: inFieldSegs,
        importTs: 0,
    };
    const exInfo = getCharVersionInfo(existingChar);
    const diff = compareCharacterVersionInfo(inInfo, exInfo, { compareImportTime: false });
    const incomingLabel =
        formatVersionSegments(inParsed.nameVersion) || formatVersionSegments(inFieldSegs) || '';
    const existingLabel = exInfo.displayVersion || '';
    return {
        relation: diff > 0 ? 'newer' : diff < 0 ? 'older' : 'same',
        incomingLabel,
        existingLabel,
        incomingBaseKey: inParsed.baseKey,
        existingBaseKey: exInfo.baseKey,
    };
}

function pushBucket(map, key, ch) {
    if (!key) return;
    let bucket = map.get(key);
    if (!bucket) {
        bucket = [];
        map.set(key, bucket);
    }
    bucket.push(ch);
}

function sortMatchedBucket(bucket, versionByAvatar, activeAvatar = '', preferredExactKey = '') {
    if (bucket.length <= 1) return bucket;
    bucket.sort((a, b) => {
        const va = versionByAvatar.get(a.avatar) || getCharVersionInfo(a);
        const vb = versionByAvatar.get(b.avatar) || getCharVersionInfo(b);
        const verDiff = compareCharacterVersionInfo(vb, va, { compareImportTime: true });
        if (verDiff !== 0) return verDiff;

        if (activeAvatar) {
            if (a.avatar === activeAvatar) return -1;
            if (b.avatar === activeAvatar) return 1;
        }
        const chatDiff = toTimestampMs(b.date_last_chat) - toTimestampMs(a.date_last_chat);
        if (chatDiff !== 0) return chatDiff;

        if (preferredExactKey) {
            const aExact = normalizeCharNameKey(a.name) === preferredExactKey ? 1 : 0;
            const bExact = normalizeCharNameKey(b.name) === preferredExactKey ? 1 : 0;
            if (aExact !== bExact) return bExact - aExact;
        }
        return 0;
    });
    return bucket;
}

/**
 * 单遍 O(N) 构建角色卡弱匹配索引（千卡/万卡场景 ~2-3ms，后续单次查询 O(1)）
 * - 支持同名匹配 + 去版本尾缀基名匹配（v1.2 / ver 2 / 版本 2 / (v2) / - 1.2 / 空格小数等）
 * - 桶内按最新版本自动排序：卡名版本段 > character_version > 导入时间
 * - 自动跳过带受保护「备份」标签的历史备份卡，避免下次导入误检
 */
export function buildCharacterMatchIndex(characters, activeAvatar = '', ctx = getCtx()) {
    const byName = new Map();
    const byBaseName = new Map();
    const byAvatarStem = new Map();
    const byBaseAvatarStem = new Map();
    const byAvatar = new Map();
    const versionByAvatar = new Map();
    const list = Array.isArray(characters) ? characters : [];

    const backupTagIds = new Set();
    for (const t of ctx?.tags ?? []) {
        if (t?.id && isBackupTagName(t.name)) backupTagIds.add(t.id);
    }
    const tagMap = backupTagIds.size > 0 && ctx?.tagMap && typeof ctx.tagMap === 'object' ? ctx.tagMap : null;

    for (let i = 0; i < list.length; i++) {
        const ch = list[i];
        if (!ch || !ch.avatar) continue;
        byAvatar.set(ch.avatar, ch);

        if (tagMap) {
            const mapped = tagMap[ch.avatar];
            if (Array.isArray(mapped) && mapped.some(tid => backupTagIds.has(tid))) {
                continue;
            }
        }

        const verInfo = getCharVersionInfo(ch);
        versionByAvatar.set(ch.avatar, verInfo);

        const nameKey = normalizeCharNameKey(ch.name);
        pushBucket(byName, nameKey, ch);
        pushBucket(byBaseName, verInfo.baseKey, ch);

        const stemRaw = stripAvatarExt(ch.avatar);
        const stemKey = normalizeCharNameKey(stemRaw);
        pushBucket(byAvatarStem, stemKey, ch);
        const stemBaseKey = parseCharNameVersion(stemRaw).baseKey;
        if (stemBaseKey && stemBaseKey !== stemKey) {
            pushBucket(byBaseAvatarStem, stemBaseKey, ch);
        }
    }

    for (const [k, bucket] of byName) {
        sortMatchedBucket(bucket, versionByAvatar, activeAvatar, k);
    }
    for (const bucket of byBaseName.values()) {
        sortMatchedBucket(bucket, versionByAvatar, activeAvatar, '');
    }
    for (const bucket of byAvatarStem.values()) {
        sortMatchedBucket(bucket, versionByAvatar, activeAvatar, '');
    }
    for (const bucket of byBaseAvatarStem.values()) {
        sortMatchedBucket(bucket, versionByAvatar, activeAvatar, '');
    }

    return {
        byName,
        byBaseName,
        byAvatarStem,
        byBaseAvatarStem,
        byAvatar,
        versionByAvatar,
        activeAvatar,
    };
}

/**
 * O(1) 智能弱检测：同名或去除版本尾缀后同基名均可命中，结果按最新版本优先排列
 */
export function findMatchingOldCharacters(index, cardName, fallbackStem = '') {
    if (!index) return [];
    const nameKey = normalizeCharNameKey(cardName);
    const parsedName = parseCharNameVersion(cardName);
    const baseKey = parsedName.baseKey;

    const exactHits = nameKey ? index.byName?.get(nameKey) : null;
    const baseHits = baseKey ? index.byBaseName?.get(baseKey) : null;

    if (exactHits?.length || baseHits?.length) {
        if (!exactHits?.length) return baseHits;
        if (!baseHits?.length || exactHits === baseHits) return exactHits;
        const merged = [];
        const seen = new Set();
        for (const ch of exactHits) {
            if (!seen.has(ch.avatar)) {
                seen.add(ch.avatar);
                merged.push(ch);
            }
        }
        for (const ch of baseHits) {
            if (!seen.has(ch.avatar)) {
                seen.add(ch.avatar);
                merged.push(ch);
            }
        }
        return sortMatchedBucket(merged, index.versionByAvatar, index.activeAvatar, nameKey);
    }

    const stemRaw = fallbackStem || cardName;
    const stemKey = normalizeCharNameKey(stemRaw);
    const stemBaseKey = parseCharNameVersion(stemRaw).baseKey;
    const stemHits =
        (stemKey ? index.byAvatarStem?.get(stemKey) : null) ||
        (stemBaseKey ? index.byBaseAvatarStem?.get(stemBaseKey) : null) ||
        (stemBaseKey ? index.byBaseName?.get(stemBaseKey) : null);
    if (stemHits?.length) return stemHits;
    return [];
}

/**
 * 读取最新实时世界书名集合（小写），确保写盘前绝不基于过期缓存误覆盖
 */
export async function getLiveWorldNameLowerSet(wiMod = null) {
    const mod = wiMod || (await import('/scripts/world-info.js').catch(() => null));
    const names = Array.isArray(mod?.world_names)
        ? mod.world_names
        : getCtx()?.getWorldInfoNames?.() ?? [];
    const set = new Set();
    for (let i = 0; i < names.length; i++) {
        const n = String(names[i] ?? '').trim();
        if (n) set.add(n.toLowerCase());
    }
    return set;
}

/**
 * 分配绝不与现有世界书冲突的新书名
 */
export function allocateUniqueWorldName(desiredName, occupiedLowerSet) {
    const base = String(desiredName ?? '').trim() || '新世界书';
    const lower = base.toLowerCase();
    if (!occupiedLowerSet.has(lower)) {
        occupiedLowerSet.add(lower);
        return base;
    }
    const cleanBase = base.replace(/\s*\(\d+\)$/, '') || '新世界书';
    for (let n = 2; n < 100000; n++) {
        const candidate = `${cleanBase} (${n})`;
        const cLower = candidate.toLowerCase();
        if (!occupiedLowerSet.has(cLower)) {
            occupiedLowerSet.add(cLower);
            return candidate;
        }
    }
    const fallback = `${cleanBase}_${Date.now().toString(36)}`;
    occupiedLowerSet.add(fallback.toLowerCase());
    return fallback;
}

/**
 * 零覆盖安全保存新世界书：始终校验实时书库，若重名自动另存为不冲突的新书名
 */
export async function saveNewWorldInfoSafely(
    desiredName,
    worldData,
    { wiMod = null, reservedWorlds = null, updateList = true } = {},
) {
    const mod = wiMod || (await import('/scripts/world-info.js'));
    const liveOccupied = await getLiveWorldNameLowerSet(mod);
    if (reservedWorlds instanceof Set) {
        for (const n of reservedWorlds) liveOccupied.add(String(n).toLowerCase());
    }

    const finalName = allocateUniqueWorldName(desiredName, liveOccupied);
    if (reservedWorlds instanceof Set) {
        reservedWorlds.add(finalName.toLowerCase());
    }

    await mod.saveWorldInfo(finalName, worldData, true);
    if (updateList) {
        await mod.updateWorldInfoList?.();
    }
    return finalName;
}

function formatBackupStamp(date = new Date()) {
    const pad = n => String(n).padStart(2, '0');
    return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}-${pad(date.getHours())}${pad(date.getMinutes())}`;
}

/**
 * 确保受保护的自动备份角色标签（含不可见字符后缀）存在，不与用户同名标签冲突
 */
export function ensureBackupCharacterTag(ctx = getCtx()) {
    if (!ctx || !Array.isArray(ctx.tags)) return null;
    let tagObj = ctx.tags.find(t => t && isBackupTagName(t.name));
    if (!tagObj) {
        let maxOrder = 0;
        for (const t of ctx.tags) {
            const ord = Number(t?.sort_order) || 0;
            if (ord > maxOrder) maxOrder = ord;
        }
        tagObj = {
            id:
                typeof ctx.uuidv4 === 'function'
                    ? ctx.uuidv4()
                    : `tag-btu-backup-${Date.now().toString(36)}`,
            name: BACKUP_TAG_NAME,
            folder_type: 'NONE',
            filter_state: 'UNDEFINED',
            sort_order: maxOrder + 1,
            is_hidden_on_character_card: false,
            color: '#64748b',
            color2: '',
            create_date: Date.now(),
        };
        ctx.tags.push(tagObj);
    }
    return tagObj;
}

async function suppressBackupCardPrompts(oldAvatar, backupAvatar, oldWorldName, backupWorldName, ctx) {
    // 1. 抑制 ST/TT 打开备份卡时的「导入内嵌世界书」与「导入角色正则」弹窗
    try {
        const { accountStorage } = await import('/scripts/util/AccountStorage.js');
        accountStorage.setItem(`AlertWI_${backupAvatar}`, 'true');
        accountStorage.setItem(`AlertRegex_${backupAvatar}`, 'true');
    } catch {
        try {
            localStorage.setItem(`AlertWI_${backupAvatar}`, 'true');
            localStorage.setItem(`AlertRegex_${backupAvatar}`, 'true');
        } catch {
            /* 忽略 */
        }
    }

    let settingsDirty = false;
    const ext = ctx?.extensionSettings;
    if (ext && typeof ext === 'object') {
        // 2. 同步 ST 角色局部正则许可列表，避免再次弹窗询问
        if (Array.isArray(ext.character_allowed_regex) && ext.character_allowed_regex.includes(oldAvatar)) {
            if (!ext.character_allowed_regex.includes(backupAvatar)) {
                ext.character_allowed_regex.push(backupAvatar);
                settingsDirty = true;
            }
        }
        // 3. 同步酒馆助手已询问/启用记录（持久化至 settings.json）
        const thScript = ext.tavern_helper?.script;
        if (thScript && typeof thScript === 'object') {
            if (Array.isArray(thScript.popuped?.characters) && !thScript.popuped.characters.includes(backupAvatar)) {
                thScript.popuped.characters.push(backupAvatar);
                settingsDirty = true;
            }
            if (
                Array.isArray(thScript.enabled?.characters) &&
                thScript.enabled.characters.includes(oldAvatar) &&
                !thScript.enabled.characters.includes(backupAvatar)
            ) {
                thScript.enabled.characters.push(backupAvatar);
                settingsDirty = true;
            }
            if (backupWorldName) {
                if (Array.isArray(thScript.popuped?.worldbooks) && !thScript.popuped.worldbooks.includes(backupWorldName)) {
                    thScript.popuped.worldbooks.push(backupWorldName);
                    settingsDirty = true;
                }
                if (
                    oldWorldName &&
                    Array.isArray(thScript.enabled?.worldbooks) &&
                    thScript.enabled.worldbooks.includes(oldWorldName) &&
                    !thScript.enabled.worldbooks.includes(backupWorldName)
                ) {
                    thScript.enabled.worldbooks.push(backupWorldName);
                    settingsDirty = true;
                }
            }
        }
    }
    if (settingsDirty) {
        ctx?.saveSettingsDebounced?.();
    }
}

function isWorldUsedByOtherCharsOrChat(worldName, excludeAvatars, wiMod, ctx) {
    const clean = String(worldName ?? '').trim();
    if (!clean) return false;
    const excluded = new Set((excludeAvatars ?? []).filter(Boolean));
    const excludedStems = new Set([...excluded].map(av => stripAvatarExt(av)));

    // 活跃聊天的聊天世界书若指向此书，也不应原位改写
    const chatWorld = String(ctx?.chatMetadata?.world_info ?? '').trim();
    if (chatWorld && chatWorld === clean) return true;

    const charLore = Array.isArray(wiMod?.world_info?.charLore) ? wiMod.world_info.charLore : [];
    for (const entry of charLore) {
        if (!entry?.name || excludedStems.has(entry.name)) continue;
        if (Array.isArray(entry.extraBooks) && entry.extraBooks.includes(clean)) return true;
    }

    for (const ch of ctx?.characters ?? []) {
        if (!ch?.avatar || excluded.has(ch.avatar)) continue;
        if (String(ch?.data?.extensions?.world ?? '').trim() === clean) return true;
    }
    return false;
}

/**
 * 无损备份旧角色卡（及可选同步备份旧绑定世界书）到卡库：
 *   - 备份卡命名：「原名-YYYYMMDD-HHmm备份」，不继承收藏，保留原有标签并额外追加受保护的「备份」标签
 *   - 旧绑定世界书备份命名：「原书名-YYYYMMDD-HHmm备份」，绑定到备份卡并加入受保护的「备份」世界书分组
 *   - 自动抑制 ST/TT 打开备份卡时的「导入世界书 / 正则」弹窗
 *   - 备份失败立即抛错，阻止后续替换流程继续执行
 */
export async function backupCharacterCard(
    oldChar,
    { oldPrimaryWorld = '', wiMod = null, reservedWorlds = null, updateWorldList = false, stamp = '' } = {},
) {
    const ctx = getCtx();
    if (!ctx || !oldChar?.avatar) {
        throw new Error('缺少待备份的旧角色卡信息');
    }

    const timeStamp = stamp || formatBackupStamp();
    const headers = typeof ctx.getRequestHeaders === 'function'
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };

    const res = await fetch('/api/characters/duplicate', {
        method: 'POST',
        headers,
        body: JSON.stringify({ avatar_url: oldChar.avatar }),
        cache: 'no-cache',
    });
    if (!res.ok) {
        throw new Error(`备份旧卡失败（HTTP ${res.status}）`);
    }
    const data = await res.json().catch(() => null);
    const backupAvatar = String(data?.path ?? '').trim();
    if (!backupAvatar || data?.error || backupAvatar === oldChar.avatar) {
        throw new Error('备份旧卡失败，未生成有效副本');
    }

    // 1. 保留旧卡原有标签（新卡仍沿用原 avatar 自动继承全部标签与收藏），并为旧备份卡追加受保护的「备份」标签
    ctx.tagMap = ctx.tagMap || {};
    const origTagIds = Array.isArray(ctx.tagMap[oldChar.avatar]) ? [...ctx.tagMap[oldChar.avatar]] : [];
    const backupTag = ensureBackupCharacterTag(ctx);
    const nextBackupTags = [...new Set([...origTagIds, ...(backupTag?.id ? [backupTag.id] : [])])];
    ctx.tagMap[backupAvatar] = nextBackupTags;
    ctx.saveSettingsDebounced?.();

    // 2. 若旧卡已绑定真实存在的独立世界书，同步备份为「原书名-时间戳备份」并加入受保护的「备份」世界书分组
    let backupWorldName = '';
    const cleanOldWorld = String(oldPrimaryWorld ?? '').trim();
    if (cleanOldWorld) {
        try {
            const mod = wiMod || (await import('/scripts/world-info.js').catch(() => null));
            const liveWorlds = await getLiveWorldNameLowerSet(mod);
            if (mod && liveWorlds.has(cleanOldWorld.toLowerCase())) {
                const oldData = await mod.loadWorldInfo?.(cleanOldWorld);
                if (oldData && typeof oldData === 'object') {
                    backupWorldName = await saveNewWorldInfoSafely(
                        `${cleanOldWorld}-${timeStamp}备份`,
                        structuredClone(oldData),
                        {
                            wiMod: mod,
                            reservedWorlds,
                            updateList: updateWorldList,
                        },
                    );
                    ensureBackupWorldInfoGroup({ books: [backupWorldName] });
                }
            }
        } catch (err) {
            throw new Error(`备份旧世界书「${cleanOldWorld}」失败：${err?.message || err}`);
        }
    }

    // 3. 仅通过 merge-attributes 设置备份卡显示名、取消收藏并改绑到备份世界书（绝不调 rename，绝不动聊天目录）
    const baseName = String(oldChar.name || stripAvatarExt(oldChar.avatar)).trim();
    const backupDisplayName = `${baseName}-${timeStamp}备份`;
    const backupExt = { fav: false };
    if (backupWorldName) {
        backupExt.world = backupWorldName;
    }
    try {
        await fetch('/api/characters/merge-attributes', {
            method: 'POST',
            headers,
            body: JSON.stringify({
                avatar: backupAvatar,
                name: backupDisplayName,
                fav: false,
                data: {
                    name: backupDisplayName,
                    extensions: backupExt,
                },
            }),
            cache: 'no-cache',
        });
    } catch {
        /* 副本已安全落盘，改显示名失败不影响备份有效性 */
    }

    // 4. 抑制打开备份卡时的世界书 / 正则 / 脚本重复提示
    await suppressBackupCardPrompts(oldChar.avatar, backupAvatar, cleanOldWorld, backupWorldName, ctx);

    return { backupAvatar, backupDisplayName, backupWorldName };
}

/**
 * 导出下载旧版角色卡 PNG 到本地（非破坏性辅助功能）
 */
export async function exportOldCharacterPng(oldChar) {
    const ctx = getCtx();
    if (!ctx || !oldChar?.avatar) throw new Error('未找到可导出的旧角色卡');
    const headers = typeof ctx.getRequestHeaders === 'function'
        ? ctx.getRequestHeaders()
        : { 'Content-Type': 'application/json' };

    const res = await fetch('/api/characters/export', {
        method: 'POST',
        headers,
        body: JSON.stringify({ format: 'png', avatar_url: oldChar.avatar }),
    });
    if (!res.ok) throw new Error(`导出失败（HTTP ${res.status}）`);
    const blob = await res.blob();
    const stem = stripAvatarExt(oldChar.avatar) || 'character';
    const filename = `${stem}_backup.png`;
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    URL.revokeObjectURL(a.href);
    a.remove();
    return filename;
}

/**
 * 补全可能处于 shallow 状态的旧角色卡完整快照（确保 fav / chat / extensions.world 准确）
 */
export async function hydrateCharacterSnapshot(oldChar) {
    if (!oldChar?.avatar) return null;
    const ctx = getCtx();
    let full = oldChar;

    const needsHydrate =
        Boolean(oldChar.shallow) ||
        !oldChar.data ||
        typeof oldChar.data !== 'object' ||
        !oldChar.data.extensions;

    if (needsHydrate && ctx) {
        try {
            const headers = typeof ctx.getRequestHeaders === 'function'
                ? ctx.getRequestHeaders()
                : { 'Content-Type': 'application/json' };
            const res = await fetch('/api/characters/get', {
                method: 'POST',
                headers,
                body: JSON.stringify({ avatar_url: oldChar.avatar }),
                cache: 'no-cache',
            });
            if (res.ok) {
                const json = await res.json();
                if (json && typeof json === 'object') full = json;
            }
        } catch {
            /* 回退使用已有内存对象 */
        }
    }

    const oldFav = Boolean(isFav(full) || full?.data?.extensions?.fav === true || full?.data?.extensions?.fav === 'true');
    const oldChat = String(full?.chat ?? oldChar?.chat ?? '').replace(/\.jsonl$/i, '').trim();
    const oldPrimaryWorld = String(full?.data?.extensions?.world ?? oldChar?.data?.extensions?.world ?? '').trim();

    return {
        avatar: oldChar.avatar,
        name: String(full?.name ?? oldChar.name ?? stripAvatarExt(oldChar.avatar)).trim(),
        oldFav,
        oldChat,
        oldPrimaryWorld,
        raw: full,
    };
}

/**
 * 检查是否正在生成消息（生成期间禁止替换角色卡，与 ST/TT 原生一致）
 */
async function assertNotGenerating(scriptMod) {
    const generating =
        typeof scriptMod?.isGenerating === 'function'
            ? scriptMod.isGenerating()
            : Boolean(scriptMod?.is_send_press);
    if (generating) {
        throw new Error('当前正在生成回复，请先停止生成后再更新角色卡');
    }
}

/**
 * 若当前已打开的目标角色在待更新列表中，先通过原生 closeCurrentChat() 干净退回空闲态：
 *   - 确保未保存聊天落盘
 *   - 干净卸载 TT 聊天 DOM 虚拟化
 *   - 使酒馆助手 useCharacterSettingsStore 的 avatar 归空，彻底杜绝旧角色脚本/变量回写覆盖新卡
 *   - 期间锁定 welcome 重定向守卫，避免意外切回书架
 */
export async function prepareActiveCharForReplace(targetAvatars) {
    const ctx = getCtx();
    const scriptMod = await import('/script.js');
    await assertNotGenerating(scriptMod);

    const targets = new Set((Array.isArray(targetAvatars) ? targetAvatars : [targetAvatars]).filter(Boolean));
    const activeIdx = ctx?.characterId !== undefined && ctx?.characterId !== null ? Number(ctx.characterId) : -1;
    const activeChar = Number.isInteger(activeIdx) && activeIdx >= 0 ? ctx?.characters?.[activeIdx] : null;

    if (!activeChar?.avatar || !targets.has(activeChar.avatar)) {
        return { wasActive: false, avatar: '', chatFile: '', releaseGuard: null };
    }

    const chatFile = String(ctx?.chatId || activeChar.chat || '').replace(/\.jsonl$/i, '').trim();
    const releaseGuard = beginCharacterReplaceGuard();

    try {
        if (typeof scriptMod.closeCurrentChat === 'function') {
            const closed = await scriptMod.closeCurrentChat();
            if (closed === false) {
                releaseGuard();
                throw new Error('当前正在生成回复，请先停止生成后再更新角色卡');
            }
        }
    } catch (err) {
        releaseGuard();
        throw err;
    }

    return {
        wasActive: true,
        avatar: activeChar.avatar,
        chatFile,
        releaseGuard,
    };
}

/**
 * 更新结束后恢复原先打开的角色与聊天（即使更新失败也安全复原原会话，避免滞留欢迎页）
 */
export async function restoreActiveCharAfterReplace(session, { refreshCharacters = true } = {}) {
    if (!session?.wasActive) return;
    const ctx = getCtx();
    const scriptMod = await import('/script.js');

    try {
        if (refreshCharacters) {
            await ctx?.getCharacters?.();
        }
        const chars = getCtx()?.characters ?? [];
        const newIdx = chars.findIndex(c => c?.avatar === session.avatar);
        if (newIdx >= 0) {
            // 确保内存中的默认 chat 指向原会话
            if (session.chatFile) {
                chars[newIdx].chat = session.chatFile;
            }
            if (typeof scriptMod.selectCharacterById === 'function') {
                await scriptMod.selectCharacterById(newIdx, {
                    switchMenu: false,
                    ...(session.chatFile ? { chatFile: session.chatFile } : {}),
                });
            }
            // ST 的 selectCharacterById 不接受 chatFile 选项，若打开的不是目标聊天则补调 openCharacterChat
            const curChat = String(getCtx()?.chatId ?? '').replace(/\.jsonl$/i, '').trim();
            if (session.chatFile && curChat !== session.chatFile && typeof scriptMod.openCharacterChat === 'function') {
                await scriptMod.openCharacterChat(session.chatFile);
            }
        }
    } catch (err) {
        console.warn('[BetterTavern UI] 更新后恢复原聊天会话失败:', err);
    } finally {
        session.releaseGuard?.();
    }
}

/**
 * 刷新指定角色卡在页面与浏览器缓存中的头像缩略图和原图（兼容 ST 与 TT）
 */
export async function refreshReplacedAvatarCaches(avatarKey) {
    if (!avatarKey) return;
    const ver = bumpAvatarVersion(avatarKey);
    const ctx = getCtx();

    try {
        const scriptMod = await import('/script.js');
        if (typeof scriptMod.refreshCharacterAvatarImages === 'function') {
            await scriptMod.refreshCharacterAvatarImages(avatarKey);
        }
    } catch {
        /* 回退到通用刷新 */
    }

    const baseThumb =
        typeof ctx?.getThumbnailUrl === 'function'
            ? ctx.getThumbnailUrl('avatar', avatarKey)
            : `/thumbnail?type=avatar&file=${encodeURIComponent(avatarKey)}`;
    const baseFull = `/characters/${encodeURIComponent(avatarKey)}`;

    void fetch(baseThumb, { method: 'GET', cache: 'reload' }).catch(() => {});
    void fetch(baseFull, { method: 'GET', cache: 'reload' }).catch(() => {});

    const encodedAvatar = encodeURIComponent(avatarKey);
    for (const img of document.querySelectorAll('img')) {
        if (!(img instanceof HTMLImageElement)) continue;
        const src = img.getAttribute('src') || '';
        if (!src) continue;
        if (src.includes(encodedAvatar) || src.includes(avatarKey)) {
            if (src.startsWith('/thumbnail') || src.startsWith('/characters/')) {
                const clean = src.replace(/([?&])(v|t)=\d+/g, '$1').replace(/[?&]$/, '');
                img.src = `${clean}${clean.includes('?') ? '&' : '?'}v=${ver}`;
            }
        }
    }
}

async function readHttpErrorMessage(res, fallbackPrefix = '请求失败') {
    let details = '';
    try {
        const cloned = res.clone();
        const payload = await cloned.json();
        details = String(payload?.error || payload?.message || '').trim();
    } catch {
        try {
            details = String(await res.text()).trim().slice(0, 160);
        } catch {
            /* 忽略 */
        }
    }
    return details || `${fallbackPrefix}（HTTP ${res.status}）`;
}

async function notifyTauriAgentPostImport(avatarFileName, data) {
    if (!isTauriTavern()) return;
    const post = data?.post_import;
    if (!post?.has_agent_profiles && !post?.has_agent_skills) return;
    try {
        const mod = await import('/scripts/tauri/agent-import-postprocess.js');
        mod.enqueueImportedCharacterAgentAssetScan?.({
            avatarFileName,
            label: stripAvatarExt(avatarFileName),
            character: data.character,
            postImport: post,
        });
    } catch {
        /* 非 TT 或版本不含此模块时静默跳过 */
    }
}

export async function pauseTauriAgentImportQueue() {
    if (!isTauriTavern()) return () => {};
    try {
        const mod = await import('/scripts/tauri/agent-import-postprocess.js');
        mod.pauseImportedCharacterAgentAssetQueue?.();
        return () => {
            try {
                mod.resumeImportedCharacterAgentAssetQueue?.();
            } catch {
                /* 忽略 */
            }
        };
    } catch {
        return () => {};
    }
}

function getBookEntryCount(book) {
    if (!book || typeof book !== 'object' || !book.entries) return 0;
    if (Array.isArray(book.entries)) return book.entries.length;
    if (typeof book.entries === 'object') return Object.keys(book.entries).length;
    return 0;
}

/**
 * 统一执行「更新已有角色卡」（兼容本地文件、TT stagedPath、经典模式、极速批导与详情页替换）
 *
 * @param {object} opts
 * @param {object} opts.targetChar          目标旧角色卡对象（须含 avatar）
 * @param {File|null} [opts.file]           新角色卡文件
 * @param {string} [opts.fileExt]           文件后缀（png/json/charx/yaml/yml/byaf）
 * @param {string} [opts.stagedPath]        TT URL 暂存路径（与 file 二选一）
 * @param {string} [opts.targetName]        期望角色显示名（留空则沿用新卡内嵌名称）
 * @param {string} [opts.originalName]      新卡原始内嵌名称（用于判断是否需要补写 rename）
 * @param {boolean} [opts.backupOld=true]   更新前是否在卡库无损备份旧版
 * @param {'keep'|'import-new'|'bind-existing'} [opts.worldPolicy='keep'] 世界书安全策略（绝不覆盖已有世界书）
 * @param {string} [opts.desiredWorldName]  import-new 时的期望新书名，或 bind-existing 时的目标已有书名
 * @param {object|null} [opts.embeddedBook] 已解析的新卡内嵌 character_book（可选）
 * @param {boolean} [opts.skipCharListRefresh=false]  极速批量模式设为 true，由批末统一刷新
 * @param {boolean} [opts.skipActiveSessionManage=false] 由外层批处理统一管理活跃会话关闭/重开
 * @param {Set<string>|null} [opts.reservedWorlds] 批处理共享的已占世界书名（小写）
 * @returns {Promise<{
 *   avatar: string,
 *   backupAvatar: string,
 *   worldName: string,
 *   worldAction: 'kept'|'created'|'bound'|'none',
 *   favRestored: boolean,
 *   chatRestored: boolean,
 *   notes: string[],
 *   data: any,
 * }>}
 */
export async function updateExistingCharacter({
    targetChar,
    file = null,
    fileExt = '',
    stagedPath = '',
    targetName = '',
    originalName = '',
    backupOld = true,
    worldPolicy = 'keep',
    desiredWorldName = '',
    embeddedBook = null,
    skipCharListRefresh = false,
    skipActiveSessionManage = false,
    reservedWorlds = null,
} = {}) {
    const ctx = getCtx();
    if (!ctx) throw new Error('酒馆尚未就绪，请刷新后重试');
    if (!targetChar?.avatar) throw new Error('未指定要更新的旧角色卡');
    if (!file && !stagedPath) throw new Error('缺少用于更新的角色卡文件');

    const scriptMod = await import('/script.js');
    await assertNotGenerating(scriptMod);

    // 1. 快照旧卡完整元数据（收藏、默认聊天指针、原主世界书）
    const snapshot = await hydrateCharacterSnapshot(targetChar);
    if (!snapshot) throw new Error('无法读取目标旧卡信息');

    const oldAvatar = snapshot.avatar;
    const notes = [];
    let backupAvatar = '';
    let backupWorldName = '';
    const wiMod = await import('/scripts/world-info.js').catch(() => null);

    // 2. 若开启备份，先在卡库无损备份旧卡与旧绑定世界书（命名「原名-时间戳备份」，追加受保护「备份」标签/分组）；备份失败立即中止，绝不碰原卡
    if (backupOld) {
        if (typeof wiMod?.flushWorldInfoSaves === 'function') {
            await wiMod.flushWorldInfoSaves('backup_character_lorebook');
        }
        const backup = await backupCharacterCard(snapshot.raw || targetChar, {
            oldPrimaryWorld: snapshot.oldPrimaryWorld,
            wiMod,
            reservedWorlds,
            updateWorldList: false,
        });
        backupAvatar = backup.backupAvatar;
        backupWorldName = backup.backupWorldName;
        notes.push(backupWorldName ? '旧卡与旧世界书已备份' : '旧卡已备份');
    }

    // 3. 若当前正在与目标卡聊天，先安全退回空闲态（刷新酒馆助手内存且保护未保存消息）
    const activeSession = skipActiveSessionManage
        ? { wasActive: false, avatar: '', chatFile: '', releaseGuard: null }
        : await prepareActiveCharForReplace([oldAvatar]);

    const effectiveOldChat = activeSession.chatFile || snapshot.oldChat;

    try {
        // 4. TT 下落盘未保存的世界书编辑，与 TT 原生 processDroppedFiles 一致
        if (typeof wiMod?.flushWorldInfoSaves === 'function') {
            await wiMod.flushWorldInfoSaves('import_character_lorebook');
        }

        // 5. 上传替换（复用 ST/TT 原生 POST /api/characters/import + preserved_name）
        const ext = String(fileExt || (file?.name?.match(/\.(\w+)$/)?.[1] ?? 'png')).toLowerCase();
        const formData = new FormData();
        if (stagedPath) {
            formData.append('staged_path', stagedPath);
        } else {
            formData.append('avatar', file);
        }
        formData.append('file_type', ext);
        formData.append('user_name', ctx.name1 ?? 'User');
        formData.append('preserved_name', oldAvatar);

        const res = await fetch('/api/characters/import', {
            method: 'POST',
            headers: buildMultipartHeaders(ctx),
            body: formData,
            cache: 'no-cache',
        });
        if (!res.ok) {
            throw new Error(await readHttpErrorMessage(res, '更新角色卡失败'));
        }

        const data = await res.json().catch(() => null);
        if (!data || data.error || !data.file_name) {
            throw new Error(String(data?.error || '更新角色卡失败，文件可能无效或已损坏'));
        }

        const finalAvatar = `${data.file_name}.png`;
        const isTT = isTauriTavern();

        // 6. 世界书安全处理：
        //    - 仅当旧世界书已完整备份为「原名-时间戳备份」且未被其他角色/当前聊天共用时，
        //      新版同名世界书可直接沿用原名（看起来就像旧书改名备份、新书顶上原名，无多余编号）；
        //    - 否则一律走零覆盖另存新名，绝不覆盖未备份或共享世界书。
        let finalWorldName = snapshot.oldPrimaryWorld;
        let worldAction = snapshot.oldPrimaryWorld ? 'kept' : 'none';
        let worldListTouched = Boolean(backupWorldName);
        const customDesiredWorld = String(desiredWorldName ?? '').trim();
        const sharedByOthers = snapshot.oldPrimaryWorld
            ? isWorldUsedByOtherCharsOrChat(snapshot.oldPrimaryWorld, [oldAvatar, backupAvatar], wiMod, ctx)
            : false;
        const wantsSameWorldName =
            Boolean(snapshot.oldPrimaryWorld) &&
            (!customDesiredWorld || customDesiredWorld.toLowerCase() === snapshot.oldPrimaryWorld.toLowerCase());
        const canReuseOriginalWorldName = Boolean(
            backupOld && backupWorldName && wantsSameWorldName && !sharedByOthers,
        );

        if (worldPolicy === 'bind-existing') {
            finalWorldName = customDesiredWorld;
            worldAction = customDesiredWorld ? 'bound' : 'none';
            if (customDesiredWorld) notes.push(`绑定「${customDesiredWorld}」`);
        } else if (worldPolicy === 'import-new') {
            let handledByTT = false;
            const ttAdoption = data.lorebook;

            // TauriTavern：消费后端返回的 lorebook 接管结果，绝不双轨重复写书
            if (isTT && ttAdoption && typeof ttAdoption === 'object') {
                if (ttAdoption.status === 'decision' && ttAdoption.token) {
                    const resolver = globalThis.__TAURITAVERN__?.api?.characterCards?.resolveLorebookAdoption;
                    if (typeof resolver === 'function') {
                        const ttChoice = canReuseOriginalWorldName && ttAdoption.can_update ? 'update' : 'adopt';
                        const resolved = await resolver(finalAvatar, ttChoice, ttAdoption.token);
                        if (typeof wiMod?.completeCharacterLorebookAdoption === 'function') {
                            await wiMod.completeCharacterLorebookAdoption(finalAvatar, resolved, {
                                skipPopup: true,
                                notify: false,
                            });
                        }
                        if (resolved?.world) {
                            finalWorldName = resolved.world;
                            worldAction = resolved.created || resolved.updated ? 'created' : 'bound';
                            worldListTouched = true;
                            notes.push(`世界书「${finalWorldName}」`);
                            handledByTT = true;
                        }
                    }
                } else if (ttAdoption.status === 'linked' && ttAdoption.world) {
                    if (typeof wiMod?.completeCharacterLorebookAdoption === 'function') {
                        await wiMod.completeCharacterLorebookAdoption(finalAvatar, ttAdoption, {
                            skipPopup: true,
                            notify: false,
                        });
                    }
                    finalWorldName = ttAdoption.world;
                    worldAction = ttAdoption.created ? 'created' : 'kept';
                    if (ttAdoption.created) worldListTouched = true;
                    if (ttAdoption.created || ttAdoption.world !== snapshot.oldPrimaryWorld) {
                        notes.push(`世界书「${finalWorldName}」`);
                    }
                    handledByTT = true;
                }
            }

            // SillyTavern 或 TT 未处理时：读取新卡内嵌世界书
            if (!handledByTT) {
                let book = embeddedBook;
                if (!book) {
                    try {
                        const fullRes = await fetch('/api/characters/get', {
                            method: 'POST',
                            headers: ctx.getRequestHeaders(),
                            body: JSON.stringify({ avatar_url: finalAvatar }),
                            cache: 'no-cache',
                        });
                        if (fullRes.ok) {
                            const fullJson = await fullRes.json();
                            book = fullJson?.data?.character_book ?? fullJson?.character_book ?? null;
                        }
                    } catch {
                        /* 忽略 */
                    }
                }
                if (getBookEntryCount(book) > 0 && wiMod) {
                    const converted =
                        typeof wiMod.convertCharacterBook === 'function'
                            ? wiMod.convertCharacterBook(book)
                            : { entries: {} };
                    if (canReuseOriginalWorldName) {
                        // 旧书已安全备份为「原名-时间戳备份」，新书直接沿用原名
                        await wiMod.saveWorldInfo(snapshot.oldPrimaryWorld, converted, true);
                        finalWorldName = snapshot.oldPrimaryWorld;
                    } else {
                        const fallbackBase =
                            customDesiredWorld ||
                            String(book.name ?? '').trim() ||
                            `${targetName || snapshot.name} 的世界书`;
                        finalWorldName = await saveNewWorldInfoSafely(fallbackBase, converted, {
                            wiMod,
                            reservedWorlds,
                            updateList: false,
                        });
                    }
                    worldAction = 'created';
                    worldListTouched = true;
                    notes.push(`世界书「${finalWorldName}」`);
                }
            }
        } else {
            // worldPolicy === 'keep'：强制保留旧卡原有的主世界书绑定
            finalWorldName = snapshot.oldPrimaryWorld;
            worldAction = snapshot.oldPrimaryWorld ? 'kept' : 'none';
            if (isTT && data.lorebook?.status === 'linked' && data.lorebook.created) {
                worldListTouched = true;
            }
        }

        // 7. 单次 merge-attributes 统一恢复 fav、默认聊天指针 chat、主世界书绑定与自定义显示名
        const mergePayload = {};
        const extPatch = {};

        if (snapshot.oldFav) {
            mergePayload.fav = true;
            extPatch.fav = true;
        }
        if (effectiveOldChat) {
            mergePayload.chat = effectiveOldChat;
        }
        if (worldAction === 'kept' || worldAction === 'created' || worldAction === 'bound') {
            extPatch.world = finalWorldName;
        } else if (worldPolicy === 'keep' && !snapshot.oldPrimaryWorld) {
            extPatch.world = '';
        }

        const cleanTargetName = String(targetName ?? '').trim();
        const cleanOrigName = String(originalName ?? '').trim();
        if (cleanTargetName && cleanOrigName && cleanTargetName !== cleanOrigName && ext !== 'json') {
            mergePayload.name = cleanTargetName;
            mergePayload.data = { ...(mergePayload.data || {}), name: cleanTargetName };
        }
        if (Object.keys(extPatch).length > 0) {
            mergePayload.data = {
                ...(mergePayload.data || {}),
                extensions: {
                    ...(mergePayload.data?.extensions || {}),
                    ...extPatch,
                },
            };
        }

        if (Object.keys(mergePayload).length > 0) {
            const mergeRes = await fetch('/api/characters/merge-attributes', {
                method: 'POST',
                headers: ctx.getRequestHeaders(),
                body: JSON.stringify({
                    avatar: finalAvatar,
                    ...mergePayload,
                }),
                cache: 'no-cache',
            });
            if (!mergeRes.ok) {
                console.warn('[BetterTavern UI] 更新后回写保留元数据失败:', mergeRes.status);
            }
        }

        // 标记已处理内嵌世界书提示，防止原生酒馆下次进卡弹窗误覆盖旧书
        try {
            const { accountStorage } = await import('/scripts/util/AccountStorage.js');
            accountStorage.setItem(`AlertWI_${finalAvatar}`, 'true');
        } catch {
            /* 忽略 */
        }

        // 8. 通知 TT Agent 内嵌配置/技能导入扫描
        await notifyTauriAgentPostImport(finalAvatar, data);

        // 9. 刷新头像缓存与角色/世界书列表
        await refreshReplacedAvatarCaches(finalAvatar);

        if (!skipCharListRefresh) {
            if (worldListTouched && wiMod) {
                await wiMod.updateWorldInfoList?.();
            }
            await ctx.getCharacters?.();
        }

        // 若单次操作更新了当前活跃卡，恢复并重载原聊天（同时安全刷新酒馆助手内存）
        if (activeSession.wasActive) {
            await restoreActiveCharAfterReplace(activeSession, { refreshCharacters: skipCharListRefresh });
        }

        return {
            avatar: finalAvatar,
            backupAvatar,
            backupWorldName,
            worldName: finalWorldName,
            worldAction,
            favRestored: snapshot.oldFav,
            chatRestored: Boolean(effectiveOldChat),
            worldListTouched,
            notes,
            data,
        };
    } catch (err) {
        // 即使更新失败，也要把先前临时关闭的活跃聊天安全复原，不让用户滞留欢迎页
        if (activeSession.wasActive) {
            await restoreActiveCharAfterReplace(activeSession, { refreshCharacters: true });
        }
        throw err;
    }
}

function isValidHttpUrl(str) {
    try {
        const u = new URL(str);
        return u.protocol === 'http:' || u.protocol === 'https:';
    } catch {
        return false;
    }
}

/**
 * 通过外部链接替换/更新已有角色卡（ST / TT 均严格校验失败并支持先备份旧版）
 */
export async function updateExistingCharacterFromUrl({
    targetChar,
    url,
    backupOld = true,
    worldPolicy = 'keep',
} = {}) {
    const ctx = getCtx();
    if (!ctx) throw new Error('酒馆尚未就绪，请刷新后重试');
    if (!targetChar?.avatar) throw new Error('未指定要更新的旧角色卡');
    const cleanUrl = String(url ?? '').trim();
    if (!cleanUrl) throw new Error('请输入有效的角色卡链接');

    const scriptMod = await import('/script.js');
    await assertNotGenerating(scriptMod);

    // TauriTavern 优先使用原生 stageFromUrl（会准确抛错，不静默吞异常）
    const ttCards = globalThis.__TAURITAVERN__?.api?.characterCards;
    if (isTauriTavern() && typeof ttCards?.stageFromUrl === 'function') {
        const staged = await ttCards.stageFromUrl(cleanUrl);
        if (!staged?.path) throw new Error('未能从该链接下载到角色卡文件');
        const ext = (String(staged.path).match(/\.(\w+)$/)?.[1] ?? 'png').toLowerCase();
        return await updateExistingCharacter({
            targetChar,
            stagedPath: staged.path,
            fileExt: ext,
            backupOld,
            worldPolicy,
        });
    }

    // SillyTavern：直调 /api/content/importURL 或 /api/content/importUUID 并严格校验返回状态与类型
    const endpoint = isValidHttpUrl(cleanUrl) ? '/api/content/importURL' : '/api/content/importUUID';
    const res = await fetch(endpoint, {
        method: 'POST',
        headers: ctx.getRequestHeaders(),
        body: JSON.stringify({ url: cleanUrl }),
        cache: 'no-cache',
    });
    if (!res.ok) {
        throw new Error(await readHttpErrorMessage(res, '从链接获取角色卡失败'));
    }

    const customType = res.headers.get('X-Custom-Content-Type');
    if (customType && customType !== 'character') {
        throw new Error('该链接返回的内容不是角色卡文件');
    }

    const blob = await res.blob();
    if (!blob || blob.size === 0) {
        throw new Error('链接返回的文件为空');
    }

    const cd = res.headers.get('Content-Disposition') || '';
    const match = cd.match(/filename="?([^";\r\n]+)"?/i);
    const fileName = match?.[1]?.trim() || 'character.png';
    const ext = (fileName.match(/\.(\w+)$/)?.[1] ?? 'png').toLowerCase();
    const file = new File([blob], fileName, { type: blob.type || 'application/octet-stream' });

    return await updateExistingCharacter({
        targetChar,
        file,
        fileExt: ext,
        backupOld,
        worldPolicy,
    });
}
