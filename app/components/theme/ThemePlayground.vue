<script lang="ts" setup>
import type { ThemeColorName } from '~/app.config'

// 与 README「颜色类名速查」对应的实时体验区：
// 左侧取色器改基色，右侧样例用文档中的类名渲染，即时联动
const colors: Array<{ name: ThemeColorName, label: string }> = [
  { name: 'primary', label: '主色' },
  { name: 'success', label: '成功' },
  { name: 'error', label: '错误' },
  { name: 'warning', label: '警告' },
]
</script>

<template>
  <section class="space-y-4">
    <div class="flex items-baseline gap-3">
      <h2 class="text-lg font-semibold">
        颜色体验
      </h2>
      <span class="text-sm text-ink-muted">
        改左侧颜色，右侧样例与整页即时联动
      </span>
    </div>

    <div class="grid gap-4 md:grid-cols-[280px_1fr]">
      <!-- 取色器列 -->
      <div class="border border-line rounded-xl bg-surface p-4 space-y-3">
        <ColorPicker
          v-for="c in colors"
          :key="c.name"
          :name="c.name"
          :label="c.label"
        />
      </div>

      <!-- 样例列：全部使用速查表中的语义类 -->
      <div class="border border-line rounded-xl bg-surface p-5 space-y-4">
        <div class="space-y-1">
          <h3 class="text-ink font-medium">
            文字三级色
          </h3>
          <p class="text-sm text-ink-muted">
            次要文字 · text-ink-muted
          </p>
          <p class="text-xs text-ink-faint">
            弱化文字 · text-ink-faint
          </p>
        </div>

        <div class="h-px border-t border-line" />

        <div class="space-y-2.5">
          <div class="flex flex-wrap gap-2">
            <span class="rounded-lg bg-primary px-3.5 py-2 text-sm text-white font-medium">
              主要按钮
            </span>
            <span class="rounded-lg bg-success px-3.5 py-2 text-sm text-white font-medium">
              成功
            </span>
            <span class="rounded-lg bg-error px-3.5 py-2 text-sm text-white font-medium">
              危险
            </span>
            <span class="rounded-lg bg-warning px-3.5 py-2 text-sm text-white font-medium">
              警告
            </span>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="rounded-full bg-primary-fade px-2.5 py-1 text-xs text-primary font-medium">
              浅色底 bg-primary-fade
            </span>
            <span class="rounded-full bg-success-fade px-2.5 py-1 text-xs text-success font-medium">
              bg-success-fade
            </span>
            <span class="rounded-full bg-error-fade px-2.5 py-1 text-xs text-error font-medium">
              bg-error-fade
            </span>
            <span class="rounded-full bg-warning-fade px-2.5 py-1 text-xs text-warning font-medium">
              bg-warning-fade
            </span>
          </div>
        </div>

        <div class="border-line rounded-lg bg-subtle p-3.5 space-y-3">
          <input
            type="text"
            placeholder="搜索组件…"
            aria-label="搜索组件"
            class="max-w-xs w-full border border-line rounded-lg bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-primary placeholder:text-ink-faint"
          />
          <label class="inline-flex cursor-pointer items-center gap-2 text-sm text-ink-muted">
            <input
              type="checkbox"
              class="size-4 accent-primary"
              checked
            />
            accent-primary 复选框
          </label>
        </div>
      </div>
    </div>
  </section>
</template>
