import type { NuxtPage } from 'nuxt/schema'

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
          innerHTML: `try{var b=localStorage.getItem('app-brand-color');if(b){document.documentElement.style.setProperty('--brand',b)}}catch(e){}`,
          tagPosition: 'headStart',
        },
      ],
    },
  },
  css: ['~/assets/main.css'],
  compatibilityDate: '2025-07-15',
  hooks: {
    'pages:extend': function (pages) {
      function removePagesMatching(pattern: RegExp, pages: NuxtPage[] = []) {
        const pagesToRemove: NuxtPage[] = []
        for (const page of pages) {
          if (page.file?.match(pattern)) {
            pagesToRemove.push(page)
          }
          else {
            removePagesMatching(pattern, page.children)
          }
        }
        for (const page of pagesToRemove) {
          pages.splice(pages.indexOf(page), 1)
        }
      }
      removePagesMatching(/\/(components|modules)\//, pages)
    },
  },
  eslint: {
    config: {
      standalone: false,
      nuxt: {
        sortConfigKeys: true,
      },
    },
  },
  icon: {
    customCollections: [
      { prefix: 'local', dir: './app/assets/icons' },
    ],
    serverBundle: {
      collections: ['lucide'],
    },
  },
})
