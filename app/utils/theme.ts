import { themeConfig } from '~/app.config'
import type { ThemeColorName } from '~/app.config'

const COLOR_PATTERN = /^#[0-9a-f]{6}$/i

/** 校验任意 hex 颜色值（对所有动态颜色通用） */
export function isColor(value: string | null | undefined): value is string {
  return !!value && COLOR_PATTERN.test(value)
}

/**
 * 生成恢复脚本（IIFE 源码字符串），由 app.vue 在 SSR 阶段用 useHead 内联。
 * 配置从参数注入，与取色器共用同一份真相，新增颜色自动纳入。
 */
export function createThemeRestoreScript(config: typeof themeConfig): string {
  const key = JSON.stringify(config.storageKey)
  const pattern = String(COLOR_PATTERN)
  const statements = Object.entries(config.colors).map(([name, cfg]) => {
    const fallback = JSON.stringify(cfg.defaultColor)
    const cssVar = JSON.stringify(cfg.cssVar)
    return `b=s[${JSON.stringify(name)}];document.documentElement.style.setProperty(${cssVar},${pattern}.test(b||'')?b:${fallback});`
  }).join('')
  return `(function(){var s={};try{s=JSON.parse(localStorage.getItem(${key})||'{}')||{}}catch(e){}var b;${statements}})()`
}

/** 颜色配置项的字段 */
type ColorConfig = (typeof themeConfig.colors)[ThemeColorName]

/** 持久化值：按颜色名索引，统一存于 storageKey 一个键下 */
type StoredColors = Partial<Record<ThemeColorName, string>>

/** 读取整份颜色存储；损坏或不可用时视为空 */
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

/** 写入整份颜色存储；隐私模式或配额满时忽略 */
function writeStoredColors(colors: StoredColors) {
  try {
    localStorage.setItem(themeConfig.storageKey, JSON.stringify(colors))
  }
  catch {
    // 本次会话仍生效，仅跳过持久化
  }
}

/** 读取某颜色；无效值回退到配置默认色 */
export function getColor(name: ThemeColorName): string {
  const cfg = themeConfig.colors[name] as ColorConfig
  const color = readStoredColors()[name]
  return isColor(color)
    ? color
    : cfg.defaultColor
}

/** 设置某颜色：改对应 CSS 变量并持久化，非法值忽略 */
export function setColor(name: ThemeColorName, color: string) {
  const cfg = themeConfig.colors[name] as ColorConfig
  if (!isColor(color))
    return
  document.documentElement.style.setProperty(cfg.cssVar, color)
  const colors = readStoredColors()
  colors[name] = color
  writeStoredColors(colors)
}

/** 重置某颜色到配置默认色 */
export function resetColor(name: ThemeColorName) {
  const cfg = themeConfig.colors[name] as ColorConfig
  document.documentElement.style.setProperty(cfg.cssVar, cfg.defaultColor)
  const colors = readStoredColors()
  delete colors[name]
  writeStoredColors(colors)
}

// ---- 便捷封装：保留原导出形态，调用方无需改动 ----

export const PRIMARY_STORAGE_KEY = themeConfig.storageKey

export const DEFAULT_PRIMARY_COLOR = themeConfig.colors.primary.defaultColor
export const DEFAULT_SUCCESS_COLOR = themeConfig.colors.success.defaultColor
export const DEFAULT_ERROR_COLOR = themeConfig.colors.error.defaultColor
export const DEFAULT_WARNING_COLOR = themeConfig.colors.warning.defaultColor

export function getPrimaryColor(): string {
  return getColor('primary')
}

export function setPrimaryColor(color: string) {
  setColor('primary', color)
}

export function resetPrimaryColor() {
  resetColor('primary')
}

export function getSuccessColor(): string {
  return getColor('success')
}

export function setSuccessColor(color: string) {
  setColor('success', color)
}

export function resetSuccessColor() {
  resetColor('success')
}

export function getErrorColor(): string {
  return getColor('error')
}

export function setErrorColor(color: string) {
  setColor('error', color)
}

export function resetErrorColor() {
  resetColor('error')
}

export function getWarningColor(): string {
  return getColor('warning')
}

export function setWarningColor(color: string) {
  setColor('warning', color)
}

export function resetWarningColor() {
  resetColor('warning')
}
