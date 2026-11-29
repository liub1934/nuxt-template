<script lang="ts" setup>
import { onMounted, ref } from 'vue'

// class 必须写全量静态字符串，UnoCSS 靠源码扫描提取
const scale = [
  { step: '50', cls: 'bg-primary-50' },
  { step: '100', cls: 'bg-primary-100' },
  { step: '200', cls: 'bg-primary-200' },
  { step: '300', cls: 'bg-primary-300' },
  { step: '400', cls: 'bg-primary-400' },
  { step: '500', cls: 'bg-primary-500' },
  { step: '600', cls: 'bg-primary-600' },
  { step: '700', cls: 'bg-primary-700' },
  { step: '800', cls: 'bg-primary-800' },
  { step: '900', cls: 'bg-primary-900' },
]

const brandColor = ref(DEFAULT_BRAND_COLOR)

// 水合前脚本恢复的是 CSS 变量，这里同步回显到取色器与文本
onMounted(() => {
  brandColor.value = getBrandColor()
})

function onPickColor(event: Event) {
  setBrandColor((event.target as HTMLInputElement).value)
}

function onReset() {
  resetBrandColor()
  brandColor.value = DEFAULT_BRAND_COLOR
}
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

    <!-- 品牌色阶展示 -->
    <section class="p-4 border border-line rounded-xl bg-surface space-y-3">
      <h2 class="font-medium">
        <Icon
          name="lucide:palette"
          class="text-primary mr-1 align-text-bottom size-4 inline"
        />
        品牌色阶
        <span class="text-xs text-ink-faint font-normal">primary-50 → 900，由 --brand 经 color-mix 派生</span>
      </h2>
      <div class="grid grid-cols-5 sm:grid-cols-10">
        <div
          v-for="item in scale"
          :key="item.step"
          class="flex flex-col gap-1 items-center"
        >
          <div
            class="border border-line rounded-lg h-10 w-full"
            :class="item.cls"
          />
          <span class="text-[10px] text-ink-faint">
            {{ item.step }}
          </span>
        </div>
      </div>
      <div class="flex flex-wrap gap-2 items-center">
        <span class="text-xs text-white font-medium px-3 py-1 rounded-full bg-primary">
          bg-primary
        </span>
        <span class="text-xs font-medium px-3 py-1 rounded-full bg-primary-hover">
          bg-primary-hover
        </span>
        <span class="text-xs text-primary font-medium px-3 py-1 rounded-full bg-primary-fade">
          bg-primary-fade
        </span>
        <span class="text-xs font-medium px-3 py-1 rounded-full bg-primary/50">
          bg-primary/50
        </span>
      </div>
    </section>

    <!-- 动态品牌色 -->
    <section class="p-4 border border-line rounded-xl bg-surface space-y-3">
      <h2 class="font-medium">
        <Icon
          name="lucide:droplets"
          class="text-primary mr-1 align-text-bottom size-4 inline"
        />
        动态品牌色
      </h2>
      <p class="text-sm text-ink-muted leading-relaxed">
        整条色阶只有一个真相 <code class="text-xs text-primary px-1.5 py-0.5 rounded bg-primary-fade">--brand</code>，
        换一个颜色全部实时重算，选择持久化到 localStorage 并在刷新后恢复。
      </p>
      <div class="flex gap-3 items-center">
        <input
          type="color"
          :value="brandColor"
          class="border border-line rounded-lg bg-subtle size-10 cursor-pointer"
          @input="onPickColor"
        />
        <code class="text-sm text-ink-muted">{{ brandColor }}</code>
        <button
          type="button"
          class="text-xs text-ink-muted px-3 py-1.5 border border-line rounded-full bg-subtle transition-colors hover:bg-hover"
          @click="onReset"
        >
          重置
        </button>
      </div>
    </section>
  </div>
</template>
