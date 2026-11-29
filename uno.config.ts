import presetWind4 from '@unocss/preset-wind4'
import { defineConfig, transformerDirectives, transformerVariantGroup } from 'unocss'

export default defineConfig({
  presets: [
    presetWind4({
      preflights: {
        reset: true,
      },
      // 暗黑模式：跟随 `@nuxtjs/color-mode` 加在 <html> 上的 `.dark` class
      dark: 'class',
    }),
  ],
  theme: {
    colors: {
      // 语义 token：值指向 CSS 变量（app/assets/main.css 里 :root / .dark 两套），
      // 一个 class 随主题自动切换，组件里不再写 dark:bg-xxx
      'page': 'var(--color-page)',
      'surface': 'var(--color-surface)',
      'subtle': 'var(--color-subtle)',
      'hover': 'var(--color-hover)',
      'line': 'var(--color-line)',
      'ink': 'var(--color-ink)',
      'ink-muted': 'var(--color-ink-muted)',
      'ink-faint': 'var(--color-ink-faint)',

      // 品牌色：语义层 + 50~900 全套色阶（由 --brand 动态派生，见 main.css）
      'primary': 'var(--color-primary)',
      'primary-hover': 'var(--color-primary-hover)',
      'primary-fade': 'var(--color-primary-fade)',
      'primary-50': 'var(--color-primary-50)',
      'primary-100': 'var(--color-primary-100)',
      'primary-200': 'var(--color-primary-200)',
      'primary-300': 'var(--color-primary-300)',
      'primary-400': 'var(--color-primary-400)',
      'primary-500': 'var(--color-primary-500)',
      'primary-600': 'var(--color-primary-600)',
      'primary-700': 'var(--color-primary-700)',
      'primary-800': 'var(--color-primary-800)',
      'primary-900': 'var(--color-primary-900)',
    },
  },
  shortcuts: {
    'flex-center': 'flex items-center justify-center',
    'absolute-center':
      'absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2',
    'absolute-x-center': 'absolute left-1/2 -translate-x-1/2',
    'absolute-y-center': 'absolute top-1/2 -translate-y-1/2',
  },
  transformers: [
    transformerVariantGroup(),
    transformerDirectives(),
  ],
})
