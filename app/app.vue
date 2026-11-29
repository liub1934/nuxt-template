<script setup lang="ts">
import { createBrandRestoreCallback } from '~/composables/brand'

// 在 Vue 水合前同步恢复品牌色，避免首屏闪现默认蓝
onPrehydrate(createBrandRestoreCallback())
</script>

<template>
  <NuxtLayout>
    <NuxtPage :keepalive="{ max: 5 }" />
  </NuxtLayout>
</template>
