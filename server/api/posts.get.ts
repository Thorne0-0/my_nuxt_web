import { db } from '~~/server/database'
import { posts } from '~~/server/database/schema'
import { eq } from 'drizzle-orm'

export default defineEventHandler(async () => {
  return await db
    .select({
      id: posts.id,
      title: posts.title,
      slug: posts.slug,
      excerpt: posts.excerpt,
      createdAt: posts.createdAt
    })
    .from(posts)
    .where(eq(posts.published, true))
    .orderBy(posts.createdAt)
})