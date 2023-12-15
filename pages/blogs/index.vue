<template>
  <div class="my-10 md:my-0">
    <div class="container m-auto px-5">
      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-5 h-[500px] place-items-center"
      >
        <div class="md:px-10">
          <h2 class="text-primary text-sm">Blogs</h2>
          <h1 class="text-2xl font-semibold">
            Discover Expertise: RadixHR's Informative Blog Repository
          </h1>
          <p class="mt-2 text-gray-500 text-sm leading-6">
            RadixHR's blog repository is a treasure trove of information,
            offering valuable insights into the latest HR trends, best
            practices, and industry news. Explore our blog to discover expertise
            and stay up-to-date with the latest HR developments.
          </p>
        </div>
        <div>
          <div class="w-full md:w-[400px] lg:w-[600px]">
            <img
              src="../../assets/images/blog-banner.jpg"
              alt="Blog Banner"
              class="w-full h-full"
            />
          </div>
        </div>
      </div>
      <div class="mb-20">
        <h1 class="font-semibold text-xl">Recent blog posts</h1>
        <div class="grid grid-cols-1 md:grid-cols-4 gap-5 mt-5">
          <div class="w-full" v-for="item in blogs" :key="item">
            <BlogCard :blog="item" />
          </div>
        </div>
      </div>
    </div>

    <div class="page-section bg-primary">
      <div class="container mx-auto">
        <div
          class="max-w-[800px] m-auto justify-center flex flex-col items-center"
        >
          <h1
            class="text-center text-white text-3xl font-semibold max-w-[500px] m-auto"
          >
            Ready to embark on the RadixHR journey for free? Initiate your
            no-cost trial now
          </h1>

          <NuxtLink to="/contact">
            <button class="btn bg-white text-primary mt-8">
              Start Free Trial
            </button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import Vue from 'vue'
import BlogCard from '~/components/BlogCard.vue'
import PayrollBlog from '~/assets/images/radixhr-revolutionizing-hr-management.jpg'
import AttendanceBlog from '~/assets/images/radixhr-advanced-workforce-management-solutions.png'
import HRBlog from '~/assets/images/revolutionizing-workplace-radixhr-hr-automation.jpg'
import LeaveBlog from '~/assets/images/modern-leave-management-radixhr-solutions.png'

export default Vue.extend({
  layout: 'IndexLayout',
  components: {
    BlogCard,
  },
  head: {
    title: "Discover Expertise: RadixHR's Informative Blog Repository",
    meta: [
      {
        hid: 'description',
        name: 'description',
        content:
          "Delve into a wealth of HR insights curated for UAE businesses in RadixHR's diverse blog collection. Explore topics tailored for the UAE workforce, from leave management to HR strategies, empowering your organization with valuable knowledge and industry expertise",
      },
      {
        name: 'keywords',
        content:
          'HR insights UAE, UAE business blogs, HR strategies Dubai, Employee management Abu Dhabi, UAE workplace trends, HR articles UAE, Dubai HR resources, Human resources blogs UAE, Abu Dhabi workforce insights, UAE HR knowledge',
      },
      {
        name: 'canonical',
        content: 'https://radixhr.com/blogs',
      },
      {
        name: 'og:title',
        content: 'Discover Expertise: RadixHR’s Informative Blog Repository',
      },
      {
        name: 'og:description',
        content:
          "Delve into a wealth of HR insights curated for UAE businesses in RadixHR's diverse blog collection. Explore topics tailored for the UAE workforce, from leave management to HR strategies, empowering your organization with valuable knowledge and industry expertise",
      },
      {
        name: 'og:url',
        content: 'https://radixhr.com/blogs',
      },
      {
        name: 'og:image',
        content:
          'https://radixhr.com/_nuxt/img/modern-leave-management-radixhr-solutions.f5088db.png',
      },
      {
        name: 'twitter:title',
        content: 'Discover Expertise: RadixHR’s Informative Blog Repository',
      },
      {
        name: 'twitter:description',
        content:
          "Delve into a wealth of HR insights curated for UAE businesses in RadixHR's diverse blog collection. Explore topics tailored for the UAE workforce, from leave management to HR strategies, empowering your organization with valuable knowledge and industry expertise",
      },
      {
        name: 'twitter:url',
        content:
          'https://radixhr.com/blogs/modern-leave-management-radixhr-solutions',
      },
      {
        name: 'twitter:image',
        content:
          'https://radixhr.com/_nuxt/img/modern-leave-management-radixhr-solutions.f5088db.png',
      },
      {
        name: 'twitter:card',
        content: 'summary_large_image',
      },
    ],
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
        {
          icon: HRBlog,
          slug: 'revolutionizing-workplace-radixhr-hr-automation',
          title:
            "Revolutionizing HR Management: RadixHR's Automation Reshaping Workplaces",
          desc: "In today's rapidly evolving business landscape, where efficiency and agility are more than just buzzwords, the transformation of Human  Resources through SaaS (Software as a Service)",
        },
      ],
    }
  },
})
</script>
