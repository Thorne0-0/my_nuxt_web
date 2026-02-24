<script setup>

  const { data: posts, error, pending } = await useFetch('/api/posts')
  console.log('Posts data:', posts)
  console.log('Error:', error)
  console.log('Pending:', pending)

</script>

<template>
  <div>
    <div class="container">
    <h1>我的aaa</h1>
    <Button  label="Verify" />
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
