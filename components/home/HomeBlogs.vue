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
import PayrollBlog from '~/assets/images/radixhr-revolutionizing-hr-management.jpg'
import AttendanceBlog from '~/assets/images/radixhr-advanced-workforce-management-solutions.png'
import LeaveBlog from '~/assets/images/modern-leave-management-radixhr-solutions.png'

export default {
  components: {
    BlogCard,
  },

  data() {
    return {
      blogs: [
        {
          icon: LeaveBlog,
          slug: 'modern-leave-management-radixhr-solutions',
          title:
            'Streamlining Leave Processes: A Deep Dive into Advanced Leave Management Solutions',
          desc: ' Your employees need to go on leave, what happens next? A leave management system is designed to make the answer to this question clear, easy and actionable. But, many organizations still struggle with a high volume of leave requests and complex approval processes. Here',
        },
        {
          icon: AttendanceBlog,
          slug: 'radixhr-advanced-workforce-management-solutions',
          title:
            'Revolutionizing workforce management: The power of advanced time & attendance solutions ',
          desc: "The integration of advanced technology in time and attendance systems has revolutionized workforce management. This article explores how RadixHR's cutting-edge time and attendance solutions can transform your business operations, offering real-time tracking, flexible attendance marking, customizable policies, seamless payroll integration, comprehensive reporting, and versatile device integration.",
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
