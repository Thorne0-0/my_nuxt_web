import { db } from '~~/server/database'
import { comments } from '~~/server/database/schema'
import { eq, desc } from 'drizzle-orm'

export default defineEventHandler(async (event) => {
  const { postId, author, email, content } = await readBody(event)

  if (!postId || !author || !content) {
    throw createError({ statusCode: 400, statusMessage: 'Missing fields' })
  }

  // 1. 先插入数据
  await db.insert(comments).values({ postId, author, email, content })

  // 2. 再查询刚刚插入的评论（按时间倒序取最新一条）
  const newComment = await db
    .select()
    .from(comments)
    .where(eq(comments.postId, postId))
    .orderBy(desc(comments.createdAt))
    .limit(1)
    .then(rows => rows[0])

  if (!newComment) {
    throw createError({ statusCode: 500, statusMessage: 'Failed to retrieve comment' })
  }

  return newComment
})