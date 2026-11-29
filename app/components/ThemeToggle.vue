<script lang="ts" setup>
import { computed } from 'vue'

const colorMode = useColorMode()

type Theme = 'light' | 'system' | 'dark'

const options: { label: string, icon: string, value: Theme }[] = [
  { label: '浅色', icon: 'lucide:sun', value: 'light' },
  { label: '跟随系统', icon: 'lucide:monitor', value: 'system' },
  { label: '深色', icon: 'lucide:moon', value: 'dark' },
]

// SSR 阶段 `unknown` 为 true（真实值在浏览器端水合后才有），此时不渲染
const isUnknown = computed(() => colorMode.unknown)
</script>

<template>
  <div
    v-if="!isUnknown"
    class="text-sm p-0.5 border border-line rounded-full bg-subtle flex gap-0.5 items-center"
  >
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      :aria-pressed="colorMode.preference === option.value"
      :title="option.label"
      class="p-1.5 rounded-full transition-colors"
      :class="colorMode.preference === option.value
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
