<script setup lang="ts">
// 在 Vue 水合前同步恢复品牌色，避免首屏闪现默认蓝
onPrehydrate(createPrimaryRestoreCallback())
</script>

<template>
  <NuxtLayout>
    <NuxtPage :keepalive="{ max: 5 }" />
  </NuxtLayout>
</template>
