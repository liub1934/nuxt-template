<script lang="ts" setup>
import { computed } from 'vue'
import type { ThemeColorName } from '~/app.config'

const props = defineProps<{
  name: ThemeColorName
  label: string
  icon: string
}>()

const enLabels: Record<ThemeColorName, string> = {
  primary: 'Primary',
  success: 'Success',
  error: 'Error',
  warning: 'Warning',
}

// UnoCSS 靠源码扫描提取，色阶 class 必须写成静态字面量
const steps = [
  '50',
  '100',
  '200',
  '300',
  '400',
  '500',
  '600',
  '700',
  '800',
  '900',
  '950',
] as const

// Record 约束：新增颜色缺映射会类型报错
const scales: Record<ThemeColorName, readonly string[]> = {
  primary: [
    'bg-primary-50',
    'bg-primary-100',
    'bg-primary-200',
    'bg-primary-300',
    'bg-primary-400',
    'bg-primary-500',
    'bg-primary-600',
    'bg-primary-700',
    'bg-primary-800',
    'bg-primary-900',
    'bg-primary-950',
  ],
  success: [
    'bg-success-50',
    'bg-success-100',
    'bg-success-200',
    'bg-success-300',
    'bg-success-400',
    'bg-success-500',
    'bg-success-600',
    'bg-success-700',
    'bg-success-800',
    'bg-success-900',
    'bg-success-950',
  ],
  error: [
    'bg-error-50',
    'bg-error-100',
    'bg-error-200',
    'bg-error-300',
    'bg-error-400',
    'bg-error-500',
    'bg-error-600',
    'bg-error-700',
    'bg-error-800',
    'bg-error-900',
    'bg-error-950',
  ],
  warning: [
    'bg-warning-50',
    'bg-warning-100',
    'bg-warning-200',
    'bg-warning-300',
    'bg-warning-400',
    'bg-warning-500',
    'bg-warning-600',
    'bg-warning-700',
    'bg-warning-800',
    'bg-warning-900',
    'bg-warning-950',
  ],
}

const semantic: Record<ThemeColorName, { base: string, hover: string, fade: string, half: string }> = {
  primary: {
    base: 'bg-primary text-on-primary',
    hover: 'bg-primary-hover text-on-primary',
    fade: 'bg-primary-fade text-primary',
    half: 'bg-primary/50 text-primary',
  },
  success: {
    base: 'bg-success text-on-success',
    hover: 'bg-success-hover text-on-success',
    fade: 'bg-success-fade text-success',
    half: 'bg-success/50 text-success',
  },
  error: {
    base: 'bg-error text-on-error',
    hover: 'bg-error-hover text-on-error',
    fade: 'bg-error-fade text-error',
    half: 'bg-error/50 text-error',
  },
  warning: {
    base: 'bg-warning text-on-warning',
    hover: 'bg-warning-hover text-on-warning',
    fade: 'bg-warning-fade text-warning',
    half: 'bg-warning/50 text-warning',
  },
}

const scaleClasses = computed(() => scales[props.name])
const semanticClasses = computed(() => semantic[props.name])
const enLabel = computed(() => enLabels[props.name])
</script>

<template>
  <section class="border border-line rounded-xl bg-surface p-4 space-y-3.5">
    <div class="flex items-center gap-2.5">
      <div class="min-w-0 flex-1">
        <h2 class="text-sm font-medium leading-tight">
          {{ label }} · {{ enLabel }}
        </h2>
        <p class="mt-0.5 text-[11px] text-ink-muted">
          {{ name }}-50 → 950，由 --{{ name }} 经 oklab 派生
        </p>
      </div>
      <Icon
        :name="icon"
        class="size-4 shrink-0 text-ink-muted"
      />
    </div>

    <div class="rounded-lg bg-subtle p-2.5">
      <ColorPicker
        :name="name"
        :label="label"
        compact
      />
    </div>

    <div class="space-y-1.5">
      <div class="grid grid-cols-5 gap-1.5 lg:grid-cols-11 sm:grid-cols-6">
        <div
          v-for="(cls, i) in scaleClasses"
          :key="steps[i]"
          class="space-y-1"
        >
          <div
            class="h-9 rounded-md ring-1 ring-line"
            :class="cls"
          />
          <span class="block text-center text-[11px] text-ink-muted">{{ steps[i] }}</span>
        </div>
      </div>
    </div>

    <div class="flex flex-wrap items-center gap-2 pt-0.5">
      <span
        class="rounded-full px-2.5 py-1 text-[11px] font-medium"
        :class="semanticClasses.base"
      >
        bg-{{ name }}
      </span>
      <span
        class="rounded-full px-2.5 py-1 text-[11px] font-medium"
        :class="semanticClasses.hover"
      >
        hover
      </span>
      <span
        class="rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-line"
        :class="semanticClasses.fade"
      >
        fade
      </span>
      <span
        class="rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-line"
        :class="semanticClasses.half"
      >
        /50
      </span>
    </div>
  </section>
</template>
