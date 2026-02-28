<script setup>
const { data: posts, error, pending } = await useFetch("/api/posts");
console.log("Posts data:", posts);
console.log("Error:", error);
console.log("Pending:", pending);
</script>

<template>
  <div>
    <div class="container">
      <h1>我的 Nuxt 博客</h1>
      <div class="flex flex-col gap-12">
        <div class="flex gap-6 flex-wrap">
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-primary hover:bg-primary-emphasis text-primary-contrast font-medium flex-auto transition-colors"
          >
            primary
          </div>
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-highlight hover:bg-highlight-emphasis font-medium flex-auto transition-colors"
          >
            highlight
          </div>
          <div
            class="rounded-border p-4 border border-surface flex items-center justify-center text-muted-color hover:text-color hover:bg-emphasis font-medium flex-auto transition-colors"
          >
            box
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-12">
        <div class="flex gap-6 flex-wrap">
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-primary hover:bg-primary-emphasis text-primary-contrast font-medium flex-auto transition-colors"
          >
            primary
          </div>
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-highlight hover:bg-highlight-emphasis font-medium flex-auto transition-colors"
          >
            highlight
          </div>
          <div
            class="rounded-border p-4 border border-surface flex items-center justify-center text-muted-color hover:text-color hover:bg-emphasis font-medium flex-auto transition-colors"
          >
            box
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-12">
        <div class="flex gap-6 flex-wrap">
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-primary hover:bg-primary-emphasis text-primary-contrast font-medium flex-auto transition-colors"
          >
            primary
          </div>
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-highlight hover:bg-highlight-emphasis font-medium flex-auto transition-colors"
          >
            highlight
          </div>
          <div
            class="rounded-border p-4 border border-surface flex items-center justify-center text-muted-color hover:text-color hover:bg-emphasis font-medium flex-auto transition-colors"
          >
            box
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-12">
        <div class="flex gap-6 flex-wrap">
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-primary hover:bg-primary-emphasis text-primary-contrast font-medium flex-auto transition-colors"
          >
            primary
          </div>
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-highlight hover:bg-highlight-emphasis font-medium flex-auto transition-colors"
          >
            highlight
          </div>
          <div
            class="rounded-border p-4 border border-surface flex items-center justify-center text-muted-color hover:text-color hover:bg-emphasis font-medium flex-auto transition-colors"
          >
            box
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-12">
        <div class="flex gap-6 flex-wrap">
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-primary hover:bg-primary-emphasis text-primary-contrast font-medium flex-auto transition-colors"
          >
            primary
          </div>
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-highlight hover:bg-highlight-emphasis font-medium flex-auto transition-colors"
          >
            highlight
          </div>
          <div
            class="rounded-border p-4 border border-surface flex items-center justify-center text-muted-color hover:text-color hover:bg-emphasis font-medium flex-auto transition-colors"
          >
            box
          </div>
        </div>
      </div>
      <div class="flex flex-col gap-12">
        <div class="flex gap-6 flex-wrap">
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-primary hover:bg-primary-emphasis text-primary-contrast font-medium flex-auto transition-colors"
          >
            primary
          </div>
          <div
            class="rounded-border p-4 border border-transparent flex items-center justify-center bg-highlight hover:bg-highlight-emphasis font-medium flex-auto transition-colors"
          >
            highlight
          </div>
          <div
            class="rounded-border p-4 border border-surface flex items-center justify-center text-muted-color hover:text-color hover:bg-emphasis font-medium flex-auto transition-colors"
          >
            box
          </div>
        </div>
      </div>

      <h1 class="text-3xl font-bold underline">Hello world!</h1>
      <Button class="!text-yellow-500" label="Verify" />
      <div v-if="pending">加载中...</div>
      <div v-else-if="error">
        <p>错误: {{ error.message }}</p>
      </div>
      <ul v-else-if="posts && posts.length > 0">
        <li v-for="post in posts" :key="post.id">
          <NuxtLink :to="`/blog/${post.slug}`">
            <h2>{{ post.title }}</h2>
            <p>{{ post.excerpt }}</p>
          </NuxtLink>
        </li>
      </ul>
      <div v-else>暂无文章</div>
    </div>
    <!-- <NuxtRouteAnnouncer /> -->

    <!-- 
    <NuxtWelcome /> -->
    <!-- <NuxtPage /> -->
  </div>
</template>
