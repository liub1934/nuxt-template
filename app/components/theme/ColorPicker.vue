<script lang="ts" setup>
import { ref } from 'vue'
import type { ThemeColorName } from '~/app.config'

const props = defineProps<{
  name: ThemeColorName
  label: string
  // 紧凑模式隐藏标签（卡标题已有），仅保留 aria-label
  compact?: boolean
}>()

const { theme } = useAppConfig()
// SSR 阶段即读偏好 cookie，首帧渲染保存值，避免水合后颜色值"跳变"
const storedColors = useCookie(theme.storageKey)
const color = ref(getStoredColor(storedColors.value, props.name, theme.colors[props.name].defaultColor))

function onPick(event: Event) {
  const value = (event.target as HTMLInputElement).value
  setColor(props.name, value)
  color.value = value
}

function onReset() {
  resetColor(props.name)
  color.value = theme.colors[props.name].defaultColor
}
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
