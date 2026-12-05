/**
 * 主题配置：项目内所有动态颜色的唯一真相源。
 *
 * 两类消费者：
 * - 有 Nuxt 上下文处（app.vue / 组件），用 useAppConfig().theme 获取；
 * - app/utils/theme.ts 的纯工具函数（在事件回调中执行，无 Nuxt 上下文），
 *   直接 import 本文件的 themeConfig。
 *
 * 恢复脚本在 app.vue 中用 useHead 于 SSR 阶段注入，构建期的 nuxt.config.ts
 * 不再需要读取配置，因此无需额外的 shared 目录。
 *
 * 每项字段：
 * - cssVar       : 对应的 CSS 变量名，改它即可驱动整套色阶重算
 * - defaultColor : 默认值（hex），也是无存储值时的回退色
 *
 * 注意：色阶派生由 JS 完成（app/utils/color.ts），通道变量的静态兜底与明暗
 * 语义 token 在 CSS 层（app/assets/main.css），校验正则与恢复脚本生成在
 * app/utils/theme.ts，均不放这里。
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

/** 配置中声明的颜色名，新增颜色后自动扩展 */
export type ThemeColorName = keyof typeof themeConfig.colors

export default defineAppConfig({
  theme: themeConfig,
})
