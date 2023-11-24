<template>
  <div class="home-blogs page-section relative">
    <div class="container m-auto">
      <div class="flex items-center justify-between">
        <h1 class="text-2xl font-semibold">
          What's Fresh in the
          <span class="text-primary">RadixHR</span> World
        </h1>

        <!-- <NuxtLink to="/blogs" class="text-primary"> View All </NuxtLink> -->
      </div>

      <div class="flex items-center mt-5 flex-wrap">
        <div
          class="w-full md:w-1/3 md:h-[400px] mb-5 md:mb-0 pr-10"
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
import BlogIcon from '~/assets/images/revolutionizing-workplace-radixhr-hr-automation.jpg'
import PayrollBlog from '~/assets/images/radixhr-revolutionizing-hr-management.jpg'

export default {
  components: {
    BlogCard,
  },

  data() {
    return {
      blogs: [
        {
          icon: BlogIcon,
          slug: 'revolutionizing-workplace-radixhr-hr-automation',
          title:
            "Revolutionizing the Workplace: How RadixHR's Automation is Changing the HR Game",
          desc: "In today's rapidly evolving business landscape, where efficiency and agility are more than just buzzwords, the transformation of Human Resources through SaaS (Software as a Service) platforms is not just a trend, it's a revolution. Enter RadixHR, a modern, all-in-one HR and people management solution that is redefining how organizations handle their most valuable asset - their people.",
        },
        {
          icon: PayrollBlog,
          slug: 'radixhr-revolutionizing-hr-management',
          title:
            'Revolutionizing Business Efficiency: The RadixHR Approach to People Process Management',
          desc: 'Revolutionizing the landscape of human resource management, RadixHR emerges as a beacon of innovation and efficiency, redefining the integration of technology and strategic HR practices for the modern business era.',
        },
      ],
    }
  },
}
</script>
