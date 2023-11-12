<template>
  <div class="home-blogs page-section relative">
    <div class="container m-auto">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-semibold">
          What's Fresh in the
          <span class="text-primary">RadixHR</span> World
        </h1>

        <NuxtLink to="/blogs" class="text-primary"> View All </NuxtLink>
      </div>

      <div class="flex items-center mt-5 flex-wrap">
        <div
          class="w-full md:w-1/3 md:h-[400px] mb-5 md:mb-0 pr-5"
          v-for="item in blogs"
          :key="item"
        >
          <BlogCard :blog="item" />
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import BlogCard from '~/components/BlogCard.vue'

export default {
  components: {
    BlogCard,
  },

  data() {
    return {
      blogs: [
        {
          icon: 'https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        },
        {
          icon: 'https://images.pexels.com/photos/3153207/pexels-photo-3153207.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        },
        {
          icon: 'https://images.pexels.com/photos/1181403/pexels-photo-1181403.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
        },
      ],
    }
  },
}
</script>
