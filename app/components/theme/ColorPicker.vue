<script lang="ts" setup>
import { onBeforeUnmount, ref } from 'vue'
import type { ThemeColorName } from '~/app.config'

const props = defineProps<{
  name: ThemeColorName
  label: string
  // 紧凑模式隐藏标签（卡标题已有），仅保留 aria-label
  compact?: boolean
}>()

// 拖动取色器会高频触发 input：预览只更新变量，cookie 持久化节流执行
const PERSIST_DEBOUNCE_MS = 200

const { theme } = useAppConfig()
// SSR 阶段即读偏好 cookie，首帧渲染保存值，避免水合后颜色值"跳变"
const storedColors = useCookie(theme.storageKey)
const color = ref(getStoredColor(storedColors.value, props.name, theme.colors[props.name].defaultColor))

let persistTimer: ReturnType<typeof setTimeout> | undefined
let pendingValue: string | undefined

function persistPending() {
  clearTimeout(persistTimer)
  if (pendingValue === undefined)
    return
  setColor(props.name, pendingValue)
  pendingValue = undefined
}

function onPick(event: Event) {
  const value = (event.target as HTMLInputElement).value
  // 实时预览：只写 CSS 变量，避免拖动过程中高频写 cookie
  previewColor(props.name, value)
  color.value = value
  pendingValue = value
  clearTimeout(persistTimer)
  persistTimer = setTimeout(persistPending, PERSIST_DEBOUNCE_MS)
}

/** 取色器提交（关闭面板 / 敲定值）：立即持久化，不等防抖 */
function onCommit(event: Event) {
  const value = (event.target as HTMLInputElement).value
  color.value = value
  pendingValue = value
  persistPending()
}

function onReset() {
  clearTimeout(persistTimer)
  pendingValue = undefined
  resetColor(props.name)
  color.value = theme.colors[props.name].defaultColor
}

// 拖动中途卸载（如切换路由）：落盘未持久化的颜色，避免丢失
onBeforeUnmount(() => {
  if (pendingValue !== undefined)
    setColor(props.name, pendingValue)
  clearTimeout(persistTimer)
})
</script>

<template>
  <div class="flex flex-wrap items-center gap-3">
    <span
      v-if="!compact"
      class="w-20 shrink-0 text-sm text-ink-muted"
    >
      {{ label }}
    </span>
    <input
      type="color"
      :aria-label="`选择${label}`"
      :value="color"
      class="size-10 cursor-pointer border border-line rounded-lg bg-subtle"
      @input="onPick"
      @change="onCommit"
    />
    <code class="text-sm text-ink-muted">{{ color }}</code>
    <button
      type="button"
      class="border border-line rounded-full bg-subtle px-3 py-1.5 text-xs text-ink-muted transition-colors hover:bg-hover"
      @click="onReset"
    >
      重置
    </button>
  </div>
</template>
