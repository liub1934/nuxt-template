<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { themeConfig } from '~/app.config'

type ColorName = keyof typeof themeConfig.colors

const props = defineProps<{
  name: ColorName
  label: string
  // 嵌进色阶卡时隐藏左侧标签（卡标题已有），仅保留 aria-label
  compact?: boolean
}>()

const color = ref<string>(themeConfig.colors[props.name].defaultColor)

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
  color.value = themeConfig.colors[props.name].defaultColor
}
</script>

<template>
  <div class="flex flex-wrap gap-3 items-center">
    <span
      v-if="!compact"
      class="text-sm text-ink-muted shrink-0 w-20"
    >
      {{ label }}
    </span>
    <input
      type="color"
      :aria-label="`选择${label}`"
      :value="color"
      class="border border-line rounded-lg bg-subtle size-10 cursor-pointer"
      @input="onPick"
    />
    <code class="text-sm text-ink-muted">{{ color }}</code>
    <button
      type="button"
      class="text-xs text-ink-muted px-3 py-1.5 border border-line rounded-full bg-subtle transition-colors hover:bg-hover"
      @click="onReset"
    >
      重置
    </button>
  </div>
</template>
