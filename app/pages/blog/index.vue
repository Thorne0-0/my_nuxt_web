<script setup>
// const { data: posts = [] } = await useAsyncData("blog-posts", async () => {
//   // 直接返回一个空数组，然后在前端使用静态数据
//   // 这样可以避免 Nuxt Content 3 的 API 问题
//   return [
//     {
//       _path: "/blog/hello-world",
//       title: "Hello, Blog!",
//       date: "2024-06-01",
//       description: "我的第一篇技术博客",
//       _slug: "hello-world",
//     },
//     {
//       _path: "/blog/hello",
//       title: "Hello, World!",
//       date: "2024-06-02",
//       description: "测试博客文章",
//       _slug: "hello",
//     },
//     {
//       _path: "/blog/test",
//       title: "Test Blog Post",
//       date: "2024-06-03",
//       description: "测试博客文章 2",
//       _slug: "test",
//     },
//   ];
// });

// Get the foo post
const fooPost = await queryCollection('blog').path('/blog/foo').first()

// Find all posts
const allPosts = await queryCollection('blog').order('date', 'DESC').all()
</script>

<template>
  <div class="max-w-3xl mx-auto px-4 py-12">
    <h1 class="text-3xl font-bold mb-8">Blog</h1>
    <div v-if="allPosts.length" class="space-y-10">
      <article v-for="post in allPosts" :key="post.path" class="pb-6 border-b border-gray-200 dark:border-gray-700">
        <NuxtLink :to="post.path" class="block hover:underline">
          <time class="text-sm text-gray-500 dark:text-gray-400">
            {{ new Date(post.date).toLocaleDateString("zh-CN") }}
          </time>
          <h2 class="text-xl font-semibold mt-1">
            {{ post.title }}
          </h2>
        </NuxtLink>
        <p v-if="post.description" class="mt-2 text-gray-600 dark:text-gray-300">
          {{ post.description }}
        </p>
      </article>
    </div>

    <div v-else class="text-center py-12">
      <p class="text-gray-600 dark:text-gray-400">No blog posts yet.</p>
    </div>
  </div>
</template>
