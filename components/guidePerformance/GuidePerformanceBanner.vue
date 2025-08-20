<template>
  <div class="guide-performance-banner-wrapper">

    <!-- Hero Section -->
    <div
      class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden py-16"
    >
      <!-- Background Overlay -->
      <div
        class="absolute inset-0 z-10"
        style="background: linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.4) 100%) !important;"
      ></div>

      <!-- Animated Background Elements -->
      <div class="absolute inset-0 z-5">
        <div class="floating-shapes">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
          <div class="shape shape-4"></div>
        </div>
      </div>

      <!-- Hero Content - Centered -->
      <div class="relative z-20 w-full flex items-center justify-center px-4 xl:px-6 py-12">
        <div class="w-full max-w-5xl mx-auto text-center">
          <!-- Centered Text Content -->
          <div class="text-white w-full mx-auto">
            <div class="content-view performance-guide-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5
                  class="text-white text-sm font-medium flex items-center justify-center"
                >
                  <div
                    class="w-2 h-2 bg-purple-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  Complete Performance Management Guide
                </h5>
              </div>

              <h1
                class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              >
                Complete Guide to
                <span
                  class="text-gradient-safe"
                  >Performance Management</span
                ><br />
                for Modern HR Teams
              </h1>

              <!-- Centered Description -->
              <div class="flex justify-center mb-8">
                <p
                  class="hero-description text-xl text-gray-200 max-w-3xl leading-relaxed text-center"
                >
                  Master the art of performance management with our comprehensive guide. 
                  Learn about performance reviews, goal setting, KPI tracking, employee 
                  development, improvement plans, and cutting-edge technology solutions 
                  to drive organizational success and employee engagement.
                </p>
              </div>

              <!-- Centered Stats -->
              <div class="flex justify-center mb-8">
                <div
                  class="hero-stats flex items-center justify-center space-x-8"
                >
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">9</div>
                    <div class="text-sm text-gray-300">Key Sections</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">UAE</div>
                    <div class="text-sm text-gray-300">Compliant</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">2024</div>
                    <div class="text-sm text-gray-300">Updated</div>
                  </div>
                </div>
              </div>

              <!-- Centered Buttons -->
              <div class="flex justify-center">
                <div class="flex flex-col sm:flex-row gap-4 justify-center w-full">
                  <a href="#guide-content" class="scroll-to-content">
                    <button class="btn btn-primary group">
                      <font-awesome-icon
                        :icon="['fas', 'book-open']"
                        class="mr-2"
                      />
                      Start Reading Guide
                      <font-awesome-icon
                        :icon="['fas', 'arrow-down']"
                        class="ml-2 group-hover:translate-y-1 transition-transform"
                      />
                    </button>
                  </a>
                  <NuxtLink to="/contact">
                    <button class="btn btn-secondary">
                      <font-awesome-icon
                        :icon="['fas', 'comments']"
                        class="mr-2"
                      />
                      Get Expert Help
                    </button>
                  </NuxtLink>
                </div>
              </div>
            </div>
          </div>

          <!-- Mobile Hero Visual -->
          <div class="hero-visual-mobile block lg:hidden mt-12 w-full">
            <div class="hero-image-container-mobile">
              <div class="hero-image-wrapper-mobile">
                <img
                  src="~/assets/images/guidePerformanceManagement-IMG2.png"
                  alt="Performance Management Guide Illustration"
                  class="hero-image-mobile hidden lg:block"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 hidden lg:block">
        <div class="scroll-indicator" @click="scrollToNextSection">
          <div class="mouse">
            <div class="wheel"></div>
          </div>
          <div class="text-white text-sm mt-2">Scroll</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GuidePerformanceBanner',
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this.initSmoothScroll()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    scrollToNextSection() {
      // Scroll to the next section (approximate height of the banner)
      const scrollTarget = window.innerHeight * 1.2 // 120vh (banner height)
      window.scrollTo({
        top: scrollTarget,
        behavior: 'smooth'
      })
    },
    handleScroll() {
      this.scrolled = window.scrollY > 50
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    initSmoothScroll() {
      const scrollLinks = document.querySelectorAll('.scroll-to-content')
      scrollLinks.forEach((link) => {
        link.addEventListener('click', (e) => {
          e.preventDefault()
          const targetId = link.getAttribute('href')?.substring(1)
          const targetElement = document.getElementById(targetId || '')
          if (targetElement) {
            targetElement.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            })
          }
        })
      })
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Hero Banner Wrapper */
.guide-performance-banner-wrapper {
  background-image: url('~/assets/images/guidePerformanceManagement-IMG2.png');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  min-height: 100vh;
  position: relative;
}

/* Navigation Styles */
.hero-navbar {
  backdrop-filter: blur(10px);
}

.nav-link {
  @apply font-medium transition-all duration-300;
  position: relative;
}

.nav-link:hover {
  color: #a855f7 !important;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #a855f7, #ec4899);
  transition: width 0.3s ease;
}

.nav-link:hover:after,
.nav-link.nuxt-link-exact-active:after {
  width: 100%;
}

.nav-link.nuxt-link-exact-active {
  color: #a855f7 !important;
  font-weight: 600;
}

.dropdown-link {
  @apply block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-purple-600 transition-colors duration-200;
}

.cta-phone {
  @apply px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-l-lg hover:bg-white/20 transition-all duration-300;
  color: white !important;
}

.hero-navbar.scrolled .cta-phone {
  background: rgba(168, 85, 247, 0.1);
  border-color: rgba(168, 85, 247, 0.3);
  color: #8b5cf6 !important;
}

.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(168, 85, 247, 0.2);
  color: #7c3aed !important;
}

.cta-demo {
  padding: 0.5rem 1rem;
  color: white;
  border-radius: 0 0.5rem 0.5rem 0;
  transition: all 0.3s ease;
  transform: scale(1);
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
}

.cta-demo:hover {
  background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  transform: scale(1.05);
}


/* Content Views */
.content-view {
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-in-out;
}

.content-view.view-active {
  opacity: 1;
  transform: translateY(0);
}

/* Hero Content Animations */
.content-view.view-active > * {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.content-view.view-active .badge {
  animation-delay: 0.2s;
}

.content-view.view-active .hero-title {
  animation-delay: 0.4s;
}

.content-view.view-active .hero-description {
  animation-delay: 0.6s;
}

.content-view.view-active .hero-stats {
  animation-delay: 0.8s;
}

.content-view.view-active .flex:last-child {
  animation-delay: 1s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Pulse Animation */
.pulse-animation {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* Floating Shapes */
.floating-shapes {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.shape {
  position: absolute;
  background: linear-gradient(
    45deg,
    rgba(168, 85, 247, 0.1),
    rgba(236, 72, 153, 0.1)
  );
  border-radius: 50%;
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
  top: 50%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 80px;
  height: 80px;
  bottom: 30%;
  left: 20%;
  animation-delay: 4s;
}

.shape-4 {
  width: 120px;
  height: 120px;
  bottom: 20%;
  right: 30%;
  animation-delay: 1s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(10deg);
  }
  66% {
    transform: translateY(10px) rotate(-10deg);
  }
}

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  color: white;
  border: none;
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  box-shadow: 0 4px 15px rgba(168, 85, 247, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  box-shadow: 0 8px 25px rgba(168, 85, 247, 0.6);
}

.btn-secondary {
  @apply bg-white/10 backdrop-blur-sm text-white border border-white/20;
}

.btn-secondary:hover {
  @apply bg-white/20;
}

/* Scroll Indicator */
.scroll-indicator {
  @apply flex flex-col items-center cursor-pointer;
  animation: bounce 2s infinite;
}

.mouse {
  @apply relative w-6 h-10 border-2 border-white/50 rounded-full;
}

.wheel {
  @apply absolute w-1 h-2 bg-white/70 rounded-full left-1/2 top-2 transform -translate-x-1/2;
  animation: scroll-wheel 2s infinite;
}

@keyframes scroll-wheel {
  0% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
  50% {
    opacity: 0.5;
    transform: translate(-50%, 8px);
  }
  100% {
    opacity: 1;
    transform: translate(-50%, 0);
  }
}

@keyframes bounce {
  0%,
  20%,
  53%,
  80%,
  100% {
    transform: translateY(0);
  }
  40%,
  43% {
    transform: translateY(-8px);
  }
  70% {
    transform: translateY(-4px);
  }
  90% {
    transform: translateY(-2px);
  }
}

/* Hero Stats */
.stat-item {
  @apply text-center;
}

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #a855f7;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #a855f7 !important;
    background: none !important;
  }
}

/* Mobile Hero Image */
.hero-visual-mobile {
  @apply relative text-center;
}

.hero-image-container-mobile {
  @apply relative inline-block;
}

.hero-image-wrapper-mobile {
  @apply relative w-full max-w-md mx-auto rounded-2xl overflow-hidden;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
}

.hero-image-mobile {
  @apply w-full h-auto object-cover;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .guide-performance-banner-wrapper {
    background-attachment: scroll;
  }

  .hero-section {
    padding: 4rem 0;
    min-height: auto;
  }

  .hero-content {
    text-align: center;
    width: 100%;
    padding: 0 1rem;
  }

  .hero-title {
    font-size: 2.5rem;
    line-height: 1.2;
    margin: 0 auto 1.5rem;
    text-align: center;
  }

  .hero-description {
    text-align: center;
    font-size: 1.1rem;
    margin: 0 auto 2rem;
  }

  .hero-stats {
    flex-direction: row;
    flex-wrap: wrap;
    justify-content: center;
    gap: 2rem;
    margin: 0 auto 2rem;
  }
}

@media screen and (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }

  .hero-description {
    font-size: 1.1rem;
  }

  .btn {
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