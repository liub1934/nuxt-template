<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import type { ThemeColorName } from '~/app.config'

const props = defineProps<{
  name: ThemeColorName
  label: string
  // 嵌进色阶卡时隐藏左侧标签（卡标题已有），仅保留 aria-label
  compact?: boolean
}>()

const { theme } = useAppConfig()
const color = ref<string>(theme.colors[props.name].defaultColor)

// 水合前脚本恢复的是 CSS 变量，这里同步回显到取色器与文本
onMounted(() => {
  color.value = getColor(props.name)
})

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
