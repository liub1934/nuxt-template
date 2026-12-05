<script lang="ts" setup>
import { onMounted, ref, watch } from 'vue'

const colorMode = useColorMode()

type Theme = 'light' | 'system' | 'dark'

const options: { label: string, icon: string, value: Theme }[] = [
  { label: '浅色', icon: 'lucide:sun', value: 'light' },
  { label: '跟随系统', icon: 'lucide:monitor', value: 'system' },
  { label: '深色', icon: 'lucide:moon', value: 'dark' },
]

// SSR 与水合时的首帧都保持未激活，激活态只在水合完成后再启用，避免 hydration 不一致
const ready = ref(false)

onMounted(() => {
  if (!colorMode.unknown) {
    ready.value = true
    return
  }
  watch(() => colorMode.unknown, (unknown) => {
    if (!unknown)
      ready.value = true
  })
})

function isActive(value: Theme) {
  return ready.value && colorMode.preference === value
}
</script>

<template>
  <div class="flex shrink-0 items-center gap-1 border border-line rounded-full bg-subtle p-1">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      :aria-pressed="isActive(option.value)"
      :aria-label="option.label"
      :title="option.label"
      class="size-8 flex-center shrink-0 rounded-full transition-colors"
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
