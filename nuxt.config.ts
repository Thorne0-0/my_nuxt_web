// https://nuxt.com/docs/api/configuration/nuxt-config
import Aura from '@primeuix/themes/aura';

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['./app/assets/css/main.css'],
  modules: [
    '@nuxt/content',
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxt/hints',
    '@nuxt/test-utils',
    '@primevue/nuxt-module'
  ],
  ui:{
    fonts: false
  },
  primevue: {
        options: {
            theme: {
                preset: Aura
            }
        }
    }

})