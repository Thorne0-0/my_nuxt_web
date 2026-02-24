// server/database/schema.ts
import { mysqlTable, varchar, text, datetime, int, boolean } from 'drizzle-orm/mysql-core'
import { sql } from 'drizzle-orm'

export const posts = mysqlTable('posts', {
  id: int('id').primaryKey().autoincrement(),
  title: varchar('title', { length: 255 }).notNull(),
  slug: varchar('slug', { length: 255 }).notNull().unique(),
  content: text('content').notNull(), // Markdown 内容
  excerpt: varchar('excerpt', { length: 500 }),
  published: boolean('published').default(true),
  createdAt: datetime('created_at').default(sql`NOW()`),
  updatedAt: datetime('updated_at').$onUpdate(() => sql`NOW()`)
})

export const comments = mysqlTable('comments', {
  id: int('id').primaryKey().autoincrement(),
  postId: int('post_id')
    .notNull()
    .references(() => posts.id, { onDelete: 'cascade' }),
  author: varchar('author', { length: 100 }).notNull(),
  email: varchar('email', { length: 255 }),
  content: text('content').notNull(),
  approved: boolean('approved').default(false), // 手动审核
  createdAt: datetime('created_at').default(sql`NOW()`)
})