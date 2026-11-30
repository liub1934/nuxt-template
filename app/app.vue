<script setup lang="ts">
// 水合前同步恢复所有动态色，避免首屏闪现默认值。
// 脚本在 SSR 阶段由 useHead 内联；配置经 useAppConfig 取得，与取色器同源。
const { theme } = useAppConfig()

useHead({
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
