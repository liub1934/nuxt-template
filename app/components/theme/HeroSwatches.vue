<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import type { ThemeColorName } from '~/app.config'

const props = defineProps<{
  demos: Array<{ name: ThemeColorName, label: string, en: string }>
}>()

// 水合前 CSS 变量已由恢复脚本写回，色块颜色即时正确；
// input 的 value 只在水合后同步，供打开系统取色器时回显
const colors = ref({} as Record<ThemeColorName, string>)

onMounted(() => {
  for (const demo of props.demos)
    colors.value[demo.name] = getColor(demo.name)
})

function onPick(name: ThemeColorName, event: Event) {
  const value = (event.target as HTMLInputElement).value
  setColor(name, value)
  colors.value[name] = value
}
</script>

<template>
  <div class="space-y-2.5">
    <div class="flex gap-2.5">
      <label
        v-for="demo in demos"
        :key="demo.name"
        class="relative size-12 cursor-pointer rounded-xl ring-1 ring-line transition-transform has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-primary has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-solid hover:-translate-y-0.5"
        :style="{ backgroundColor: `rgb(var(--color-${demo.name}-500))` }"
        :title="`${demo.label} ${demo.en}`"
      >
        <input
          type="color"
          class="absolute inset-0 size-full cursor-pointer opacity-0"
          :value="colors[demo.name]"
          :aria-label="`修改${demo.label}`"
          @input="onPick(demo.name, $event)"
        />
      </label>
    </div>
    <p class="text-xs text-ink-muted">
      点色块改色，整页即时生效
    </p>
  </div>
</template>
