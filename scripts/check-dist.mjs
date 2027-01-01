import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import zlib from 'node:zlib';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const syntaxOnly = process.argv.includes('--syntax-only');

const REQUIRED_DIST_FILES = [
    'dist/index.js',
    'dist/style/core.css',
    'dist/style/detail.css',
    'dist/style/timeline.css',
    'dist/style/workspace.css',
    'dist/style/worldinfo.css',
    'dist/style/importer.css',
    'dist/style/extensions-manager.css',
    'dist/style/reader-tools.css',
    'dist/themes/skins/paper/shell.css',
    'dist/themes/skins/glass/shell.css',
    'dist/themes/skins/cat/shell.css',
    'dist/themes/skins/anime/shell.css',
];

const REQUIRED_EXPORTS = ['activate', 'onEnable', 'onDisable', 'onClean'];

const errors = [];
function fail(msg) {
    errors.push(msg);
    console.error(`  [FAIL] ${msg}`);
}
function ok(msg) {
    console.log(`  [OK]   ${msg}`);
}

function collectJsFiles(dir, out = []) {
    if (!fs.existsSync(dir)) return out;
    for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
        if (ent.name === 'node_modules' || ent.name === '.git') continue;
        const full = path.join(dir, ent.name);
        if (ent.isDirectory()) collectJsFiles(full, out);
        else if (/\.(?:m?js)$/.test(ent.name)) out.push(full);
    }
    return out;
}

function checkJsSyntax(files) {
    let bad = 0;
    for (const file of files) {
        try {
            execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
        } catch (err) {
            bad++;
            fail(`JS 语法错误: ${path.relative(ROOT, file)} -> ${err.stderr?.toString() || err.message}`);
        }
    }
    if (bad === 0) ok(`JS 语法检查通过（共 ${files.length} 个文件）`);
}

function stripJsCommentsPreserveLines(src) {
    let out = '';
    let i = 0;
    const n = src.length;
    let state = 'code';
    while (i < n) {
        const c = src[i];
        const c2 = src[i + 1];
        if (state === 'code') {
            if (c === '/' && c2 === '/') {
                state = 'linec';
                i += 2;
                continue;
            }
            if (c === '/' && c2 === '*') {
                state = 'blockc';
                i += 2;
                continue;
            }
            if (c === "'") {
                state = 'sq';
                out += c;
                i++;
                continue;
            }
            if (c === '"') {
                state = 'dq';
                out += c;
                i++;
                continue;
            }
            if (c === '`') {
                state = 'tpl';
                out += c;
                i++;
                continue;
            }
            out += c;
            i++;
        } else if (state === 'linec') {
            if (c === '\n') {
                state = 'code';
                out += '\n';
            }
            i++;
        } else if (state === 'blockc') {
            if (c === '*' && c2 === '/') {
                state = 'code';
                i += 2;
                continue;
            }
            if (c === '\n') out += '\n';
            i++;
        } else if (state === 'sq') {
            if (c === '\\') {
                out += c + (c2 || '');
                i += 2;
                continue;
            }
            if (c === "'") state = 'code';
            out += c;
            i++;
        } else if (state === 'dq') {
            if (c === '\\') {
                out += c + (c2 || '');
                i += 2;
                continue;
            }
            if (c === '"') state = 'code';
            out += c;
            i++;
        } else if (state === 'tpl') {
            if (c === '\\') {
                out += c + (c2 || '');
                i += 2;
                continue;
            }
            if (c === '`') state = 'code';
            out += c;
            i++;
        }
    }
    return out;
}

const UI_COPY_SKIP_FILES = new Set([
    'src/shelf/bench-diversify.js',
    'src/themes/bunko-reader.js',
    'src/themes/skins/glass/gl-stage.js',
    'src/themes/skins/glass/reader.js',
    'src/themes/skins/paper/reader.js',
    'src/themes/skins/anime/index.js',
    'src/themes/skins/cat/index.js',
]);

// 严禁出现在用户可见文案中的开发术语、实现细节词、需求复述或生硬缩写
const UI_COPY_FORBIDDEN_TERMS = [
    '托管槽位',
    '虚拟滚动',
    '原位更新',
    '统一主题架构',
    '主题家族',
    '弹层',
    '已沉底折叠',
    '源消息快照',
    '避重另存',
    '含千楼历史',
    '轻量预模糊',
    '原生实时模糊',
    '自动休眠节能',
    '经典磁吸',
    '加速缓存',
    '二级子项',
    '设置卡片',
    '全站联动',
    '万卡不卡',
    '不堆积重复',
    '不再在酒馆主题列表',
    '共用同一套',
    '写入你的标签库',
    '下次导入不再重复检测',
    '兜底',
    '包含块',
    '硬隔离',
    '防越界',
    '接口',
];

const UI_COPY_FORBIDDEN_EXACT_TOKENS = ['书开', '书关', '标全', '标已有', '标关'];

function checkUiCopyRedlines(jsFiles) {
    let violations = 0;

    for (const file of jsFiles) {
        const rel = path.relative(ROOT, file).replace(/\\/g, '/');
        if (UI_COPY_SKIP_FILES.has(rel)) continue;

        const raw = fs.readFileSync(file, 'utf8');
        const clean = stripJsCommentsPreserveLines(raw);
        const lines = clean.split(/\r?\n/);

        for (let idx = 0; idx < lines.length; idx++) {
            const line = lines[idx];
            if (!/[\u4e00-\u9fff]/.test(line)) continue;
            const trimmed = line.trim();
            // 跳过控制台调试日志、搜索关键词表与纯样式/注释模板行
            if (/^(?:console\.\w+|log)\s*\(/.test(trimmed)) continue;
            if (/^\/\*|^\*|^\/\//.test(trimmed)) continue;

            for (const term of UI_COPY_FORBIDDEN_TERMS) {
                if (line.includes(term)) {
                    violations++;
                    fail(`UI 文案红线 (${rel}:${idx + 1}): 禁止在面向用户文案中使用开发/实现向表述「${term}」`);
                }
            }

            for (const tok of UI_COPY_FORBIDDEN_EXACT_TOKENS) {
                if (new RegExp(`['"\`]${tok}['"\`]`).test(line)) {
                    violations++;
                    fail(`UI 文案红线 (${rel}:${idx + 1}): 禁止在面向用户文案中使用生硬缩写「${tok}」`);
                }
            }

            // 检查设置页/引导页副标题长度，防止再次出现冗长需求复述或控件列举
            const descMatch = line.match(
                /class="[^"]*\b(?:st-set-row-s|st-set-card-desc|st-ob-lead)\b[^"]*">([^<]+)</,
            );
            if (descMatch) {
                const plain = descMatch[1].replace(/\$\{[^}]*\}/g, '').trim();
                if (plain.length > 42) {
                    violations++;
                    fail(
                        `UI 文案过长 (${rel}:${idx + 1}): 副标题超过 42 字（当前 ${plain.length} 字），请精简为一句话直白说明 -> 「${plain.slice(0, 28)}…」`,
                    );
                }
            }
        }
    }

    // 同步检查样式表中的可见 content 文本
    const cssDir = path.join(ROOT, 'src/style');
    if (fs.existsSync(cssDir)) {
        for (const ent of fs.readdirSync(cssDir, { withFileTypes: true })) {
            if (!ent.isFile() || !ent.name.endsWith('.css')) continue;
            const full = path.join(cssDir, ent.name);
            const rel = path.relative(ROOT, full).replace(/\\/g, '/');
            const lines = stripCssComments(fs.readFileSync(full, 'utf8')).split(/\r?\n/);
            for (let idx = 0; idx < lines.length; idx++) {
                const line = lines[idx];
                if (!/content\s*:/.test(line) || !/[\u4e00-\u9fff]/.test(line)) continue;
                for (const term of UI_COPY_FORBIDDEN_TERMS) {
                    if (line.includes(term)) {
                        violations++;
                        fail(`UI 文案红线 (${rel}:${idx + 1}): CSS content 禁止使用开发向表述「${term}」`);
                    }
                }
            }
        }
    }

    if (violations === 0) {
        ok(`UI 文案面向用户自检通过（已扫描 ${jsFiles.length} 个源码文件与样式表）`);
    }
}

function stripCssComments(css) {
    return css.replace(/\/\*[\s\S]*?\*\//g, '');
}

function checkCssBracesAndScope(relPath) {
    const full = path.join(ROOT, relPath);
    if (!fs.existsSync(full)) return;
    const raw = fs.readFileSync(full, 'utf8');
    const clean = stripCssComments(raw);

    let depth = 0;
    let inString = '';
    for (let i = 0; i < clean.length; i++) {
        const ch = clean[i];
        const prev = i > 0 ? clean[i - 1] : '';
        if (inString) {
            if (ch === inString && prev !== '\\') inString = '';
            continue;
        }
        if (ch === '"' || ch === "'") {
            inString = ch;
            continue;
        }
        if (ch === '{') depth++;
        else if (ch === '}') {
            depth--;
            if (depth < 0) {
                fail(`${relPath}: CSS 花括号不匹配（多余的 }）`);
                return;
            }
        }
    }
    if (depth !== 0) {
        fail(`${relPath}: CSS 花括号未闭合（剩余深度 ${depth}）`);
        return;
    }

    // 检查顶层规则作用域（忽略 @charset / @layer / @keyframes / @media / @supports / @font-face 等 at-rule 外壳）
    // 提取非 at-rule 的顶层选择器片段（简单状态机扫描 depth === 0 的 selector）
    const leakedSelectors = [];
    depth = 0;
    inString = '';
    let buf = '';
    const splitTopLevelSelectors = selText => {
        const parts = [];
        let cur = '';
        let pDepth = 0;
        let bDepth = 0;
        let q = '';
        for (let i = 0; i < selText.length; i++) {
            const c = selText[i];
            const prev = i > 0 ? selText[i - 1] : '';
            if (q) {
                cur += c;
                if (c === q && prev !== '\\') q = '';
                continue;
            }
            if (c === '"' || c === "'") {
                q = c;
                cur += c;
                continue;
            }
            if (c === '(') pDepth++;
            else if (c === ')' && pDepth > 0) pDepth--;
            else if (c === '[') bDepth++;
            else if (c === ']' && bDepth > 0) bDepth--;
            else if (c === ',' && pDepth === 0 && bDepth === 0) {
                parts.push(cur);
                cur = '';
                continue;
            }
            cur += c;
        }
        if (cur) parts.push(cur);
        return parts;
    };

    const checkSelectorGroup = selText => {
        const trimmed = selText.trim();
        if (!trimmed || trimmed.startsWith('@')) return;
        for (const part of splitTopLevelSelectors(trimmed)) {
            const s = part.trim();
            if (!s) continue;
            if (!s.includes('body.st-modern') && !s.includes('html.st-modern-root')) {
                leakedSelectors.push(s.slice(0, 80));
            }
        }
    };

    for (let i = 0; i < clean.length; i++) {
        const ch = clean[i];
        const prev = i > 0 ? clean[i - 1] : '';
        if (inString) {
            if (depth === 0) buf += ch;
            if (ch === inString && prev !== '\\') inString = '';
            continue;
        }
        if (ch === '"' || ch === "'") {
            inString = ch;
            if (depth === 0) buf += ch;
            continue;
        }
        if (ch === '{') {
            if (depth === 0) {
                checkSelectorGroup(buf);
                buf = '';
            }
            depth++;
        } else if (ch === '}') {
            depth--;
            if (depth === 0) buf = '';
        } else if (ch === ';' && depth === 0) {
            buf = '';
        } else if (depth === 0) {
            buf += ch;
        }
    }

    if (leakedSelectors.length > 0) {
        fail(`${relPath}: 发现未限定在 body.st-modern 作用域内的顶层选择器: ${leakedSelectors.slice(0, 3).join(' | ')}`);
    } else {
        ok(`${relPath}: 花括号平衡且严格限定于 body.st-modern 作用域`);
    }
}

console.log('\n[BetterTavern UI] 构建与兼容自检\n');

const srcJsFiles = collectJsFiles(path.join(ROOT, 'src'));
checkJsSyntax(srcJsFiles);
checkUiCopyRedlines(srcJsFiles);

if (!syntaxOnly) {
    // 1. 版本号一致性检查
    const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'manifest.json'), 'utf8'));
    const pkg = JSON.parse(fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8'));
    const ver = String(manifest.version || '').trim();
    if (!ver) fail('manifest.json 缺少 version');
    if (pkg.version !== ver) fail(`package.json version (${pkg.version}) 与 manifest.json (${ver}) 不一致`);

    const indexSrc = fs.readFileSync(path.join(ROOT, 'src/index.js'), 'utf8');
    const idxMatch = indexSrc.match(/const VERSION\s*=\s*['"]([^'"]+)['"]/);
    if (!idxMatch || idxMatch[1] !== ver) fail(`src/index.js VERSION 与 manifest.json (${ver}) 不一致`);

    const updaterSrc = fs.readFileSync(path.join(ROOT, 'src/ui/updater.js'), 'utf8');
    const updMatch = updaterSrc.match(/const FALLBACK_VERSION\s*=\s*['"]([^'"]+)['"]/);
    if (!updMatch || updMatch[1] !== ver) fail(`src/ui/updater.js FALLBACK_VERSION 与 manifest.json (${ver}) 不一致`);

    if (errors.length === 0) ok(`版本号四方一致 (${ver})`);

    // 2. dist 产物完整性与体积统计
    let totalRaw = 0;
    let totalGzip = 0;
    for (const rel of REQUIRED_DIST_FILES) {
        const full = path.join(ROOT, rel);
        if (!fs.existsSync(full)) {
            fail(`缺少构建产物: ${rel}（请先运行 pnpm build）`);
            continue;
        }
        const buf = fs.readFileSync(full);
        const gz = zlib.gzipSync(buf).length;
        totalRaw += buf.length;
        totalGzip += gz;
        console.log(`  [DIST] ${rel.padEnd(36)} ${(buf.length / 1024).toFixed(1).padStart(7)} KB  (gzip ${(gz / 1024).toFixed(1).padStart(5)} KB)`);
    }
    if (totalRaw > 0) {
        ok(`dist 总计 ${(totalRaw / 1024).toFixed(1)} KB (gzip ${(totalGzip / 1024).toFixed(1)} KB)`);
    }

    // 3. 校验 dist/index.js 语法与必需导出钩子
    const distEntryPath = path.join(ROOT, 'dist/index.js');
    if (fs.existsSync(distEntryPath)) {
        try {
            execFileSync(process.execPath, ['--input-type=module', '-e', `import { readFileSync } from 'node:fs';`], { stdio: 'pipe' });
            // ESM 文件在临时复制为 .mjs 或直接 node --check 检查
            const tmpMjs = path.join(ROOT, 'dist/.check-entry.tmp.mjs');
            fs.copyFileSync(distEntryPath, tmpMjs);
            try {
                execFileSync(process.execPath, ['--check', tmpMjs], { stdio: 'pipe' });
            } finally {
                fs.rmSync(tmpMjs, { force: true });
            }
        } catch (err) {
            fail(`dist/index.js 语法校验失败: ${err.message}`);
        }

        const distCode = fs.readFileSync(distEntryPath, 'utf8');
        if (fs.existsSync(path.join(ROOT, 'dist/index2.js'))) {
            fail('检测到异常分包产物 dist/index2.js（请检查 import.meta.url 资源匹配是否冲突）');
        }
        if (/['"]\.\/(?:shelf|ui|themes)\//.test(distCode)) {
            fail('dist/index.js 仍包含未打包的源码相对路径（./shelf/ 或 ./ui/ 或 ./themes/）');
        }
        if (/(?:^|[;}\n])\s*import(?!\s*\()[^;\n]*['"]\.\/chunks\//.test(distCode)) {
            fail('dist/index.js 禁止静态导入 ./chunks/（会导致跨版本更新时因缓存入口加载已删除的 hash 分包而报错）');
        }
        const missingExports = REQUIRED_EXPORTS.filter(name => !new RegExp(`\\b${name}\\b`).test(distCode));
        if (missingExports.length > 0) {
            fail(`dist/index.js 缺少必需生命周期导出: ${missingExports.join(', ')}`);
        } else {
            ok(`dist/index.js 保留全部生命周期钩子 (${REQUIRED_EXPORTS.join(', ')}) 且无静态 ./chunks/ 依赖`);
        }
    }

    // 3.5 校验根目录兼容入口 index.js（兼容旧版缓存 manifest.json）
    const rootEntryPath = path.join(ROOT, 'index.js');
    if (!fs.existsSync(rootEntryPath)) {
        fail('缺少根目录兼容入口 index.js');
    } else {
        try {
            const tmpRootMjs = path.join(ROOT, 'dist/.check-root-entry.tmp.mjs');
            fs.copyFileSync(rootEntryPath, tmpRootMjs);
            try {
                execFileSync(process.execPath, ['--check', tmpRootMjs], { stdio: 'pipe' });
            } finally {
                fs.rmSync(tmpRootMjs, { force: true });
            }
        } catch (err) {
            fail(`根目录 index.js 语法校验失败: ${err.message}`);
        }
        const rootCode = fs.readFileSync(rootEntryPath, 'utf8');
        if (!/['"]\.\/dist\/index\.js['"]/.test(rootCode)) {
            fail('根目录 index.js 未指向 ./dist/index.js');
        }
        const missingRootExports = REQUIRED_EXPORTS.filter(name => !new RegExp(`\\b${name}\\b`).test(rootCode));
        if (missingRootExports.length > 0) {
            fail(`根目录 index.js 缺少必需生命周期再导出: ${missingRootExports.join(', ')}`);
        } else {
            ok(`根目录兼容入口 index.js 校验通过 (${REQUIRED_EXPORTS.join(', ')})`);
        }
    }

    // 3.5 检查按需分包产物 dist/chunks/*.js
    const chunksDir = path.join(ROOT, 'dist/chunks');
    const chunkFiles = collectJsFiles(chunksDir);
    if (chunkFiles.length === 0) {
        fail('未生成任何按需懒加载分包（dist/chunks/*.js 为空）');
    } else {
        for (const chunkFile of chunkFiles) {
            const relChunk = path.relative(ROOT, chunkFile).replace(/\\/g, '/');
            const buf = fs.readFileSync(chunkFile);
            const gz = zlib.gzipSync(buf).length;
            console.log(`  [CHUNK] ${relChunk.padEnd(35)} ${(buf.length / 1024).toFixed(1).padStart(7)} KB  (gzip ${(gz / 1024).toFixed(1).padStart(5)} KB)`);
            const tmpMjs = path.join(chunksDir, `.check-${path.basename(chunkFile)}.tmp.mjs`);
            fs.copyFileSync(chunkFile, tmpMjs);
            try {
                execFileSync(process.execPath, ['--check', tmpMjs], { stdio: 'pipe' });
            } catch (err) {
                fail(`${relChunk} 语法校验失败: ${err.message}`);
            } finally {
                fs.rmSync(tmpMjs, { force: true });
            }
        }
        ok(`按需分包检查通过（共 ${chunkFiles.length} 个 chunk）`);
    }

    // 4. CSS 作用域与括号平衡校验
    checkCssBracesAndScope('dist/style/core.css');
    checkCssBracesAndScope('dist/style/detail.css');
    checkCssBracesAndScope('dist/style/timeline.css');
    checkCssBracesAndScope('dist/style/workspace.css');
    checkCssBracesAndScope('dist/style/worldinfo.css');
    checkCssBracesAndScope('dist/style/importer.css');
    checkCssBracesAndScope('dist/style/extensions-manager.css');
    checkCssBracesAndScope('dist/style/reader-tools.css');
    checkCssBracesAndScope('dist/themes/skins/paper/shell.css');
    checkCssBracesAndScope('dist/themes/skins/glass/shell.css');
    checkCssBracesAndScope('dist/themes/skins/cat/shell.css');
    checkCssBracesAndScope('dist/themes/skins/anime/shell.css');

    // 5. 防止 CSS 构建压缩把 translate: none 覆写为 transform: translate(0, 0) 或删掉标准 backdrop-filter
    const coreCssPath = path.join(ROOT, 'dist/style/core.css');
    if (fs.existsSync(coreCssPath)) {
        const coreCss = fs.readFileSync(coreCssPath, 'utf8');
        if (/#top-settings-holder[^{]*\{[^}]*transform:\s*translate\(0,\s*0\)/.test(coreCss)) {
            fail('dist/style/core.css 中 #top-settings-holder 存在降级后的 transform:translate(0,0)（会破坏 translate 隔离并制造非法 fixed 包含块）');
        } else if (!/translate:\s*none\s*!important/.test(coreCss) || !/scale:\s*none\s*!important/.test(coreCss)) {
            fail('dist/style/core.css 缺少 translate/scale 隔离声明');
        } else if (!/(?:^|[;{]\s*)backdrop-filter:/.test(coreCss)) {
            fail('dist/style/core.css 缺少标准 backdrop-filter 属性');
        } else {
            ok('dist/style/core.css 完整保留 translate/scale/transform/backdrop-filter 隔离声明');
        }
    }
}

if (errors.length > 0) {
    console.error(`\n检查未通过，共 ${errors.length} 项错误。\n`);
    process.exit(1);
}
console.log('\n全部检查通过。\n');
