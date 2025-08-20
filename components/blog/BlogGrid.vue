<template>
  <div class="py-16 md:py-20 bg-white" id="latest-posts">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full border border-primary/20 mb-4">
          <svg class="w-4 h-4 text-primary mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"/>
          </svg>
          <span class="text-primary font-medium text-sm">Featured Content</span>
        </div>
        
        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          <span class="bg-clip-text text-transparent" style="background: linear-gradient(135deg, #703a95 0%, #a855f7 100%) !important; -webkit-background-clip: text !important;">
            Latest
          </span>
          <span class="text-gray-900">Insights</span>
        </h2>
        
        <p class="text-xl text-gray-600 max-w-2xl mx-auto">
          Explore our curated collection of expert articles, industry trends, and actionable HR strategies 
          to transform your workplace.
        </p>
      </div>

      <!-- Filter Tabs -->
      <div class="flex flex-wrap justify-center gap-2 mb-12">
        <button 
          v-for="category in categories" 
          :key="category.id"
          @click="activeCategory = category.id"
          :class="[
            'px-6 py-3 rounded-full font-medium transition-all duration-200',
            activeCategory === category.id 
              ? 'bg-primary text-white shadow-lg' 
              : 'bg-gray-100 text-gray-600 hover:bg-primary/10 hover:text-primary'
          ]"
        >
          {{ category.name }}
        </button>
      </div>

      <!-- Blog Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <BlogCard
          v-for="(blog, index) in filteredBlogs"
          :key="blog.slug"
          :blog="blog"
          :class="[
            'transform hover:scale-105 transition-all duration-300',
            index === 0 && 'md:col-span-2 lg:col-span-2'
          ]"
          :featured="index === 0"
        />
      </div>

      <!-- Load More Button -->
      <div class="text-center mt-16">
        <button 
          class="inline-flex items-center justify-center px-8 py-4 text-white font-semibold rounded-lg hover:shadow-xl hover:scale-105 transition-all duration-200"
          style="background: linear-gradient(135deg, #703a95 0%, #a855f7 100%) !important;"
        >
          <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"/>
          </svg>
          Load More Articles
        </button>
      </div>

      <!-- Newsletter Signup -->
      <div class="mt-20 bg-gradient-to-r from-primary/5 via-purple-50 to-primary/5 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
        <!-- Background Pattern -->
        <div class="absolute inset-0 opacity-5">
          <div class="absolute inset-0" style="background-image: radial-gradient(circle at 25px 25px, #703a95 2px, transparent 0), radial-gradient(circle at 75px 75px, #703a95 2px, transparent 0); background-size: 50px 50px;"></div>
        </div>
        
        <div class="relative z-10 max-w-2xl mx-auto">
          <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg class="w-8 h-8 text-primary" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
              <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
            </svg>
          </div>
          
          <h3 class="text-3xl font-bold text-gray-900 mb-4">
            Stay Updated with 
            <span class="bg-clip-text text-transparent" style="background: linear-gradient(135deg, #703a95 0%, #a855f7 100%) !important; -webkit-background-clip: text !important;">
              HR Insights
            </span>
          </h3>
          
          <p class="text-lg text-gray-600 mb-8">
            Get the latest articles, industry trends, and expert tips delivered straight to your inbox.
          </p>
          
          <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email address"
              class="flex-1 px-6 py-4 rounded-lg border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
            >
            <button 
              type="submit"
              class="px-8 py-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors duration-200"
            >
              Subscribe
            </button>
          </form>
          
          <p class="text-sm text-gray-500 mt-4">
            No spam. Unsubscribe at any time.
          </p>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface Blog {
  slug: string;
  title: string;
  desc: string;
  icon: string;
  category?: string;
  readTime?: string;
  publishDate?: string;
}

interface Category {
  id: string;
  name: string;
}

export default Vue.extend({
  name: 'BlogGrid',
  props: {
    blogs: {
      type: Array as () => Blog[],
      required: true
    }
  },
  data() {
    return {
      activeCategory: 'all' as string,
      categories: [
        { id: 'all', name: 'All Articles' },
        { id: 'hr-management', name: 'HR Management' },
        { id: 'workforce', name: 'Workforce' },
        { id: 'automation', name: 'Automation' },
        { id: 'trends', name: 'Industry Trends' }
      ] as Category[]
    }
  },
  computed: {
    filteredBlogs(): Blog[] {
      if (this.activeCategory === 'all') {
        return this.blogs
      }
      return this.blogs.filter(blog => blog.category === this.activeCategory)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Smooth scroll behavior for anchor links */
html {
  scroll-behavior: smooth;
}

/* Custom gradient hover effects */
.hover-gradient {
  position: relative;
  overflow: hidden;
}

.hover-gradient::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(112, 58, 149, 0.1), transparent);
  transition: left 0.5s;
}

.hover-gradient:hover::before {
  left: 100%;
}
</style>