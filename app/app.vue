<script setup lang="ts">
// SSR 内联恢复脚本：水合前写回已存颜色，避免首屏闪烁
const { theme } = useAppConfig()

useHead({
  htmlAttrs: { lang: 'zh-CN' },
  titleTemplate: title => (title
    ? `${title} · Nuxt Template`
    : 'Nuxt Template'),
  meta: [
    { name: 'description', content: '动态主题系统：一套基色驱动整个界面，50–950 色阶实时重算，明暗双主题与本地持久化。' },
    { property: 'og:title', content: 'Nuxt Template' },
    { property: 'og:description', content: '动态主题系统：一套基色驱动整个界面，50–950 色阶实时重算。' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary' },
  ],
  script: [
    {
      innerHTML: createThemeRestoreScript(theme),
      tagPosition: 'bodyClose',
      tagPriority: 'critical',
    },
  ],
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage :keepalive="{ max: 5 }" />
  </NuxtLayout>
</template>
