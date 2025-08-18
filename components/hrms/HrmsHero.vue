<template>
  <section class="hrms-hero-section relative overflow-hidden">
    <!-- Background with gradient overlay -->
    <div class="absolute inset-0" style="background: linear-gradient(135deg, #703a95 0%, #5a2c7a 50%, #581c87 100%) !important;"></div>
    <div class="absolute inset-0" style="background: linear-gradient(90deg, rgba(0,0,0,0.2) 0%, transparent 100%) !important;"></div>
    
    <!-- Animated background elements -->
    <div class="absolute inset-0 opacity-10">
      <div class="floating-shape shape-1"></div>
      <div class="floating-shape shape-2"></div>
      <div class="floating-shape shape-3"></div>
    </div>

    <div class="container mx-auto px-4 relative z-10 py-24 lg:py-32">
      

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <!-- Content -->
        <div class="text-white">
          <div class="inline-flex items-center px-4 py-2 backdrop-blur-sm rounded-full mb-6" style="background-color: rgba(255, 255, 255, 0.1); border: 1px solid rgba(255, 255, 255, 0.2);">
            <div class="w-2 h-2 bg-blue-400 rounded-full mr-2 animate-pulse"></div>
            <span class="text-sm font-medium">Complete HR Management Guide</span>
          </div>
          
          <h1 class="hero-title text-5xl lg:text-6xl font-bold leading-tight mb-6">
            What is
            <span class="hrms-gradient-text bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">HRMS</span>?
          </h1>
          
          <p class="hero-description text-xl text-gray-200 mb-8 leading-relaxed max-w-lg">
            Discover how Human Resource Management Systems revolutionize workforce management, streamline processes, and drive organizational success.
          </p>
          
          <div class="hero-stats flex items-center space-x-8 mb-8">
            <div class="stat-item">
              <div class="text-2xl font-bold text-white">500+</div>
              <div class="text-sm text-gray-300">Companies Trust Us</div>
            </div>
            <div class="stat-item">
              <div class="text-2xl font-bold text-white">99.9%</div>
              <div class="text-sm text-gray-300">Uptime</div>
            </div>
            <div class="stat-item">
              <div class="text-2xl font-bold text-white">24/7</div>
              <div class="text-sm text-gray-300">Support</div>
            </div>
          </div>
          
          <div class="flex flex-col sm:flex-row gap-4">
            <NuxtLink to="/contact" class="btn-hero btn-primary">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Get Started Today
            </NuxtLink>
            <button class="btn-hero btn-secondary" @click="scrollToSection('hrms-definition')">
              <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
              Learn More
            </button>
          </div>
        </div>

        <!-- Hero Visual with provided image -->
        <div class="hidden lg:block relative">
          <div class="hero-image-container">
            <img 
              src="~/assets/images/what-is-hrms-IMG1.png" 
              alt="HRMS Dashboard and Analytics" 
              class="hero-image w-full h-auto rounded-2xl shadow-2xl"
            />
            <div class="image-overlay"></div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HrmsHero',
  methods: {
    scrollToSection(sectionId: string) {
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }
})
</script>

<style lang="postcss" scoped>
.hrms-hero-section {
  min-height: 80vh;
  @apply flex items-center;
}

.floating-shape {
  @apply absolute rounded-full opacity-20;
  background: linear-gradient(45deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05));
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 100px;
  height: 100px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 10%;
  animation-delay: 2s;
}

.shape-3 {
  width: 80px;
  height: 80px;
  bottom: 20%;
  left: 20%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% { transform: translateY(0px) rotate(0deg); }
  33% { transform: translateY(-20px) rotate(10deg); }
  66% { transform: translateY(10px) rotate(-10deg); }
}

.breadcrumb a:hover {
  @apply text-white;
}

.hero-title {
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.hero-description {
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.hero-stats {
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

.btn-hero {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  @apply bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none;
  box-shadow: 0 4px 15px rgba(168, 85, 247, 0.4);
}

.btn-primary:hover {
  @apply from-purple-700 to-pink-700;
  box-shadow: 0 8px 25px rgba(168, 85, 247, 0.6);
}

.btn-secondary {
  @apply backdrop-blur-sm text-white;
  background-color: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  background-color: rgba(255, 255, 255, 0.2);
}

.hero-image-container {
  @apply relative;
  animation: fadeInRight 1s ease-out 0.8s both;
}

.hero-image {
  @apply transform transition-transform duration-500 hover:scale-105;
  filter: brightness(1.1) contrast(1.05);
}

.image-overlay {
  @apply absolute inset-0 rounded-2xl;
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.1), rgba(59, 130, 246, 0.1));
  pointer-events: none;
}

.stat-item {
  @apply text-center;
  animation: fadeInUp 0.6s ease-out calc(0.8s + var(--delay, 0s)) both;
}

.stat-item:nth-child(1) { --delay: 0s; }
.stat-item:nth-child(2) { --delay: 0.1s; }
.stat-item:nth-child(3) { --delay: 0.2s; }

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.hrms-gradient-text {
  background: linear-gradient(135deg, #60a5fa 0%, #22d3ee 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  /* Fallback for browsers that don't support gradient text */
  color: #60a5fa;
}

/* Ensure gradient text works in all browsers */
@supports not (-webkit-background-clip: text) {
  .hrms-gradient-text {
    color: #60a5fa !important;
    background: none !important;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .hrms-hero-section {
    min-height: 70vh;
  }
  
  .hero-image-container {
    @apply mt-8;
  }
}

@media screen and (max-width: 768px) {
  .hrms-hero-section {
    @apply pt-24;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-description {
    font-size: 1.1rem;
  }
  
  .btn-hero {
    width: 100%;
    justify-content: center;
  }
  
  .hero-stats {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 2rem;
  }
}
</style>