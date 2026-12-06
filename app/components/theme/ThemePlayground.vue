<script lang="ts" setup>
// 静态语义 Token 体验区：类名与 README「颜色类名速查」一一对应
const textLevels = [
  { cls: 'text-ink', label: '主要文字' },
  { cls: 'text-ink-muted', label: '次要文字' },
  { cls: 'text-ink-faint', label: '弱化文字' },
  { cls: 'text-ink-disabled', label: '禁用文字' },
]

const borderTokens = [
  { cls: 'border-line', name: '细弱分割 / 默认边框' },
  { cls: 'border-line-strong', name: '加重边框，如输入框' },
]

const bgTokens = [
  { cls: 'bg-page', name: '页面底色', desc: '最外层画布，滚动回弹也不露底' },
  { cls: 'bg-surface', name: '卡片表面', desc: '卡片、浮层等承载内容的表面' },
  { cls: 'bg-subtle', name: '次级背景', desc: '卡片内嵌区域，与表面拉开层次' },
  { cls: 'bg-hover', name: '悬停背景', desc: '按钮、列表项的交互悬停态' },
]
</script>

<template>
  <section class="space-y-4">
    <div class="flex items-baseline gap-3">
      <h2 class="text-lg font-semibold">
        颜色体验
      </h2>
      <span class="text-sm text-ink-muted">
        静态语义 Token，明暗主题自动换值
      </span>
    </div>

    <div class="grid gap-4 md:grid-cols-2">
      <div class="border border-line rounded-xl bg-surface p-5 space-y-4">
        <div>
          <h3 class="text-ink font-medium">
            文字颜色
          </h3>
          <p class="mt-0.5 text-xs text-ink-faint">
            四级灰度，按信息层级选用
          </p>
        </div>
        <div class="space-y-3">
          <div
            v-for="t in textLevels"
            :key="t.cls"
            class="flex items-center justify-between gap-3 border-line rounded-lg bg-subtle px-3.5 py-2.5"
          >
            <span
              :class="t.cls"
              class="text-sm"
            >
              {{ t.label }}
            </span>
            <code class="shrink-0 text-xs text-ink-faint">
              {{ t.cls }}
            </code>
          </div>
        </div>
      </div>

      <div class="border border-line rounded-xl bg-surface p-5 space-y-4">
        <div>
          <h3 class="text-ink font-medium">
            背景颜色
          </h3>
          <p class="mt-0.5 text-xs text-ink-faint">
            四层背景，从画布到交互态
          </p>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <div
            v-for="b in bgTokens"
            :key="b.cls"
            class="border border-line rounded-lg p-3 space-y-1"
            :class="[b.cls]"
          >
            <p class="text-xs text-ink font-medium">
              {{ b.name }}
            </p>
            <code class="block text-[11px] text-ink-faint">
              {{ b.cls }}
            </code>
            <p class="text-[11px] text-ink-muted leading-snug">
              {{ b.desc }}
            </p>
          </div>
        </div>
        <p class="text-[11px] text-ink-faint">
          注：page 与 surface 浅色下同为白色，深色下才拉开差异；hover 仅用于交互态。
        </p>
      </div>

      <div class="border border-line rounded-xl bg-surface p-5 md:col-span-2 space-y-4">
        <div>
          <h3 class="text-ink font-medium">
            边框与遮罩
          </h3>
          <p class="mt-0.5 text-xs text-ink-faint">
            line-strong 加重边框，overlay 压暗底层内容
          </p>
        </div>
        <div class="grid gap-4 sm:grid-cols-2">
          <div class="space-y-2.5">
            <div
              v-for="b in borderTokens"
              :key="b.cls"
              class="flex items-center justify-between gap-3 border rounded-lg bg-subtle px-3.5 py-2.5"
              :class="b.cls"
            >
              <span class="text-sm text-ink">{{ b.name }}</span>
              <code class="shrink-0 text-xs text-ink-faint">{{ b.cls }}</code>
            </div>
          </div>
          <div class="space-y-1.5">
            <div class="relative overflow-hidden border border-line rounded-lg">
              <div class="bg-subtle p-3.5 space-y-1">
                <p class="text-xs text-ink font-medium">
                  底层内容
                </p>
                <p class="text-[11px] text-ink-muted">
                  模拟被弹窗盖住的页面
                </p>
              </div>
              <div class="absolute inset-0 bg-overlay" />
            </div>
            <p class="text-[11px] text-ink-muted">
              overlay · 弹窗 / 抽屉遮罩，<code class="text-ink-faint">bg-overlay</code>
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
