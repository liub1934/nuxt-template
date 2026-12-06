import { defineConfig, presetWind3, transformerDirectives, transformerVariantGroup } from 'unocss'

/** 动态色通道映射：rgb(var(--x) / <alpha-value>) 支持 /透明度修饰符 */
function channelColor(name: string): string {
  return `rgb(var(--color-${name}) / <alpha-value>)`
}

/** 由基色名生成语义层 + 50~900 全套色阶映射（值指向 CSS 通道变量） */
function colorScales(name: string): Record<string, string> {
  const result: Record<string, string> = {
    [name]: channelColor(name),
    [`${name}-hover`]: channelColor(`${name}-hover`),
    // fade 固定 12% alpha，值本身指向语义层通道
    [`${name}-fade`]: `rgb(var(--color-${name}-fade) / 0.12)`,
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
    result[`${name}-${step}`] = channelColor(`${name}-${step}`)
  return result
}

export default defineConfig({
  presets: [
    presetWind3({
      // 暗黑模式：跟随 `@nuxtjs/color-mode` 加在 <html> 上的 `.dark` class
      dark: 'class',
    }),
  ],
  theme: {
    colors: {
      // 静态语义 token：明暗两套，见 main.css。
      // page 存通道值以支持 bg-page/90 透明度修饰（毛玻璃 header）；
      // 其余为完整 rgb() 值，var() 直连。一个 class 随主题自动切换，
      // 组件里不再写 dark:bg-xxx
      'page': 'rgb(var(--color-page) / <alpha-value>)',
      'surface': 'var(--color-surface)',
      'subtle': 'var(--color-subtle)',
      'hover': 'var(--color-hover)',
      'line': 'var(--color-line)',
      'ink': 'var(--color-ink)',
      'ink-muted': 'var(--color-ink-muted)',
      'ink-faint': 'var(--color-ink-faint)',

      // 前景色：实色背景上的文字色，明暗随对比度自动翻转（见 main.css / color.ts）
      'on-primary': 'var(--color-on-primary)',
      'on-success': 'var(--color-on-success)',
      'on-error': 'var(--color-on-error)',
      'on-warning': 'var(--color-on-warning)',

      // 动态色阶：primary/success/error/warning，语义层 + 50~900 全套
      // 由对应基色经 oklab 派生（见 utils/color.ts）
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
