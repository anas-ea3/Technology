<template>
  <div class="my-10 md:my-0">
    <div class="container m-auto px-5">
      <div
        class="grid grid-cols-1 md:grid-cols-2 gap-5 h-[500px] place-items-center"
      >
        <div class="md:px-10">
          <h2 class="text-primary text-sm">Blogs</h2>
          <h1 class="text-2xl font-semibold">
            Discover expertise: RadixHR's informative blog repository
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
  head() {
    return {
      title: "Discover expertise: RadixHR's informative blog repository",
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            "Delve into a wealth of HR insights curated for UAE businesses in RadixHR's diverse blog collection. Explore topics tailored for the UAE workforce, from leave management to HR strategies, empowering your organization with valuable knowledge and industry expertise",
        },
        {
          hid: 'keywords',
          name: 'keywords',
          content:
            'HR insights UAE, UAE business blogs, HR strategies Dubai, Employee management Abu Dhabi, UAE workplace trends, HR articles UAE, Dubai HR resources, Human resources blogs UAE, Abu Dhabi workforce insights, UAE HR knowledge',
        },
        {
          rel: 'canonical',
          href: 'https://radixhr.com/blogs',
        },
        {
          hid: 'og:title',
          property: 'og:title',
          content: 'Discover Expertise: RadixHR’s Informative Blog Repository',
        },
        {
          hid: 'og:description',
          property: 'og:description',
          content:
            "Delve into a wealth of HR insights curated for UAE businesses in RadixHR's diverse blog collection. Explore topics tailored for the UAE workforce, from leave management to HR strategies, empowering your organization with valuable knowledge and industry expertise",
        },
        {
          hid: 'og:url',
          property: 'og:url',
          content: 'https://radixhr.com/blogs',
        },
        {
          hid: 'og:image',
          property: 'og:image',
          content: 'https://radixhr.com/_nuxt/img/blog-banner.d91898c.jpg',
        },
        {
          hid: 'twitter:title',
          name: 'twitter:title',
          content: 'Discover Expertise: RadixHR’s Informative Blog Repository',
        },
        {
          hid: 'twitter:description',
          name: 'twitter:description',
          content:
            "Delve into a wealth of HR insights curated for UAE businesses in RadixHR's diverse blog collection. Explore topics tailored for the UAE workforce, from leave management to HR strategies, empowering your organization with valuable knowledge and industry expertise",
        },
        {
          hid: 'twitter:url',
          name: 'twitter:url',
          content:
            'https://radixhr.com/blogs/modern-leave-management-radixhr-solutions',
        },
        {
          hid: 'twitter:image',
          name: 'twitter:image',
          content: 'https://radixhr.com/_nuxt/img/blog-banner.d91898c.jpg',
        },
        {
          hid: 'twitter:card',
          name: 'twitter:card',
          content: 'summary_large_image',
        },
      ],
    }
  },

  data() {
    return {
      blogs: [
        {
          icon: LeaveBlog,
          slug: 'modern-leave-management-radixhr-solutions',
          title:
            'Streamlining leave processes: A deep dive into advanced leave management solutions',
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
            'Revolutionizing business efficiency: The RadixHR approach to people process management',
          desc: 'Revolutionizing the landscape of human resource management, RadixHR emerges as a beacon of innovation and efficiency, redefining the integration of technology and strategic HR practices for the modern business era.',
        },
        {
          icon: HRBlog,
          slug: 'revolutionizing-workplace-radixhr-hr-automation',
          title:
            "Revolutionizing HR management: RadixHR's automation reshaping workplaces",
          desc: "In today's rapidly evolving business landscape, where efficiency and agility are more than just buzzwords, the transformation of Human  Resources through SaaS (Software as a Service)",
        },
      ],
    }
  },
})
</script>
