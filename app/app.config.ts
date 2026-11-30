/**
 * 站点级可配置项。
 *
 * 所有动态颜色共用一个 localStorage 键（storageKey），值为按颜色名索引的对象，
 * 例如 { primary: '#2563eb', success: '#16a34a' }。
 * 新增一种可切换颜色，只需在 colors 下加一项，
 * 水合前恢复、读取、设置、重置会自动覆盖到它，无需改动 theme.ts。
 *
 * 每项字段：
 * - cssVar       : 对应的 CSS 变量，改它即可驱动整套色阶重算
 * - defaultColor : 默认值，也是无存储值时的回退色
 *
 * 注意：color-mix 色阶派生与明暗语义 token 属于 CSS 层（见 app/assets/main.css），
 * 校验正则不可序列化（保留在 app/utils/theme.ts），均不放这里。
 */
export const themeConfig = {
  /** 所有动态颜色共用的 localStorage 键 */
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

export default defineAppConfig({
  theme: themeConfig,
})
