import presetWind4 from '@unocss/preset-wind4'
import { defineConfig, transformerDirectives, transformerVariantGroup } from 'unocss'

/** 由基色名生成语义层 + 50~900 全套色阶映射（值指向 CSS 变量） */
function colorScales(name: string) {
  const result: Record<string, string> = {
    [name]: `var(--color-${name})`,
    [`${name}-hover`]: `var(--color-${name}-hover)`,
    [`${name}-fade`]: `var(--color-${name}-fade)`,
  }
  const steps = [
    50,
    100,
    200,
    300,
    400,
    500,
    600,
    700,
    800,
    900,
  ]
  for (const step of steps)
    result[`${name}-${step}`] = `var(--color-${name}-${step})`
  return result
}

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

      // 动态色阶：primary/success/error/warning，语义层 + 50~900 全套
      // 由对应基色经 color-mix 派生（见 main.css）
      ...colorScales('primary'),
      ...colorScales('success'),
      ...colorScales('error'),
      ...colorScales('warning'),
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
