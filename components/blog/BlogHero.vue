<template>
  <div class="relative bg-gradient-to-br from-primary/5 via-white to-purple-50 overflow-hidden">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 25px 25px, #703a95 2px, transparent 0), radial-gradient(circle at 75px 75px, #703a95 2px, transparent 0); background-size: 100px 100px;"></div>
    </div>
    
    <div class="relative container mx-auto px-4 xl:px-6 py-20 md:py-28">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="space-y-6">
          <div class="inline-flex items-center px-4 py-2 bg-primary/10 rounded-full border border-primary/20">
            <svg class="w-4 h-4 text-primary mr-2" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span class="text-primary font-medium text-sm">HR Insights & Resources</span>
          </div>
          
          <h1 class="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
            <span class="text-gray-900">Discover </span>
            <span class="bg-clip-text text-transparent" style="background: linear-gradient(135deg, #703a95 0%, #a855f7 100%) !important; -webkit-background-clip: text !important;">
              Expertise
            </span>
            <br class="hidden sm:block">
            <span class="text-gray-900">with RadixHR</span>
          </h1>
          
          <p class="text-xl text-gray-600 leading-relaxed max-w-lg">
            Your comprehensive source for HR insights, industry trends, and expert guidance. 
            Stay ahead with actionable strategies tailored for modern workplaces.
          </p>
          
          <div class="flex flex-col sm:flex-row gap-4 pt-4">
            <NuxtLink 
              to="#latest-posts" 
              class="inline-flex items-center justify-center px-8 py-4 text-white font-semibold rounded-lg hover:shadow-lg hover:scale-105 transition-all duration-200"
              style="background: linear-gradient(135deg, #703a95 0%, #a855f7 100%) !important;"
            >
              <svg class="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z" clip-rule="evenodd"/>
              </svg>
              Explore Articles
            </NuxtLink>
            
            <button class="inline-flex items-center justify-center px-8 py-4 border-2 border-primary text-primary font-semibold rounded-lg hover:bg-primary hover:text-white transition-all duration-200">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-5 5v-5zM9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              Subscribe Updates
            </button>
          </div>
          
          <!-- Stats -->
          <div class="flex gap-8 pt-8 border-t border-gray-200">
            <div>
              <div class="text-2xl font-bold text-primary">50+</div>
              <div class="text-sm text-gray-600">Expert Articles</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-primary">10K+</div>
              <div class="text-sm text-gray-600">Monthly Readers</div>
            </div>
            <div>
              <div class="text-2xl font-bold text-primary">5★</div>
              <div class="text-sm text-gray-600">User Rating</div>
            </div>
          </div>
        </div>
        
        <!-- Hero Image -->
        <div class="relative">
          <div class="relative z-10">
            <img 
              src="../../assets/images/blog-banner.jpg" 
              alt="HR Expertise and Insights" 
              class="w-full h-auto rounded-2xl shadow-2xl"
            />
          </div>
          
          <!-- Floating Elements -->
          <div class="absolute -top-6 -right-6 w-24 h-24 bg-gradient-to-br from-primary to-purple-600 rounded-full opacity-20 animate-pulse"></div>
          <div class="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-primary/30 to-purple-300 rounded-full opacity-30 animate-pulse" style="animation-delay: 1s"></div>
          
          <!-- Info Cards -->
          <div class="absolute -top-4 left-4 bg-white rounded-lg shadow-lg p-4 animate-float">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
              </div>
              <div>
                <div class="text-sm font-semibold text-gray-900">Latest Updates</div>
                <div class="text-xs text-gray-600">Fresh content weekly</div>
              </div>
            </div>
          </div>
          
          <div class="absolute -bottom-4 right-4 bg-white rounded-lg shadow-lg p-4 animate-float" style="animation-delay: 0.5s">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"/>
                </svg>
              </div>
              <div>
                <div class="text-sm font-semibold text-gray-900">Expert Insights</div>
                <div class="text-xs text-gray-600">Industry professionals</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'BlogHero',
})
</script>

<style lang="postcss" scoped>
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

.animate-float {
  animation: float 3s ease-in-out infinite;
}

/* Custom scrolling animation */
html {
  scroll-behavior: smooth;
}
</style>