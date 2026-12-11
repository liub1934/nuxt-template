import { themeConfig } from '~/app.config'
import type { ThemeColorName } from '~/app.config'
import { computeColorVars } from './color'

const COLOR_PATTERN = /^#[0-9a-f]{6}$/i

export function isColor(value: string | null | undefined): value is string {
  return !!value && COLOR_PATTERN.test(value)
}

/**
 * 生成主题恢复脚本（IIFE 字符串），由 app.vue 在 SSR 阶段内联，
 * 水合前写回已存颜色，避免首屏闪烁。
 * 与取色器共用同一份配置和算法，保证首屏与交互一致。
 */
export function createThemeRestoreScript(config: typeof themeConfig): string {
  const pattern = String(COLOR_PATTERN)
  const entries = Object.entries(config.colors).map(([name, cfg]) =>
    `[${JSON.stringify(name)},${JSON.stringify(cfg.cssVar)},${JSON.stringify(cfg.defaultColor)}]`,
  ).join(',')
  // computeColorVars 自包含，转译后可安全地 toString 内联
  const calc = computeColorVars.toString()
  return `(function(){var s={};try{var c=("; "+document.cookie).split("; ${config.storageKey}=");s=c.length===2?JSON.parse(decodeURIComponent(c.pop().split(";")[0]))||{}:{}}catch(e){}`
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

/**
 * 把 cookie 读取结果归一化为颜色映射。
 * useCookie 已自动解码解析，theme.ts 读到的则是原始字符串，两条路径共用此函数。
 */
export function toStoredColors(value: unknown): StoredColors {
  let parsed: unknown = value
  if (typeof parsed === 'string') {
    try {
      parsed = JSON.parse(parsed)
    }
    catch {
      return {}
    }
  }
  return parsed !== null && typeof parsed === 'object'
    ? (parsed as StoredColors)
    : {}
}

/** 取某颜色的已存值，缺失或非法时回退默认色 */
export function getStoredColor(value: unknown, name: ThemeColorName, fallback: string): string {
  const color = toStoredColors(value)[name]
  return isColor(color)
    ? color
    : fallback
}

/** 从 document.cookie 读取并 URL 解码，缺失时返回 null */
function readCookie(name: string): string | null {
  const parts = (`; ${document.cookie}`).split(`; ${name}=`)
  if (parts.length !== 2)
    return null
  const value = parts.pop()?.split(';')[0] ?? ''
  try {
    return decodeURIComponent(value)
  }
  catch {
    return value
  }
}

function readStoredColors(): StoredColors {
  return toStoredColors(readCookie(themeConfig.storageKey))
}

function writeStoredColors(colors: StoredColors) {
  try {
    // 存 cookie 而非 localStorage：服务端渲染时可读，取色器首帧即保存值
    document.cookie = `${themeConfig.storageKey}=${encodeURIComponent(JSON.stringify(colors))}; path=/; max-age=31536000; samesite=lax`
  }
  catch {
    // 持久化失败仅跳过写入，本次会话仍生效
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

/**
 * 仅更新 CSS 变量（实时预览），不写 cookie。
 * 供取色器拖动等高频场景使用，持久化交给 setColor 节流执行。
 */
export function previewColor(name: ThemeColorName, hex: string) {
  if (!isColor(hex))
    return
  applyColorVars(name, hex)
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
 * 生成全部动态颜色的 CSS 变量声明，供「复制 CSS 变量」使用。
 * 值为 "r g b" 通道串，与 main.css 格式一致。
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
