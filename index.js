/**
 * 兼容性入口桥接：
 * 部分旧版缓存的 manifest.json 仍可能指向根目录 index.js。
 * 本文件仅负责转发至真实打包入口 ./dist/index.js，避免更新后出现 404 加载失败。
 */
export { activate, onEnable, onDisable, onClean } from './dist/index.js';
