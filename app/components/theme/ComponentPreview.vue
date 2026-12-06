<script lang="ts" setup>
const buttons = [
  { label: '主要按钮', cls: 'bg-primary text-on-primary' },
  { label: '成功', cls: 'bg-success text-on-success' },
  { label: '危险', cls: 'bg-error text-on-error' },
  { label: '警告', cls: 'bg-warning text-on-warning' },
  { label: '次要按钮', cls: 'bg-primary-fade text-primary' },
]

const badges = [
  { label: '已发布', cls: 'bg-success-fade text-success' },
  { label: '待审核', cls: 'bg-warning-fade text-warning' },
  { label: '已失败', cls: 'bg-error-fade text-error' },
  { label: '草稿', cls: 'bg-subtle text-ink-muted' },
]
</script>

<template>
  <section class="border border-line rounded-xl bg-subtle p-5 space-y-5">
    <div class="flex flex-wrap items-center justify-between gap-2">
      <div class="flex items-center gap-2">
        <Icon
          name="lucide:component"
          class="size-4 text-primary"
        />
        <h2 class="font-medium">
          组件实时预览
        </h2>
      </div>
      <span class="text-xs text-ink-muted">
        换色后这里同步变化
      </span>
    </div>

    <div class="space-y-2.5">
      <p class="text-xs text-ink-muted font-medium">
        Buttons
      </p>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="btn in buttons"
          :key="btn.label"
          type="button"
          class="rounded-lg px-3.5 py-2 text-sm font-medium transition-transform active:translate-y-0 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 focus-visible:outline-solid hover:-translate-y-0.5"
          :class="btn.cls"
        >
          {{ btn.label }}
        </button>
      </div>
    </div>

    <div class="space-y-2.5">
      <p class="text-xs text-ink-muted font-medium">
        Status badges
      </p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="badge in badges"
          :key="badge.label"
          class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium"
          :class="badge.cls"
        >
          <span class="size-1.5 rounded-full bg-current" />
          {{ badge.label }}
        </span>
      </div>
    </div>

    <div class="space-y-2.5">
      <p class="text-xs text-ink-muted font-medium">
        Form controls
      </p>
      <div class="flex flex-wrap items-center gap-3">
        <input
          type="text"
          placeholder="搜索组件…"
          aria-label="搜索组件"
          class="min-w-48 border border-line rounded-lg bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary placeholder:text-ink-muted focus:ring-2 focus:ring-primary/20"
        />
      </div>
    </div>
  </section>
</template>
