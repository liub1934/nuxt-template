/**
 * 色阶档位（50–950，与 Tailwind 档位一致）：UnoCSS 主题映射与组件展示的单一真相源。
 *
 * 注意：color.ts 内的 steps 刻意保留独立副本 —— 该函数经 toString 内联进
 * SSR 恢复脚本，外部依赖会丢失。新增档位时除本文件外，还需同步
 * color.ts 的 steps / ratios 与 main.css 的静态兜底值。
 */
export const COLOR_STEPS = [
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
  950,
] as const
