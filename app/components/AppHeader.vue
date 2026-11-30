<script lang="ts" setup>
const brand = {
  name: 'Theme Studio',
  tagline: '动态主题系统',
  version: 'v1.0',
}
</script>

<template>
  <header class="border-b border-line bg-page/90 top-0 sticky z-10 backdrop-blur-sm">
    <div class="mx-auto px-5 flex gap-4 h-14 max-w-5xl items-center justify-between">
      <div class="flex gap-2.5 min-w-0 items-center">
        <span class="text-white rounded-lg bg-primary flex-center shrink-0 size-8">
          <Icon
            name="lucide:palette"
            class="size-4.5"
          />
        </span>
        <span class="text-sm font-semibold truncate">{{ brand.name }}</span>
        <span class="text-[11px] text-ink-faint px-1.5 py-0.5 border border-line rounded-full hidden sm:inline">
          {{ brand.version }}
        </span>
      </div>
      <div class="flex shrink-0 gap-3 items-center">
        <span class="text-sm text-ink-muted hidden sm:inline">{{ brand.tagline }}</span>
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>
