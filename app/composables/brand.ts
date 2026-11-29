export const BRAND_STORAGE_KEY = 'app-brand-color'
export const DEFAULT_BRAND_COLOR = '#2563eb'

const BRAND_COLOR_PATTERN = /^#[0-9a-f]{6}$/i

export function isBrandColor(value: string | null | undefined): value is string {
  return !!value && BRAND_COLOR_PATTERN.test(value)
}

/**
 * 生成 onPrehydrate 回调源码：在水合前同步恢复 --brand。
 * 存储键与校验规则复用本模块，避免配置里再手写一份。
 */
export function createBrandRestoreCallback(): string {
  const key = JSON.stringify(BRAND_STORAGE_KEY)
  const pattern = String(BRAND_COLOR_PATTERN)
  return `(function(){try{var b=localStorage.getItem(${key});if(${pattern}.test(b||''))document.documentElement.style.setProperty('--brand',b)}catch(e){}})`
}

/** 读取持久化的品牌色，供取色器回显；无效值回退到默认色 */
export function getBrandColor(): string {
  try {
    const color = localStorage.getItem(BRAND_STORAGE_KEY)
    return isBrandColor(color)
      ? color
      : DEFAULT_BRAND_COLOR
  }
  catch {
    return DEFAULT_BRAND_COLOR
  }
}

/** 设置品牌色：只改一个 `--brand` 变量，primary 全套色阶随之实时重算 */
export function setBrandColor(color: string) {
  document.documentElement.style.setProperty('--brand', color)
  localStorage.setItem(BRAND_STORAGE_KEY, color)
}

/** 清除品牌色，回到默认 */
export function resetBrandColor() {
  document.documentElement.style.removeProperty('--brand')
  localStorage.removeItem(BRAND_STORAGE_KEY)
}
