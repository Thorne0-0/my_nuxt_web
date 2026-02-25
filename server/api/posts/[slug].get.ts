import { db } from "~~/server/database";
import { posts } from "~~/server/database/schema";
import { eq } from "drizzle-orm";

export default defineEventHandler(async (event) => {
  const slug = event.context.params?.slug;
  if (!slug)
    throw createError({ statusCode: 400, statusMessage: "Slug required" });

  // ✅ 正确：用 .limit(1) 并解构
  const [post] = await db
    .select()
    .from(posts)
    .where(eq(posts.slug, slug))
    .limit(1);

  if (!post)
    throw createError({ statusCode: 404, statusMessage: "Post not found" });
  return post;
});
