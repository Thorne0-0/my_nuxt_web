<script setup>
const route = useRoute();
const { data: post } = await useFetch(`/api/posts/${route.params.slug}`);
</script>

<template>
  <div class="container">
    <article>
      <h1>{{ post.title }}</h1>
      <ContentRenderer :value="{ body: post.content }" />
    </article>
  </div>
</template>
