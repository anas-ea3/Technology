<template>
  <div class="blog-card">
    <div class="blog-card-banner">
      <img :src="blog.icon" alt="" class="w-full h-full object-cover rounded-lg" />
    </div>

    <h1 class="font-medium mb-4 text-lg cursor-pointer hover:text-primary">
      Revolutionizing the Workplace: How RadixHR's Automation is Changing the HR
      Game
    </h1>

    <p class="text-gray-500 leading-7">
      In today's rapidly evolving business landscape, where efficiency and
      agility are more than just buzzwords, the transformation of Human
      Resources through SaaS (Software as a Service) platforms is not just a
      trend, it's a revolution. Enter RadixHR, a modern,
    </p>
  </div>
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
