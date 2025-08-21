<template>
  <NuxtLink 
    :to="'/blogs/' + blog.slug" 
    class="group block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
    :class="[
      featured ? 'lg:flex lg:items-center lg:gap-8' : ''
    ]"
  >
    <!-- Image Container -->
    <div class="relative overflow-hidden" :class="featured ? 'lg:w-1/2' : ''">
      <div 
        class="relative bg-gradient-to-br from-primary/10 to-purple-100"
        :class="featured ? 'h-64 lg:h-80' : 'h-56'"
      >
        <img
          :src="blog.icon"
          :alt="blog.title"
          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        <!-- Overlay -->
        <div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <!-- Category Badge -->
        <div class="absolute top-4 left-4">
          <span class="inline-flex items-center px-3 py-1 bg-white/90 backdrop-blur-sm text-primary font-semibold text-xs rounded-full">
            <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M7 3a1 1 0 000 2h6a1 1 0 100-2H7zM4 7a1 1 0 011-1h10a1 1 0 110 2H5a1 1 0 01-1-1zM2 11a2 2 0 012-2h12a2 2 0 012 2v4a2 2 0 01-2 2H4a2 2 0 01-2-2v-4z"/>
            </svg>
            {{ blog.category || 'HR Management' }}
          </span>
        </div>
        
        <!-- Read Time Badge -->
        <div class="absolute top-4 right-4">
          <span class="inline-flex items-center px-3 py-1 bg-primary/90 backdrop-blur-sm text-white font-medium text-xs rounded-full">
            <svg class="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"/>
            </svg>
            {{ blog.readTime || '5 min read' }}
          </span>
        </div>
        
        <!-- Gradient Overlay for Featured -->
        <div v-if="featured" class="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-primary/20 to-transparent"></div>
      </div>
    </div>
    
    <!-- Content -->
    <div class="p-6 lg:p-8" :class="featured ? 'lg:w-1/2' : ''">
      <!-- Meta Info -->
      <div class="flex items-center gap-4 mb-4 text-sm text-gray-500">
        <span class="flex items-center">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clip-rule="evenodd"/>
          </svg>
          {{ blog.publishDate || 'Dec 15, 2024' }}
        </span>
        <span class="flex items-center">
          <svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
          </svg>
          RadixHR Team
        </span>
      </div>
      
      <!-- Title -->
      <h3 
        class="font-bold text-gray-900 group-hover:text-primary transition-colors duration-200 leading-tight mb-4"
        :class="featured ? 'text-2xl lg:text-3xl' : 'text-xl'"
      >
        {{ blog.title }}
      </h3>
      
      <!-- Description -->
      <p 
        class="text-gray-600 leading-relaxed mb-6"
        :class="[
          featured ? 'text-lg line-clamp-4' : 'text-base line-clamp-3'
        ]"
      >
        {{ blog.desc }}
      </p>
      
      <!-- Read More Link -->
      <div class="flex items-center justify-between">
        <div class="inline-flex items-center text-primary font-semibold group-hover:gap-3 transition-all duration-200">
          <span>Read Full Article</span>
          <svg class="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </div>
        
        <!-- Share Button -->
        <button class="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-primary hover:bg-primary/10 rounded-full transition-all duration-200">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
            <path d="M15 8a3 3 0 10-2.977-2.63l-4.94 2.47a3 3 0 100 4.319l4.94 2.47a3 3 0 10.895-1.789l-4.94-2.47a3.027 3.027 0 000-.74l4.94-2.47C13.456 7.68 14.19 8 15 8z"/>
          </svg>
        </button>
      </div>
      
      <!-- Tags (for featured posts) -->
      <div v-if="featured && blog.tags" class="flex flex-wrap gap-2 mt-6 pt-6 border-t border-gray-100">
        <span 
          v-for="tag in blog.tags" 
          :key="tag"
          class="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full hover:bg-primary hover:text-white transition-colors duration-200"
        >
          {{ tag }}
        </span>
      </div>
    </div>
    
    <!-- Featured Badge -->
    <div v-if="featured" class="absolute top-0 right-0 bg-gradient-to-r from-primary to-purple-600 text-white px-4 py-2 text-sm font-semibold rounded-bl-lg">
      <svg class="w-4 h-4 inline mr-1" fill="currentColor" viewBox="0 0 20 20">
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
      </svg>
      Featured
    </div>
  </NuxtLink>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'BlogCard',
  props: {
    blog: {
      type: Object,
      required: true
    },
    featured: {
      type: Boolean,
      default: false
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Text clamp utilities */
.line-clamp-3 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
}

.line-clamp-4 {
  overflow: hidden;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 4;
}

/* Custom hover effects */
.group:hover .hover-translate {
  transform: translateX(4px);
}

/* Smooth scaling animation */
@keyframes subtle-bounce {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.02); }
}

.group:hover {
  animation: subtle-bounce 0.6s ease-in-out;
}
</style>