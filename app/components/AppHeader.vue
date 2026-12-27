<script lang="ts" setup>
const brand = {
  name: 'Nuxt Template',
  tagline: '动态主题系统',
  repo: 'https://github.com/liub1934/nuxt-template',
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
      </div>
      <div class="flex shrink-0 items-center gap-3">
        <span class="hidden text-sm text-ink-muted sm:inline">{{ brand.tagline }}</span>
        <a
          :href="brand.repo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub 仓库"
          class="flex-center shrink-0 text-ink-muted transition-colors hover:text-ink"
        >
          <Icon
            name="lucide:github"
            class="size-5"
          />
        </a>
        <ThemeToggle />
      </div>
    </div>
  </header>
</template>
