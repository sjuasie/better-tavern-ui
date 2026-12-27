/**
 * 内置皮肤 · 跟随主题（实时跟随酒馆当前主题与社区自定义样式）
 */

export default {
    id: 'theme',
    label: '跟随主题',
    icon: 'fa-solid fa-circle-half-stroke',
    category: 'native',
    description: '跟随酒馆当前主题与自定义样式',
    preview: {
        bg: '#232630',
        card: '#f4f6fa',
        accent: '#4e94ff',
        style: 'split',
    },
    capabilities: {
        shell: false,
        reader: false,
    },
};
