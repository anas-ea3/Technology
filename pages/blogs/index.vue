<template>
  <div>
    <!-- Hero Section -->
    <BlogHero />
    
    <!-- Blog Grid Section -->
    <BlogGrid :blogs="enrichedBlogs" />
    
    <!-- CTA Section -->
    <BlogCTA />
  </div>
</template>

<script>
import Vue from 'vue'
import BlogHero from '~/components/blog/BlogHero.vue'
import BlogGrid from '~/components/blog/BlogGrid.vue'
import BlogCTA from '~/components/blog/BlogCTA.vue'
import PayrollBlog from '~/assets/images/radixhr-revolutionizing-hr-management.jpg'
import AttendanceBlog from '~/assets/images/radixhr-advanced-workforce-management-solutions.png'
import HRBlog from '~/assets/images/revolutionizing-workplace-radixhr-hr-automation.jpg'
import LeaveBlog from '~/assets/images/modern-leave-management-radixhr-solutions.png'

export default Vue.extend({
  layout: 'IndexLayout',
  components: {
    BlogHero,
    BlogGrid,
    BlogCTA,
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
          title: 'Streamlining leave processes: A deep dive into advanced leave management solutions',
          desc: 'Your employees need to go on leave, what happens next? A leave management system is designed to make the answer to this question clear, easy and actionable. But, many organizations still struggle with a high volume of leave requests and complex approval processes.',
          category: 'hr-management',
          readTime: '8 min read',
          publishDate: 'Dec 15, 2024',
          tags: ['Leave Management', 'HR Process', 'Automation']
        },
        {
          icon: AttendanceBlog,
          slug: 'radixhr-advanced-workforce-management-solutions',
          title: 'Revolutionizing workforce management: The power of advanced time & attendance solutions',
          desc: "The integration of advanced technology in time and attendance systems has revolutionized workforce management. This article explores how RadixHR's cutting-edge time and attendance solutions can transform your business operations with real-time tracking and seamless payroll integration.",
          category: 'workforce',
          readTime: '6 min read',
          publishDate: 'Dec 10, 2024',
          tags: ['Time Tracking', 'Attendance', 'Workforce Management']
        },
        {
          icon: PayrollBlog,
          slug: 'radixhr-revolutionizing-hr-management',
          title: 'Revolutionizing business efficiency: The RadixHR approach to people process management',
          desc: 'Revolutionizing the landscape of human resource management, RadixHR emerges as a beacon of innovation and efficiency, redefining the integration of technology and strategic HR practices for the modern business era.',
          category: 'hr-management',
          readTime: '5 min read',
          publishDate: 'Dec 5, 2024',
          tags: ['HR Strategy', 'Business Efficiency', 'Digital Transformation']
        },
        {
          icon: HRBlog,
          slug: 'revolutionizing-workplace-radixhr-hr-automation',
          title: "Revolutionizing HR management: RadixHR's automation reshaping workplaces",
          desc: "In today's rapidly evolving business landscape, where efficiency and agility are more than just buzzwords, the transformation of Human Resources through SaaS (Software as a Service) solutions has become a game-changer for organizations worldwide.",
          category: 'automation',
          readTime: '7 min read',
          publishDate: 'Nov 30, 2024',
          tags: ['HR Automation', 'SaaS', 'Workplace Innovation']
        },
      ],
    }
  },
  computed: {
    enrichedBlogs() {
      return this.blogs
    }
  },
})
</script>
