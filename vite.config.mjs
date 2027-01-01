import fs from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(fs.readFileSync(resolve(__dirname, 'manifest.json'), 'utf8'));
const version = String(manifest.version || '0.0.0');

/**
 * 无损 CSS 压缩：仅移除注释、合并空白并收紧 { } ; , 周边空格，
 * 绝不做 LightningCSS 的破坏性属性改写（如将 transform:none + translate:none 合并为 transform:translate(0,0)，
 * 或在存在 -webkit-backdrop-filter 时静默删除标准 backdrop-filter）。
 */
function minifyCssLossless(css) {
    let out = '';
    const len = css.length;
    let i = 0;
    let pendingSpace = false;

    while (i < len) {
        const ch = css[i];

        // 1. 保留双引号 / 单引号字符串原样
        if (ch === '"' || ch === "'") {
            if (pendingSpace && out.length > 0 && !'{};,'.includes(out[out.length - 1])) {
                out += ' ';
            }
            pendingSpace = false;
            const quote = ch;
            out += ch;
            i += 1;
            while (i < len) {
                const c = css[i];
                out += c;
                i += 1;
                if (c === '\\' && i < len) {
                    out += css[i];
                    i += 1;
                } else if (c === quote) {
                    break;
                }
            }
            continue;
        }

        // 2. 跳过 /* ... */ 注释
        if (ch === '/' && css[i + 1] === '*') {
            i += 2;
            while (i < len && !(css[i] === '*' && css[i + 1] === '/')) {
                i += 1;
            }
            if (i < len) i += 2;
            pendingSpace = true;
            continue;
        }

        // 3. 保留未加引号的 url(...) 原样（避免破坏 data: URI）
        if (
            (ch === 'u' || ch === 'U') &&
            css.slice(i, i + 4).toLowerCase() === 'url('
        ) {
            if (pendingSpace && out.length > 0 && !'{};,'.includes(out[out.length - 1])) {
                out += ' ';
            }
            pendingSpace = false;
            out += css.slice(i, i + 4);
            i += 4;
            while (i < len && (css[i] === ' ' || css[i] === '\t' || css[i] === '\n' || css[i] === '\r')) {
                i += 1;
            }
            if (i < len && (css[i] === '"' || css[i] === "'")) {
                continue;
            }
            while (i < len) {
                const c = css[i];
                out += c;
                i += 1;
                if (c === '\\' && i < len) {
                    out += css[i];
                    i += 1;
                } else if (c === ')') {
                    break;
                }
            }
            continue;
        }

        // 4. 合并空白
        if (ch === ' ' || ch === '\t' || ch === '\n' || ch === '\r' || ch === '\f') {
            pendingSpace = true;
            i += 1;
            continue;
        }

        // 5. 收紧 { } ; , 周边空格，并省略块尾分号
        if (ch === '{' || ch === '}' || ch === ';' || ch === ',') {
            pendingSpace = false;
            if (ch === '}' && out.endsWith(';')) {
                out = out.slice(0, -1);
            }
            out += ch;
            i += 1;
            continue;
        }

        if (pendingSpace && out.length > 0 && !'{};,'.includes(out[out.length - 1])) {
            out += ' ';
        }
        pendingSpace = false;
        out += ch;
        i += 1;
    }

    return out.trim();
}

/**
 * 删除仅用于收集 CSS 入口而产生的空 JS 占位文件，并在生产态执行无损 CSS 压缩。
 */
function stripCssEntryStubs(isDev) {
    return {
        name: 'btu-strip-css-entry-stubs',
        generateBundle(_options, bundle) {
            for (const [fileName, chunk] of Object.entries(bundle)) {
                if (chunk.type === 'chunk' && chunk.facadeModuleId?.endsWith('.css')) {
                    delete bundle[fileName];
                } else if (!isDev && chunk.type === 'asset' && fileName.endsWith('.css') && typeof chunk.source === 'string') {
                    chunk.source = minifyCssLossless(chunk.source);
                }
            }
        },
    };
}

export default defineConfig(({ mode }) => {
    const isDev = mode === 'development';
    const buildTag = `${version}+${isDev ? 'dev.' : ''}${Date.now().toString(36)}`;

    return {
        base: './',
        define: {
            __BTU_BUILD_TAG__: JSON.stringify(buildTag),
            __BTU_DEV__: JSON.stringify(isDev),
        },
        plugins: [stripCssEntryStubs(isDev)],
        build: {
            outDir: 'dist',
            emptyOutDir: true,
            cssCodeSplit: true,
            sourcemap: isDev ? 'inline' : false,
            minify: !isDev,
            // 关闭 Vite 8 默认 LightningCSS 压缩，改由上方无损压缩器处理，避免破坏 translate / transform / backdrop-filter
            cssMinify: false,
            target: 'es2020',
            chunkSizeWarningLimit: 1200,
            reportCompressedSize: true,
            rollupOptions: {
                input: {
                    index: resolve(__dirname, 'src/index.js'),
                    'style/core': resolve(__dirname, 'src/style/core.css'),
                    'style/detail': resolve(__dirname, 'src/style/detail.css'),
                    'style/timeline': resolve(__dirname, 'src/style/timeline.css'),
                    'style/workspace': resolve(__dirname, 'src/style/workspace.css'),
                    'style/worldinfo': resolve(__dirname, 'src/style/worldinfo.css'),
                    'style/importer': resolve(__dirname, 'src/style/importer.css'),
                    'style/extensions-manager': resolve(__dirname, 'src/style/extensions-manager.css'),
                    'style/reader-tools': resolve(__dirname, 'src/style/reader-tools.css'),
                    'themes/skins/paper/shell': resolve(__dirname, 'src/themes/skins/paper/shell.css'),
                    'themes/skins/glass/shell': resolve(__dirname, 'src/themes/skins/glass/shell.css'),
                    'themes/skins/cat/shell': resolve(__dirname, 'src/themes/skins/cat/shell.css'),
                    'themes/skins/anime/shell': resolve(__dirname, 'src/themes/skins/anime/shell.css'),
                },
                external: id => /^\/script(\.js|s\/)/.test(id),
                preserveEntrySignatures: 'allow-extension',
                output: {
                    format: 'es',
                    entryFileNames: '[name].js',
                    chunkFileNames: 'chunks/[name].[hash].js',
                    assetFileNames: '[name][extname]',
                },
            },
        },
    };
});
