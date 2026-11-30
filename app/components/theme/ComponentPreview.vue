<script lang="ts" setup>
const buttons = [
  { label: '主要按钮', cls: 'bg-primary text-white' },
  { label: '成功', cls: 'bg-success text-white' },
  { label: '危险', cls: 'bg-error text-white' },
  { label: '警告', cls: 'bg-warning text-white' },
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
  <section class="p-5 border border-line rounded-xl bg-subtle space-y-5">
    <div class="flex flex-wrap gap-2 items-center justify-between">
      <div class="flex gap-2 items-center">
        <Icon
          name="lucide:component"
          class="text-primary size-4"
        />
        <h2 class="font-medium">
          组件实时预览
        </h2>
      </div>
      <span class="text-xs text-ink-faint">
        换色后这里同步变化
      </span>
    </div>

    <div class="space-y-2.5">
      <p class="text-[11px] text-ink-faint tracking-wide uppercase">
        Buttons
      </p>
      <div class="flex flex-wrap gap-2">
        <button
          v-for="btn in buttons"
          :key="btn.label"
          type="button"
          class="text-sm font-medium px-3.5 py-2 rounded-lg transition-transform focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-2 active:translate-y-0 hover:-translate-y-0.5"
          :class="btn.cls"
        >
          {{ btn.label }}
        </button>
      </div>
    </div>

    <div class="space-y-2.5">
      <p class="text-[11px] text-ink-faint tracking-wide uppercase">
        Status badges
      </p>
      <div class="flex flex-wrap gap-2">
        <span
          v-for="badge in badges"
          :key="badge.label"
          class="text-xs font-medium px-2.5 py-1 rounded-full inline-flex gap-1.5 items-center"
          :class="badge.cls"
        >
          <span class="rounded-full bg-current size-1.5" />
          {{ badge.label }}
        </span>
      </div>
    </div>

    <div class="space-y-2.5">
      <p class="text-[11px] text-ink-faint tracking-wide uppercase">
        Form controls
      </p>
      <div class="flex flex-wrap gap-3 items-center">
        <input
          type="text"
          placeholder="搜索组件…"
          aria-label="搜索组件"
          class="text-sm text-ink px-3 py-2 outline-none border border-line rounded-lg bg-surface min-w-48 placeholder:text-ink-faint focus:border-primary focus:ring-2 focus:ring-primary/20"
        />
        <label class="text-sm text-ink-muted inline-flex gap-2 cursor-pointer items-center">
          <input
            type="checkbox"
            class="accent-primary size-4"
            checked
          />
          启用实时预览
        </label>
      </div>
    </div>
  </section>
</template>
