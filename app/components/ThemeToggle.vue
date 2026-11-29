<script lang="ts" setup>
import { computed } from 'vue'

const colorMode = useColorMode()

type Theme = 'light' | 'system' | 'dark'

const options: { label: string, icon: string, value: Theme }[] = [
  { label: '浅色', icon: 'lucide:sun', value: 'light' },
  { label: '跟随系统', icon: 'lucide:monitor', value: 'system' },
  { label: '深色', icon: 'lucide:moon', value: 'dark' },
]

// SSR 阶段 `unknown` 为 true：保留容器和按钮，只延后激活态，避免水合时头部高度突变
const isUnknown = computed(() => colorMode.unknown)

function isActive(value: Theme) {
  return !isUnknown.value && colorMode.preference === value
}
</script>

<template>
  <div
    class="text-sm p-0.5 border border-line rounded-full bg-subtle flex gap-0.5 items-center"
    :class="{ 'pointer-events-none': isUnknown }"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      :aria-pressed="isActive(option.value)"
      :title="option.label"
      class="p-1.5 rounded-full transition-colors"
      :class="isActive(option.value)
        ? 'bg-surface text-ink shadow-sm'
        : 'text-ink-faint hover:text-ink'"
      @click="colorMode.preference = option.value"
    >
      <Icon
        :name="option.icon"
        class="size-4"
      />
    </button>
  </div>
</template>
