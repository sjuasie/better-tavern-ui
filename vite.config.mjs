import fs from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const manifest = JSON.parse(fs.readFileSync(resolve(__dirname, 'manifest.json'), 'utf8'));
const version = String(manifest.version || '0.0.0');

/**
 * 删除仅用于收集 CSS 入口而产生的空 JS 占位文件，保持 dist/ 干净。
 */
function stripCssEntryStubs() {
    return {
        name: 'btu-strip-css-entry-stubs',
        generateBundle(_options, bundle) {
            for (const [fileName, chunk] of Object.entries(bundle)) {
                if (chunk.type === 'chunk' && chunk.facadeModuleId?.endsWith('.css')) {
                    delete bundle[fileName];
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
        plugins: [stripCssEntryStubs()],
        build: {
            outDir: 'dist',
            emptyOutDir: true,
            cssCodeSplit: true,
            sourcemap: isDev ? 'inline' : false,
            minify: !isDev,
            cssMinify: !isDev,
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
