<script lang="ts" setup>
import { computed } from 'vue'
import type { themeConfig } from '~/app.config'

type ColorName = keyof typeof themeConfig.colors

const props = defineProps<{
  name: ColorName
  label: string
  icon: string
}>()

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
const scales: Record<ColorName, readonly string[]> = {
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

const semantic: Record<ColorName, { base: string, hover: string, fade: string, half: string }> = {
  primary: {
    base: 'bg-primary',
    hover: 'bg-primary-hover',
    fade: 'bg-primary-fade',
    half: 'bg-primary/50',
  },
  success: {
    base: 'bg-success',
    hover: 'bg-success-hover',
    fade: 'bg-success-fade',
    half: 'bg-success/50',
  },
  error: {
    base: 'bg-error',
    hover: 'bg-error-hover',
    fade: 'bg-error-fade',
    half: 'bg-error/50',
  },
  warning: {
    base: 'bg-warning',
    hover: 'bg-warning-hover',
    fade: 'bg-warning-fade',
    half: 'bg-warning/50',
  },
}

const scaleClasses = computed(() => scales[props.name])
const semanticClasses = computed(() => semantic[props.name])
</script>

<template>
  <section class="p-4 border border-line rounded-xl bg-surface space-y-3">
    <h2 class="font-medium">
      <Icon
        :name="icon"
        class="text-primary mr-1 align-text-bottom size-4 inline"
      />
      {{ label }}色阶
      <span class="text-xs text-ink-faint font-normal">
        {{ name }}-50 → 900，由 --{{ name }} 经 color-mix 派生
      </span>
    </h2>
    <!-- 取色器与色阶同卡，改色时紧邻的色阶即时对比 -->
    <div class="p-2.5 rounded-lg bg-subtle">
      <ColorPicker
        :name="name"
        :label="label"
        compact
      />
    </div>
    <div class="gap-2 grid grid-cols-5 sm:grid-cols-10">
      <div
        v-for="(cls, i) in scaleClasses"
        :key="steps[i]"
        class="flex flex-col gap-1 items-center"
      >
        <div
          class="rounded-lg h-10 w-full"
          :class="cls"
        />
        <span class="text-[10px] text-ink-faint">
          {{ steps[i] }}
        </span>
      </div>
    </div>
    <div class="flex flex-wrap gap-2 items-center">
      <span
        class="text-xs text-white font-medium px-3 py-1 rounded-full"
        :class="semanticClasses.base"
      >
        bg-{{ name }}
      </span>
      <span
        class="text-xs font-medium px-3 py-1 rounded-full"
        :class="semanticClasses.hover"
      >
        bg-{{ name }}-hover
      </span>
      <span
        class="text-xs font-medium px-3 py-1 rounded-full"
        :class="semanticClasses.fade"
      >
        bg-{{ name }}-fade
      </span>
      <span
        class="text-xs font-medium px-3 py-1 rounded-full"
        :class="semanticClasses.half"
      >
        bg-{{ name }}/50
      </span>
    </div>
  </section>
</template>
