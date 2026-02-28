<script setup lang="ts">

const slug = useRoute().params.slug
const { data: post } = await useAsyncData(`blog-${slug}`, () => {
  return queryCollection('blog').path(`/blog/${slug}`).first()
})

// // 获取当前文章
// const { data: post } = await useAsyncData(`post-${slug}`, async () => {
//   const content = useContent();

//   // 获取所有博客文章
//   const allPosts = await content.find();

//   // 过滤出当前文章
//   const p = allPosts.find((item: any) => {
//     // 从路径中提取 slug
//     const itemSlug = item._path.split('/').pop();
//     return itemSlug === slug;
//   });

//   if (!p) {
//     throw createError({ statusCode: 404, statusMessage: "Post not found" });
//   }

//   // 获取上一篇/下一篇
//   const sorted = [...allPosts]
//     .filter((item: any) => item._path.startsWith('/blog/'))
//     .sort(
//       (a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime(),
//     );

//   const index = sorted.findIndex((item: any) => {
//     const itemSlug = item._path.split('/').pop();
//     return itemSlug === slug;
//   });

//   return {
//     ...p,
//     prev: index > 0 ? sorted[index - 1] : null,
//     next: index < sorted.length - 1 ? sorted[index + 1] : null,
//   };
// });

// // 设置 SEO
// useHead({
//   title: post.value?.title,
//   meta: [{ name: "description", content: post.value?.description || "" }],
// });
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-12">
    <article v-if="post" class="prose prose-gray dark:prose-invert max-w-none">
      <header class="mb-10">
        <h1 class="text-3xl font-bold">{{ post.title }}</h1>
        <time class="text-gray-500 dark:text-gray-400">
          {{ new Date(post.date).toLocaleDateString("zh-CN") }}
        </time>
      </header>

      <!-- 渲染 Markdown 内容 -->
      <ContentRenderer :value="post" />

      <!-- 上一篇 / 下一篇 -->
      <!-- <div v-if="post.prev || post.next"
        class="mt-16 pt-8 border-t border-gray-200 dark:border-gray-700 grid grid-cols-1 md:grid-cols-2 gap-6">
        <NuxtLink v-if="post.prev" :to="`/blog/${post.prev._path.split('/').pop()}`"
          class="block p-4 bg-gray-50 dark:bg-gray-800 rounded hover:bg-gray-100 dark:hover:bg-gray-700">
          <span class="text-sm text-gray-500">← 上一篇</span>
          <div class="font-medium mt-1">{{ post.prev.title }}</div>
        </NuxtLink>

        <NuxtLink v-if="post.next" :to="`/blog/${post.next._path.split('/').pop()}`"
          class="block p-4 bg-gray-50 dark:bg-gray-800 rounded hover:bg-gray-100 dark:hover:bg-gray-700 ml-auto md:ml-0 text-right">
          <span class="text-sm text-gray-500">下一篇 →</span>
          <div class="font-medium mt-1">{{ post.next.title }}</div>
        </NuxtLink>
      </div> -->
    </article>

    <div v-else class="text-center py-12">
      <p class="text-gray-600 dark:text-gray-400">Post not found.</p>
      <NuxtLink to="/blog" class="text-blue-600 hover:underline mt-4 inline-block">
        ← Back to Blog
      </NuxtLink>
    </div>
  </div>
</template>
