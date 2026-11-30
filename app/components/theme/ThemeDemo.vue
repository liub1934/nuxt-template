<script lang="ts" setup>
import type { ThemeColorName } from '~/app.config'

// Record 约束：配置新增颜色时，这里未补展示项会在类型检查时直接报错
const demoMeta: Record<ThemeColorName, { label: string, icon: string, en: string }> = {
  primary: { label: '主色', icon: 'lucide:palette', en: 'Primary' },
  success: { label: '成功', icon: 'lucide:circle-check', en: 'Success' },
  error: { label: '错误', icon: 'lucide:circle-x', en: 'Error' },
  warning: { label: '警告', icon: 'lucide:triangle-alert', en: 'Warning' },
}

// 从 meta 派生展示列表，保证与配置颜色一一对应
const demos = (Object.keys(demoMeta) as ThemeColorName[]).map(name => ({
  name,
  ...demoMeta[name],
}))

const features = [
  { label: '4 组语义色', icon: 'lucide:swatch-book' },
  { label: '50–900 色阶', icon: 'lucide:chart-no-axes-column-increasing' },
  { label: '明暗双主题', icon: 'lucide:contrast' },
  { label: '本地持久化', icon: 'lucide:hard-drive-download' },
]

const tokenChain = [
  { text: '--primary', hint: '基色' },
  { text: '50–900', hint: '色阶派生' },
  { text: '--color-*', hint: '语义层' },
  { text: 'bg-primary', hint: '组件类名' },
]
</script>

<template>
  <div class="mx-auto px-5 py-10 max-w-5xl space-y-10">
    <!-- Hero -->
    <section class="space-y-5">
      <div class="text-xs text-ink-faint tracking-widest font-medium flex gap-2 uppercase items-center">
        <Icon
          name="lucide:sparkles"
          class="size-3.5"
        />
        Design tokens · 设计令牌
      </div>
      <div class="flex flex-wrap gap-6 items-end justify-between">
        <div class="max-w-xl space-y-3">
          <h1 class="text-3xl leading-tight font-semibold">
            一套基色，驱动整个界面
          </h1>
          <p class="text-sm text-ink-muted leading-relaxed">
            改动一个主色，50–900 色阶与所有语义 token 实时重算。明暗双主题、偏好本地持久化，组件里无需再写
            <code class="text-xs text-primary px-1.5 py-0.5 rounded bg-primary-fade">dark:</code>
            变体。
          </p>
        </div>
        <div class="flex gap-2">
          <span
            v-for="demo in demos"
            :key="demo.name"
            class="rounded-lg size-9 ring-1 ring-black/5"
            :style="{ backgroundColor: `var(--color-${demo.name}-500)` }"
            :title="`${demo.label} ${demo.en}`"
          />
        </div>
      </div>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="feature in features"
          :key="feature.label"
          class="text-xs text-ink-muted px-3 py-1.5 border border-line rounded-full bg-surface inline-flex gap-1.5 items-center"
        >
          <Icon
            :name="feature.icon"
            class="text-primary size-3.5"
          />
          {{ feature.label }}
        </span>
      </div>
    </section>

    <!-- Token chain -->
    <section class="p-5 border border-line rounded-xl bg-subtle space-y-4">
      <div class="flex gap-2 items-center">
        <Icon
          name="lucide:workflow"
          class="text-primary size-4"
        />
        <h2 class="font-medium">
          语义 Token 分层
        </h2>
        <span class="text-xs text-ink-faint font-normal">
          基色 → 色阶 → 语义层 → 组件
        </span>
      </div>
      <div class="flex flex-wrap gap-2 items-center">
        <template
          v-for="(token, i) in tokenChain"
          :key="token.text"
        >
          <div class="flex flex-col gap-1 items-start">
            <code class="text-xs text-primary font-mono px-2.5 py-1 rounded-md bg-primary-fade">{{ token.text }}</code>
            <span class="text-[11px] text-ink-faint pl-0.5">{{ token.hint }}</span>
          </div>
          <Icon
            v-if="i < tokenChain.length - 1"
            name="lucide:arrow-right"
            class="text-ink-faint shrink-0 size-4"
          />
        </template>
      </div>
    </section>

    <!-- Workbench -->
    <section class="space-y-4">
      <div class="flex gap-3 items-baseline">
        <h2 class="text-lg font-semibold">
          色阶工作台
        </h2>
        <span class="text-sm text-ink-muted">
          每组色阶只有一个真相，改色即看对比
        </span>
      </div>
      <div class="gap-4 grid sm:grid-cols-2">
        <ColorScale
          v-for="demo in demos"
          :key="demo.name"
          :name="demo.name"
          :label="demo.label"
          :icon="demo.icon"
        />
      </div>
    </section>

    <ComponentPreview />
  </div>
</template>
