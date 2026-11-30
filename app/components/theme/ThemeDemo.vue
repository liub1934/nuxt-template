<script lang="ts" setup>
import type { themeConfig } from '~/app.config'

// 颜色展示列表：由配置的颜色名驱动，图标与标签仅用于展示
const demos = [
  { name: 'primary', label: '主色', icon: 'lucide:palette' },
  { name: 'success', label: '成功', icon: 'lucide:circle-check' },
  { name: 'error', label: '错误', icon: 'lucide:circle-x' },
  { name: 'warning', label: '警告', icon: 'lucide:triangle-alert' },
] as const satisfies ReadonlyArray<{
  name: keyof typeof themeConfig.colors
  label: string
  icon: string
}>
</script>

<template>
  <div class="text-ink mx-auto px-4 py-10 max-w-2xl space-y-6">
    <section class="space-y-2">
      <h1 class="text-2xl font-semibold">
        暗黑模式
        <Icon
          name="lucide:arrow-up-to-line"
          class="align-text-bottom size-5 inline"
        />
      </h1>
      <p class="text-sm text-ink-muted">
        右上角切换浅色 / 跟随系统 / 深色，偏好存在 localStorage，「跟随系统」实时响应系统主题。
      </p>
    </section>

    <!-- 语义 token 展示 -->
    <section class="p-4 border border-line rounded-xl bg-surface space-y-3">
      <h2 class="font-medium">
        <Icon
          name="lucide:layers"
          class="text-primary mr-1 align-text-bottom size-4 inline"
        />
        语义 Token
      </h2>
      <p class="text-sm text-ink-muted leading-relaxed">
        组件只用语义类（<code class="text-xs text-primary px-1.5 py-0.5 rounded bg-primary-fade">bg-surface</code>
        <code class="text-xs text-primary px-1.5 py-0.5 rounded bg-primary-fade">text-ink-muted</code>
        <code class="text-xs text-primary px-1.5 py-0.5 rounded bg-primary-fade">border-line</code>），
        切主题时自动换值，不写 dark: 变体。
      </p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="token in ['bg-subtle', 'bg-hover', 'bg-primary-fade', 'bg-page']"
          :key="token"
          class="text-xs px-3 py-1 border border-line rounded-full"
          :class="token"
        >
          {{ token }}
        </span>
      </div>
    </section>

    <!-- 四色色阶展示：每张卡内嵌取色器，改色即看整条色阶对比 -->
    <p class="text-sm text-ink-muted leading-relaxed">
      每组色阶只有一个真相（<code class="text-xs text-primary px-1.5 py-0.5 rounded bg-primary-fade">--primary</code>
      等），卡内取色器换一个颜色，整条色阶实时重算，持久化到 localStorage 并在刷新后恢复。
    </p>
    <ColorScale
      v-for="demo in demos"
      :key="demo.name"
      :name="demo.name"
      :label="demo.label"
      :icon="demo.icon"
    />
  </div>
</template>
