import { themeConfig } from '~/app.config'
import type { ThemeColorName } from '~/app.config'
import { computeColorVars } from './color'

const COLOR_PATTERN = /^#[0-9a-f]{6}$/i

export function isColor(value: string | null | undefined): value is string {
  return !!value && COLOR_PATTERN.test(value)
}

/**
 * 生成恢复脚本（IIFE 源码字符串），由 app.vue 在 SSR 阶段用 useHead 内联。
 *
 * 与取色器共用同一份真相：配置从参数注入，色阶算法复用 computeColorVars 的
 * 转译源码（函数自包含、无外部依赖），新增颜色自动纳入。水合前即把基色、
 * 全套色阶与 hover 明暗值写回 CSS 变量，避免首屏闪现默认色。
 */
export function createThemeRestoreScript(config: typeof themeConfig): string {
  const key = JSON.stringify(config.storageKey)
  const pattern = String(COLOR_PATTERN)
  const entries = Object.entries(config.colors).map(([name, cfg]) =>
    `[${JSON.stringify(name)},${JSON.stringify(cfg.cssVar)},${JSON.stringify(cfg.defaultColor)}]`,
  ).join(',')
  // computeColorVars 经 Vite/esbuild 转译为纯 JS；其函数体自包含，可安全内联执行
  const calc = computeColorVars.toString()
  return `(function(){var s={};try{s=JSON.parse(localStorage.getItem(${key})||'{}')||{}}catch(e){}`
    + `var calc=${calc};var e,vs,i,b,h;`
    + `var cfg=[${entries}];`
    + `for(e=0;e<cfg.length;e++){`
    + `b=s[cfg[e][0]];h=${pattern}.test(b||'')?b:cfg[e][2];`
    + `vs=calc(cfg[e][0],cfg[e][1],h);`
    + `for(i=0;i<vs.length;i++)document.documentElement.style.setProperty(vs[i][0],vs[i][1]);`
    + `}})()`
}

type ColorConfig = (typeof themeConfig.colors)[ThemeColorName]

type StoredColors = Partial<Record<ThemeColorName, string>>

function readStoredColors(): StoredColors {
  try {
    const raw = localStorage.getItem(themeConfig.storageKey)
    if (!raw)
      return {}
    const parsed = JSON.parse(raw)
    return parsed && typeof parsed === 'object'
      ? parsed
      : {}
  }
  catch {
    return {}
  }
}

function writeStoredColors(colors: StoredColors) {
  try {
    localStorage.setItem(themeConfig.storageKey, JSON.stringify(colors))
  }
  catch {
    // 本次会话仍生效，仅跳过持久化
  }
}

export function getColor(name: ThemeColorName): string {
  const cfg = themeConfig.colors[name] as ColorConfig
  const color = readStoredColors()[name]
  return isColor(color)
    ? color
    : cfg.defaultColor
}

function applyColorVars(name: ThemeColorName, hex: string) {
  const cfg = themeConfig.colors[name] as ColorConfig
  for (const [varName, value] of computeColorVars(name, cfg.cssVar, hex))
    document.documentElement.style.setProperty(varName, value)
}

export function setColor(name: ThemeColorName, color: string) {
  if (!isColor(color))
    return
  applyColorVars(name, color)
  const colors = readStoredColors()
  colors[name] = color
  writeStoredColors(colors)
}

export function resetColor(name: ThemeColorName) {
  const cfg = themeConfig.colors[name] as ColorConfig
  applyColorVars(name, cfg.defaultColor)
  const colors = readStoredColors()
  delete colors[name]
  writeStoredColors(colors)
}

/**
 * 生成当前主题全部动态颜色的 CSS 变量声明（基色 + 50~900 色阶 + hover 明暗值），
 * 供「复制 CSS 变量」一键取走。值均为 "r g b" 通道串，与 main.css 格式一致。
 */
export function buildThemeVarsCss(): string {
  const lines: string[] = [
    '/* 动态色变量，"r g b" 通道格式，配合 rgb(var(--x) / alpha) 使用 */',
    ':root {',
  ]
  for (const [name, cfg] of Object.entries(themeConfig.colors)) {
    lines.push(`  /* ${name} */`)
    for (const [varName, value] of computeColorVars(name, cfg.cssVar, getColor(name as ThemeColorName)))
      lines.push(`  ${varName}: ${value};`)
  }
  lines.push('}')
  return lines.join('\n')
}
