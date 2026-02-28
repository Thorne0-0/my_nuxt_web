// https://nuxt.com/docs/api/configuration/nuxt-config
import Aura from "@primeuix/themes/aura";

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["./app/assets/css/main.css"],
  modules: [
    "@nuxt/content",
    "@nuxt/ui",
    "@nuxt/image",
    "@nuxt/eslint",
    "@nuxt/hints",
    "@nuxt/test-utils",
    "@primevue/nuxt-module",
  ],
  app: {
    head: {
      // 基础 SEO
      meta: [
        { name: "viewport", content: "width=device-width, initial-scale=1" },
      ],
    },
  },
  ui: {
    fonts: false,
  },
  primevue: {
    options: {
      theme: {
        preset: Aura,
      },
    },
  },
});
