<script setup lang="ts">
// 水合前同步恢复所有动态色，避免首屏闪现默认值。
// 脚本在 SSR 阶段由 useHead 内联；配置经 useAppConfig 取得，与取色器同源。
const { theme } = useAppConfig()

useHead({
  htmlAttrs: { lang: 'zh-CN' },
  titleTemplate: title => (title
    ? `${title} · Theme Studio`
    : 'Theme Studio'),
  meta: [
    { name: 'description', content: '动态主题系统：一套基色驱动整个界面，50–900 色阶实时重算，明暗双主题与本地持久化。' },
    { property: 'og:title', content: 'Theme Studio' },
    { property: 'og:description', content: '动态主题系统：一套基色驱动整个界面，50–900 色阶实时重算。' },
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
