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

// UnoCSS 靠源码扫描提取，色阶 class 必须写成全量静态字面量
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
] as const

// Record 约束：配置新增颜色时，这里缺映射会直接类型报错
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
  ],
}

const semantic: Record<ThemeColorName, { base: string, hover: string, fade: string, half: string }> = {
  primary: {
    base: 'bg-primary',
    hover: 'bg-primary-hover',
    fade: 'bg-primary-fade text-primary',
    half: 'bg-primary/50 text-primary',
  },
  success: {
    base: 'bg-success',
    hover: 'bg-success-hover',
    fade: 'bg-success-fade text-success',
    half: 'bg-success/50 text-success',
  },
  error: {
    base: 'bg-error',
    hover: 'bg-error-hover',
    fade: 'bg-error-fade text-error',
    half: 'bg-error/50 text-error',
  },
  warning: {
    base: 'bg-warning',
    hover: 'bg-warning-hover',
    fade: 'bg-warning-fade text-warning',
    half: 'bg-warning/50 text-warning',
  },
}

const scaleClasses = computed(() => scales[props.name])
const semanticClasses = computed(() => semantic[props.name])
const enLabel = computed(() => enLabels[props.name])
</script>

<template>
  <section class="p-4 border border-line rounded-xl bg-surface space-y-3.5">
    <div class="flex gap-2.5 items-center">
      <div class="flex-1 min-w-0">
        <h2 class="text-sm leading-tight font-medium">
          {{ label }} · {{ enLabel }}
        </h2>
        <p class="text-[11px] text-ink-faint mt-0.5">
          {{ name }}-50 → 900，由 --{{ name }} 经 color-mix 派生
        </p>
      </div>
      <Icon
        :name="icon"
        class="text-ink-faint shrink-0 size-4"
      />
    </div>

    <div class="p-2.5 rounded-lg bg-subtle">
      <ColorPicker
        :name="name"
        :label="label"
        compact
      />
    </div>

    <div class="space-y-1.5">
      <div class="gap-1.5 grid grid-cols-5 sm:grid-cols-10">
        <div
          v-for="(cls, i) in scaleClasses"
          :key="steps[i]"
          class="rounded-md h-9 ring-1 ring-black/5"
          :class="cls"
        />
      </div>
      <div class="gap-1.5 grid grid-cols-5 sm:grid-cols-10">
        <span
          v-for="step in steps"
          :key="step"
          class="text-[10px] text-ink-faint text-center"
        >
          {{ step }}
        </span>
      </div>
    </div>

    <div class="pt-0.5 flex flex-wrap gap-2 items-center">
      <span
        class="text-[11px] text-white font-medium px-2.5 py-1 rounded-full"
        :class="semanticClasses.base"
      >
        bg-{{ name }}
      </span>
      <span
        class="text-[11px] text-white font-medium px-2.5 py-1 rounded-full"
        :class="semanticClasses.hover"
      >
        hover
      </span>
      <span
        class="text-[11px] font-medium px-2.5 py-1 rounded-full ring-1 ring-black/5"
        :class="semanticClasses.fade"
      >
        fade
      </span>
      <span
        class="text-[11px] font-medium px-2.5 py-1 rounded-full ring-1 ring-black/5"
        :class="semanticClasses.half"
      >
        /50
      </span>
    </div>
  </section>
</template>
