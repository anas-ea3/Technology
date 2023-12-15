<template>
  <NuxtLink class="blog-card" :to="'/blogs/' + blog.slug">
    <div class="blog-card-banner border rounded-md border-gray-200">
      <img
        :src="blog.icon"
        :alt="blog.title"
        class="w-full h-full object-contain rounded-lg"
      />
    </div>

    <h1 class="font-medium mb-4 text-lg cursor-pointer hover:text-primary">
      {{ blog.title }}
    </h1>

    <p class="text-gray-500 leading-7">
      {{ blog.desc }}
    </p>
  </NuxtLink>
</template>

<script>
import Vue from 'vue'

export default Vue.extend({
  props: {
    blog: {
      type: Object,
      default: () => ({}),
    },
  },
})
</script>

<style lang="postcss">
.blog-card {
  width: 100%;
  height: 100%;
  border-radius: 10px;
}

.blog-card-banner {
  width: 100%;
  height: 250px;
  overflow: hidden;
  @apply mb-4;
}

.blog-card p {
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
</style>
