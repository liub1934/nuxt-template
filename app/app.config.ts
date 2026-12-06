/**
 * 主题配置：所有动态颜色的唯一真相源。
 *
 * 有 Nuxt 上下文处用 useAppConfig().theme；theme.ts 的纯工具函数
 *（无 Nuxt 上下文）直接 import。
 * cssVar 为基色变量名，defaultColor 为默认值与回退色。
 * 色阶派生、静态兜底、校验逻辑分别在 color.ts / main.css / theme.ts，不放这里。
 */
export const themeConfig = {
  storageKey: 'app-theme-color',
  colors: {
    primary: {
      cssVar: '--primary',
      defaultColor: '#2563eb',
    },
    success: {
      cssVar: '--success',
      defaultColor: '#16a34a',
    },
    error: {
      cssVar: '--error',
      defaultColor: '#dc2626',
    },
    warning: {
      cssVar: '--warning',
      defaultColor: '#f59e0b',
    },
  },
} as const

export type ThemeColorName = keyof typeof themeConfig.colors

export default defineAppConfig({
  theme: themeConfig,
})
