/** 主题配置 */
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
