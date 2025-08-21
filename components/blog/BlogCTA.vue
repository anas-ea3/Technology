<template>
  <div class="relative py-16 md:py-20 overflow-hidden" style="background: linear-gradient(135deg, #703a95 0%, #8b5cf6 50%, #703a95 100%);">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute inset-0" style="background-image: radial-gradient(circle at 25px 25px, white 2px, transparent 0), radial-gradient(circle at 75px 75px, white 2px, transparent 0); background-size: 100px 100px;"></div>
    </div>
    
    <!-- Floating Shapes -->
    <div class="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full animate-pulse"></div>
    <div class="absolute bottom-10 right-10 w-24 h-24 bg-white/10 rounded-full animate-pulse" style="animation-delay: 1s"></div>
    <div class="absolute top-1/2 left-1/4 w-16 h-16 bg-white/5 rounded-full animate-pulse" style="animation-delay: 2s"></div>
    
    <div class="relative container mx-auto px-4 xl:px-6 text-center">
      <div class="max-w-4xl mx-auto">
        <!-- Icon -->
        <div class="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-sm rounded-full mb-8">
          <svg class="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20">
            <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"/>
          </svg>
        </div>
        
        <!-- Main Heading -->
        <h2 class="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Ready to Transform Your 
          <br class="hidden sm:block">
          <span class="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
            HR Operations?
          </span>
        </h2>
        
        <!-- Description -->
        <p class="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed">
          Join thousands of forward-thinking companies using RadixHR to streamline their workforce management. 
          Start your journey to operational excellence today.
        </p>
        
        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <NuxtLink 
            to="/contact"
            class="inline-flex items-center justify-center px-10 py-5 bg-white text-primary font-bold text-lg rounded-xl hover:bg-gray-100 hover:scale-105 transform transition-all duration-200 shadow-2xl"
          >
            <svg class="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"/>
            </svg>
            Start Free Trial
            <span class="ml-2 px-2 py-1 bg-primary/20 text-primary text-sm rounded-full">
              No Credit Card
            </span>
          </NuxtLink>
          
          <button class="inline-flex items-center justify-center px-10 py-5 border-2 border-white text-white font-bold text-lg rounded-xl hover:bg-white hover:text-primary transform hover:scale-105 transition-all duration-200">
            <svg class="w-6 h-6 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"/>
            </svg>
            Schedule Demo
          </button>
        </div>
        
        <!-- Trust Indicators -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/20">
          <div class="text-center">
            <div class="text-3xl md:text-4xl font-bold text-white mb-2">1000+</div>
            <div class="text-white/80 text-lg">Companies Trust Us</div>
          </div>
          <div class="text-center">
            <div class="text-3xl md:text-4xl font-bold text-white mb-2">99.9%</div>
            <div class="text-white/80 text-lg">Uptime Guarantee</div>
          </div>
          <div class="text-center">
            <div class="text-3xl md:text-4xl font-bold text-white mb-2">24/7</div>
            <div class="text-white/80 text-lg">Expert Support</div>
          </div>
        </div>
        
        <!-- Security Badge -->
        <div class="mt-12 inline-flex items-center px-6 py-3 bg-white/20 backdrop-blur-sm rounded-full">
          <svg class="w-5 h-5 text-white mr-2" fill="currentColor" viewBox="0 0 20 20">
            <path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/>
          </svg>
          <span class="text-white font-medium">Enterprise-Grade Security & Compliance</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'BlogCTA'
})
</script>

<style lang="postcss" scoped>
/* Enhance the floating animation */
@keyframes float-slow {
  0%, 100% { 
    transform: translateY(0px) rotate(0deg); 
  }
  50% { 
    transform: translateY(-20px) rotate(180deg); 
  }
}

.animate-float-slow {
  animation: float-slow 6s ease-in-out infinite;
}

/* Gradient text animation */
@keyframes gradient-x {
  0%, 100% {
    background-size: 200% 200%;
    background-position: left center;
  }
  50% {
    background-size: 200% 200%;
    background-position: right center;
  }
}

.animate-gradient-x {
  animation: gradient-x 3s ease infinite;
}
</style>