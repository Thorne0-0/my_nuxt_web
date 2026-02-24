import { defineContentConfig } from '@nuxt/content'

export default defineContentConfig({
  // 👇 完全禁用数据库和高级功能（避免 better-sqlite3 和 schema 问题）
  experimental: {
    cacheContents: false,
    clientDB: false,
    search: false,        // 禁用搜索
    typesense: false      // 禁用外部搜索
  },

  // 👇 明确关闭 schema 生成（关键！）
  documentDriven: false,
  highlight: false,

  // 可选：定义默认行为
  navigation: {
    fields: ['title', 'description']
  }
})