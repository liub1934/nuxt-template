import { themeConfig } from '~/app.config'

/** 配置中声明的颜色名，新增颜色后自动扩展 */
export type ThemeColorName = keyof typeof themeConfig.colors

/** 颜色配置项的字段 */
type ColorConfig = (typeof themeConfig.colors)[ThemeColorName]

/** 持久化值：按颜色名索引，统一存于 storageKey 一个键下 */
type StoredColors = Partial<Record<ThemeColorName, string>>

const COLOR_PATTERN = /^#[0-9a-f]{6}$/i

/** 校验任意 hex 颜色值（对所有动态颜色通用） */
export function isColor(value: string | null | undefined): value is string {
  return !!value && COLOR_PATTERN.test(value)
}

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

/**
 * 生成 onPrehydrate 回调源码：水合前同步恢复所有已配置的动态颜色。
 * 存储键、默认值、CSS 变量全部取自 app.config，新增颜色自动纳入。
 */
export function createThemeRestoreCallback(): string {
  const key = JSON.stringify(themeConfig.storageKey)
  const pattern = String(COLOR_PATTERN)
  const statements = Object.entries(themeConfig.colors).map(([name, cfg]) => {
    const colorCfg = cfg as ColorConfig
    const fallback = JSON.stringify(colorCfg.defaultColor)
    const cssVar = JSON.stringify(colorCfg.cssVar)
    return `b=s[${JSON.stringify(name)}];document.documentElement.style.setProperty(${cssVar},${pattern}.test(b||'')?b:${fallback});`
  }).join('')
  // onPrehydrate 会对传入的源码补一次调用，这里只返回函数表达式本身
  // 无有效存储值时写入配置默认色，保证 app.config 是唯一真相
  return `(function(){var s={};try{s=JSON.parse(localStorage.getItem(${key})||'{}')||{}}catch(e){}var b;${statements}})`
}

/** createThemeRestoreCallback 的语义化别名 */
export const createPrimaryRestoreCallback = createThemeRestoreCallback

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
