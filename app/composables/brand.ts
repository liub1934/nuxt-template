const BRAND_STORAGE_KEY = 'app-brand-color'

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
