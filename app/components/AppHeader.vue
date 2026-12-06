<script lang="ts" setup>
const brand = {
  name: 'Nuxt Template',
  tagline: '动态主题系统',
  version: 'v1.0',
}
</script>

<template>
  <header class="sticky top-0 z-10 border-b border-line bg-page/90 backdrop-blur-sm">
    <div class="mx-auto h-14 max-w-5xl flex items-center justify-between gap-4 px-5">
      <div class="min-w-0 flex items-center gap-2.5">
        <span class="size-8 flex-center shrink-0 rounded-lg bg-primary text-on-primary">
          <Icon
            name="lucide:palette"
            class="size-4.5"
          />
        </span>
        <span class="truncate text-sm font-semibold">{{ brand.name }}</span>
        <span class="hidden border border-line rounded-full px-1.5 py-0.5 text-[11px] text-ink-muted sm:inline">
          {{ brand.version }}
        </span>
      </div>
      <div class="flex shrink-0 items-center gap-3">
        <span class="hidden text-sm text-ink-muted sm:inline">{{ brand.tagline }}</span>
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>
