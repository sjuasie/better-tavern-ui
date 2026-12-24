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
    const buildTag = isDev ? `${version}+dev.${Date.now().toString(36)}` : version;

    return {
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
            target: 'es2022',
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
                },
                external: id => /^\/script(\.js|s\/)/.test(id),
                preserveEntrySignatures: 'strict',
                output: {
                    format: 'es',
                    entryFileNames: '[name].js',
                    chunkFileNames: 'chunks/[name].[hash].js',
                    assetFileNames: '[name][extname]',
                    manualChunks(id) {
                        const norm = id.replace(/\\/g, '/');
                        if (/\.(?:css|scss|less)(?:\?|$)/.test(norm)) return;
                        if (
                            norm.includes('/src/shelf/util.js') ||
                            norm.includes('/src/shelf/prefs.js') ||
                            norm.includes('/src/shelf/sync-store.js') ||
                            norm.includes('/src/shelf/stats.js') ||
                            norm.includes('/src/themes/palette.js') ||
                            norm.includes('/src/themes/engine.js') ||
                            norm.includes('/src/themes/native-bridge.js') ||
                            norm.includes('/src/themes/bunko-reader.js') ||
                            norm.includes('/src/themes/registry.js') ||
                            norm.includes('/src/themes/color-utils.js') ||
                            norm.includes('/src/themes/skins/') ||
                            norm.includes('/src/ui/updater.js') ||
                            norm.includes('/src/ui/swipe-drawer.js') ||
                            norm.includes('/src/ui/workspace-outline.js') ||
                            norm.includes('/src/ui/lazy-loader.js') ||
                            norm.includes('/src/ui/reader-marks.js')
                        ) {
                            return 'shared-core';
                        }
                    },
                },
            },
        },
    };
});
