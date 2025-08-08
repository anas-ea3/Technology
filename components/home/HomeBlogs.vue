<template>
  <div class="home-blogs bg-gradient-to-br from-gray-50 to-gray-100 py-16">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <div
          class="inline-flex items-center gap-2 bg-purple-100 text-purple-700 px-4 py-2 rounded-full text-sm font-semibold mb-4"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            />
          </svg>
          Latest Insights
        </div>

        <h2
          class="text-3xl lg:text-4xl font-bold text-gray-900 mb-4 leading-tight"
        >
          What's Fresh in the
          <span
            class="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-purple-800"
            >RadixHR</span
          >
          World
        </h2>

        <p class="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Stay ahead with our latest articles, insights, and expert perspectives
          on HR technology and workforce management.
        </p>
      </div>

      <!-- Blog Cards Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-10">
        <!-- Featured Blog (First Card - Takes 2 columns) -->
        <div class="lg:col-span-2">
          <div
            class="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden h-full"
          >
            <div class="relative overflow-hidden">
              <img
                :src="blogs[0].icon"
                :alt="blogs[0].title"
                class="w-full h-60 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              ></div>
              <div class="absolute top-4 left-4">
                <span
                  class="bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold"
                >
                  Featured
                </span>
              </div>
            </div>
            <div class="p-6">
              <div class="flex items-center gap-4 mb-3 text-sm text-gray-500">
                <div class="flex items-center gap-1">
                  <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"
                    />
                  </svg>
                  HR Management
                </div>
                <div class="flex items-center gap-1">
                  <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 4.5h3v1.5h-3V6.5zm0 3h3V18h-3V9.5z"
                    />
                  </svg>
                  5 min read
                </div>
              </div>
              <NuxtLink :to="'/blogs/' + blogs[0].slug" class="block">
                <h3
                  class="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors leading-tight"
                >
                  {{ blogs[0].title }}
                </h3>
                <p class="text-gray-600 leading-relaxed mb-4 text-sm">
                  {{ blogs[0].desc.substring(0, 150) }}...
                </p>
                <div
                  class="flex items-center text-purple-600 font-semibold group-hover:gap-2 transition-all text-sm"
                >
                  Read More
                  <svg
                    class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </div>
              </NuxtLink>
            </div>
          </div>
        </div>

        <!-- Side Blog Cards -->
        <div class="space-y-4">
          <div
            v-for="(blog, index) in blogs.slice(1, 4)"
            :key="blog.slug"
            class="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
          >
            <div class="flex h-28">
              <div class="w-2/5 relative overflow-hidden">
                <img
                  :src="blog.icon"
                  :alt="blog.title"
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div class="w-3/5 p-3 flex flex-col justify-between">
                <div>
                  <div
                    class="text-xs text-gray-500 mb-1 flex items-center gap-1"
                  >
                    <svg
                      class="w-3 h-3"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
                      />
                    </svg>
                    {{
                      index === 0
                        ? 'Workforce'
                        : index === 1
                        ? 'Payroll'
                        : 'HR Tech'
                    }}
                  </div>
                  <NuxtLink :to="'/blogs/' + blog.slug">
                    <h4
                      class="font-bold text-gray-900 text-sm mb-1 leading-tight group-hover:text-purple-600 transition-colors line-clamp-2"
                    >
                      {{ blog.title.substring(0, 65) }}...
                    </h4>
                  </NuxtLink>
                </div>
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gray-500"
                    >{{ index === 2 ? '4' : '3' }} min read</span
                  >
                  <NuxtLink
                    :to="'/blogs/' + blog.slug"
                    class="text-purple-600 hover:text-purple-700 transition-colors"
                  >
                    <svg
                      class="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        stroke-linecap="round"
                        stroke-linejoin="round"
                        stroke-width="2"
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Blog Cards Row -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          v-for="(blog, index) in blogs.slice(4, 6)"
          :key="blog.slug"
          class="group bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden"
        >
          <div class="relative overflow-hidden">
            <img
              :src="blog.icon"
              :alt="blog.title"
              class="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div class="absolute top-3 right-3">
              <div
                class="bg-white/90 backdrop-blur-sm text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
              >
                {{ index === 0 ? 'Employee Engagement' : 'HR Analytics' }}
              </div>
            </div>
          </div>
          <div class="p-5">
            <div class="flex items-center gap-3 mb-2 text-xs text-gray-500">
              <div class="flex items-center gap-1">
                <svg class="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
                  <path
                    d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1.5 4.5h3v1.5h-3V6.5zm0 3h3V18h-3V9.5z"
                  />
                </svg>
                4 min read
              </div>
            </div>
            <NuxtLink :to="'/blogs/' + blog.slug">
              <h4
                class="font-bold text-gray-900 text-base mb-2 group-hover:text-purple-600 transition-colors leading-tight"
              >
                {{
                  blog.title.length > 55
                    ? blog.title.substring(0, 55) + '...'
                    : blog.title
                }}
              </h4>
              <p
                class="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-3"
              >
                {{ blog.desc.substring(0, 110) }}...
              </p>
              <div
                class="flex items-center text-purple-600 font-medium text-sm group-hover:gap-2 transition-all"
              >
                Read Article
                <svg
                  class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </div>
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- View All Blogs Button -->
      <div class="text-center mt-12">
        <NuxtLink
          to="/blogs"
          class="group inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl hover:scale-105"
        >
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
            <path
              d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
            />
          </svg>
          Explore All Articles
          <svg
            class="w-4 h-4 group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </svg>
        </NuxtLink>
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
            'Streamlining leave processes: A deep dive into advanced leave management solutions',
          desc: "Your employees need to go on leave, what happens next? A leave management system is designed to make the answer to this question clear, easy and actionable. But, many organizations still struggle with a high volume of leave requests and complex approval processes. Discover how modern leave management solutions can transform your organization's approach to employee time off.",
        },
        {
          icon: AttendanceBlog,
          slug: 'radixhr-advanced-workforce-management-solutions',
          title:
            'Revolutionizing workforce management: The power of advanced time & attendance solutions',
          desc: "The integration of advanced technology in time and attendance systems has revolutionized workforce management. This article explores how RadixHR's cutting-edge time and attendance solutions can transform your business operations, offering real-time tracking, flexible attendance marking, customizable policies, seamless payroll integration, comprehensive reporting, and versatile device integration.",
        },
        {
          icon: PayrollBlog,
          slug: 'radixhr-revolutionizing-hr-management',
          title:
            'Revolutionizing business efficiency: The RadixHR approach to people process management',
          desc: 'Revolutionizing the landscape of human resource management, RadixHR emerges as a beacon of innovation and efficiency, redefining the integration of technology and strategic HR practices for the modern business era. Learn how our comprehensive platform streamlines operations.',
        },
        {
          icon: LeaveBlog,
          slug: 'employee-engagement-strategies-2024',
          title:
            'Employee engagement strategies that drive business success in 2024',
          desc: 'Discover proven strategies and innovative approaches to boost employee engagement in your organization. From flexible work arrangements to recognition programs, learn what truly motivates modern employees and drives business performance.',
        },
        {
          icon: AttendanceBlog,
          slug: 'hr-analytics-data-driven-decisions',
          title:
            'Harnessing HR analytics: Making data-driven decisions for better outcomes',
          desc: 'Transform your HR department with powerful analytics and insights. Learn how to leverage data to improve recruitment, retention, performance management, and overall organizational effectiveness. Make informed decisions that drive real business value.',
        },
        {
          icon: PayrollBlog,
          slug: 'future-of-remote-work-hr-strategies',
          title:
            'The future of remote work: Essential HR strategies for distributed teams',
          desc: 'Explore comprehensive strategies for managing remote teams effectively. From virtual onboarding to maintaining company culture, discover the tools and techniques that modern HR professionals need to succeed in the remote work era.',
        },
      ],
    }
  },
}
</script>
