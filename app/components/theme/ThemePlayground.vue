<script lang="ts" setup>
// 静态语义 Token 体验区（对应 README「颜色类名速查」）：
// 文字三级色 ink / ink-muted / ink-faint + 背景四件套 page / surface / subtle / hover
// 明暗主题下整套自动换值，无需 dark: 变体

// 文字三级色示例：同一句话三种层级
const textLevels = [
  { cls: 'text-ink', label: '主要文字', sample: '订单已发货，预计明日送达' },
  { cls: 'text-ink-muted', label: '次要文字', sample: '订单已发货，预计明日送达' },
  { cls: 'text-ink-faint', label: '弱化文字', sample: '订单已发货，预计明日送达' },
]

// 背景四件套：各自的角色说明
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
      <!-- 文字颜色 -->
      <div class="border border-line rounded-xl bg-surface p-5 space-y-4">
        <div>
          <h3 class="text-ink font-medium">
            文字颜色
          </h3>
          <p class="mt-0.5 text-xs text-ink-faint">
            三级灰度，按信息层级选用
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
              {{ t.label }} · {{ t.sample }}
            </span>
            <code class="shrink-0 text-xs text-ink-faint">
              {{ t.cls }}
            </code>
          </div>
        </div>
      </div>

      <!-- 背景颜色 -->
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
    </div>
  </section>
</template>
