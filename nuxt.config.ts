// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/icon',
    '@nuxtjs/color-mode',
    '@unocss/nuxt',
    '@vueuse/nuxt',
  ],
  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  devtools: { enabled: true },
  app: {
    head: {
      script: [
        // 水合前恢复持久化的品牌色，避免刷新时闪一下默认蓝
        {
          innerHTML: `try{var b=localStorage.getItem('app-brand-color');if(/^#[0-9a-f]{6}$/i.test(b||'')){document.documentElement.style.setProperty('--brand',b)}}catch(e){}`,
          tagPosition: 'headStart',
        },
      ],
    },
  },
  css: ['~/assets/main.css'],
  compatibilityDate: '2025-07-15',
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
