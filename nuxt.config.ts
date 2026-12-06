// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxtjs/color-mode',
    '@unocss/nuxt',
  ],
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  devtools: { enabled: true },
  // UnoCSS 默认不带 CSS reset，需显式引入（border-style/margin/button 重置）
  css: ['@unocss/reset/tailwind.css', '~/assets/main.css'],
  // 主题偏好存 cookie 而非 localStorage：服务端渲染时能读到偏好，
  // 切换按钮的选中态从 SSR 首帧就正确，刷新不再等水合后才"弹出"
  colorMode: {
    storage: 'cookie',
  },
  compatibilityDate: '2026-11-28',
  eslint: {
    config: {
      standalone: false,
      nuxt: {
        sortConfigKeys: true,
      },
    },
  },
  icon: {
    serverBundle: {
      collections: ['lucide'],
    },
  },
})
