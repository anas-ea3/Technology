<template>
  <div class="hero-banner-wrapper performance-view">
    <!-- Sticky Navbar integrated in hero -->
    <nav
      :class="
        'hero-navbar fixed top-0 w-full z-50 transition-all duration-300' +
        (scrolled
          ? ' bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/30 scrolled'
          : ' bg-transparent')
      "
    >
      <div class="container mx-auto px-4 xl:px-6">
        <div class="flex justify-between items-center py-4">
          <!-- Logo -->
          <div class="navbar-brand">
            <NuxtLink to="/" class="block">
              <img
                class="h-10 w-auto transition-all duration-300"
                :class="scrolled ? 'h-8' : 'h-10'"
                src="~/assets/logo.svg"
                alt="RadixHR Logo"
              />
            </NuxtLink>
          </div>

          <!-- Desktop Navigation -->
          <div class="hidden lg:flex items-center space-x-8">
            <NuxtLink
              to="/"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-white')"
            >
              Home
            </NuxtLink>
            <NuxtLink
              to="/why-radixhr"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-white')"
            >
              Why RadixHR
            </NuxtLink>
            <div class="relative group">
              <button
                :class="
                  'nav-link flex items-center ' +
                  (scrolled ? 'text-gray-800' : 'text-white')
                "
              >
                Product
                <font-awesome-icon
                  :icon="['fas', 'chevron-down']"
                  class="ml-1 text-xs"
                />
              </button>
              <div
                class="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300"
              >
                <div class="py-2">
                  <NuxtLink
                    to="/product/people-management"
                    class="dropdown-link"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'users']"
                      class="mr-3"
                    />
                    People Management
                  </NuxtLink>
                  <NuxtLink to="/product/payroll" class="dropdown-link">
                    <font-awesome-icon
                      :icon="['fas', 'money-check-dollar']"
                      class="mr-3"
                    />
                    Payroll
                  </NuxtLink>
                  <NuxtLink to="/product/performance" class="dropdown-link active">
                    <font-awesome-icon
                      :icon="['fas', 'chart-bar']"
                      class="mr-3"
                    />
                    Performance
                  </NuxtLink>
                </div>
              </div>
            </div>
            <NuxtLink
              to="/blogs"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-white')"
            >
              Blogs
            </NuxtLink>
            <NuxtLink
              to="/contact"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-white')"
            >
              Contact
            </NuxtLink>
          </div>

          <!-- CTA Buttons -->
          <div class="hidden lg:flex items-center space-x-4">
            <a href="tel:+971528621714" class="cta-phone">
              <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
              +971 52 86 21714
            </a>
            <NuxtLink to="/contact" class="cta-demo">
              <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-2" />
              Schedule Demo
            </NuxtLink>
          </div>

          <!-- Mobile Menu Button -->
          <button
            class="lg:hidden mobile-menu-btn"
            :class="scrolled ? 'text-gray-800' : 'text-white'"
            @click="toggleMobileMenu"
          >
            <font-awesome-icon :icon="['fas', 'bars']" class="text-xl" />
          </button>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <div
      class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <!-- Background Overlay -->
      <div
        class="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 z-10"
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

      <!-- Hero Content -->
      <div class="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left Column - Text Content -->
          <div class="text-white hero-content">
            <div class="content-view performance-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center">
                  <div
                    class="w-2 h-2 bg-green-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  Performance Management Suite
                </h5>
              </div>

              <h1
                class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              >
                Transform
                <span class="text-gradient-safe bg-gradient-to-r from-purple-400 to-pink-400">Performance</span><br />
                Management
              </h1>

              <p
                class="hero-description text-xl text-gray-200 mb-8 max-w-lg leading-relaxed"
              >
                Drive employee growth with data-driven insights and streamlined
                reviews. Empower your team with comprehensive performance tracking,
                goal management, and continuous feedback loops.
              </p>

              <div class="flex flex-col sm:flex-row gap-4">
                <NuxtLink to="/contact">
                  <button class="btn btn-primary group">
                    <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                    Start Free Trial
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </NuxtLink>
                <NuxtLink to="/contact">
                  <button class="btn btn-secondary">
                    <font-awesome-icon
                      :icon="['fas', 'calendar']"
                      class="mr-2"
                    />
                    Schedule Demo
                  </button>
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Right Column - Performance Dashboard Mockup -->
          <div class="hidden lg:block hero-visual">
            <div class="dashboard-preview performance-dashboard view-active">
              <!-- Floating Performance Dashboard -->
              <div class="performance-mockup">
                <!-- Main Dashboard Card -->
                <div class="dashboard-card main-card">
                  <div class="card-header">
                    <div class="flex items-center justify-between">
                      <h3 class="text-white font-semibold text-lg">
                        Performance Dashboard
                      </h3>
                      <div class="status-indicator">
                        <div
                          class="w-2 h-2 bg-green-400 rounded-full pulse-animation"
                        ></div>
                        <span class="text-xs text-gray-300 ml-2"
                          >Live Tracking</span
                        >
                      </div>
                    </div>
                  </div>

                  <div class="card-content">
                    <!-- Performance Stats -->
                    <div class="performance-stats grid grid-cols-2 gap-4 mb-6">
                      <div class="stat-card">
                        <div class="stat-icon performance-icon">
                          <font-awesome-icon :icon="['fas', 'chart-line']" />

                        </div>
                        <div class="stat-info">
                          <div class="stat-number">87%</div>
                          <div class="stat-label">Goal Completion</div>
                        </div>
                      </div>
                      
                      <div class="stat-card">
                        <div class="stat-icon feedback-icon">
                          <font-awesome-icon :icon="['fas', 'comments']" />
                        </div>
                        <div class="stat-info">
                          <div class="stat-number">94%</div>
                          <div class="stat-label">Feedback Score</div>
                        </div>
                      </div>
                    </div>

                    <!-- Progress Circles -->
                    <div class="progress-section">
                      <h4 class="text-white text-sm font-medium mb-3">
                        Team Performance
                      </h4>
                      <div class="progress-circles flex items-center justify-between">
                        <div class="progress-item">
                          <div class="circular-progress" :style="circularProgress1">
                            <div class="progress-text">85%</div>
                          </div>
                          <span class="progress-label">Development</span>
                        </div>
                        <div class="progress-item">
                          <div class="circular-progress" :style="circularProgress2">
                            <div class="progress-text">92%</div>
                          </div>
                          <span class="progress-label">Reviews</span>
                        </div>
                        <div class="progress-item">
                          <div class="circular-progress" :style="circularProgress3">
                            <div class="progress-text">78%</div>
                          </div>
                          <span class="progress-label">Goals</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Floating Feature Cards -->
                <div class="floating-cards">
                  <div class="feature-card card-1" :class="{ active: activeCard === 0 }">
                    <div class="card-icon goal-icon">
                      <font-awesome-icon :icon="['fas', 'bullseye']" />
                    </div>
                    <div class="card-title">Goal Tracking</div>
                    <div class="card-metric">SMART Goals</div>
                  </div>

                  <div class="feature-card card-2" :class="{ active: activeCard === 1 }">
                    <div class="card-icon review-icon">
                      <font-awesome-icon :icon="['fas', 'clipboard-check']" />
                    </div>
                    <div class="card-title">360° Reviews</div>
                    <div class="card-metric">Automated</div>
                  </div>

                  <div class="feature-card card-3" :class="{ active: activeCard === 2 }">
                    <div class="card-icon analytics-icon">
                      <font-awesome-icon :icon="['fas', 'chart-line']" />
                    </div>
                    <div class="card-title">Analytics</div>
                    <div class="card-metric">Real-time</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicator -->
      <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div class="scroll-indicator">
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
  name: 'PerformanceHero',
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
      activeCard: 0,
      cardRotationInterval: null as NodeJS.Timeout | null,
      isClient: false,
      isHydrated: false,
    }
  },
  computed: {
    circularProgress1() {
      const circumference = 2 * Math.PI * 20
      const offset = circumference - (85 / 100) * circumference
      return {
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset: offset,
      }
    },
    circularProgress2() {
      const circumference = 2 * Math.PI * 20
      const offset = circumference - (92 / 100) * circumference
      return {
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset: offset,
      }
    },
    circularProgress3() {
      const circumference = 2 * Math.PI * 20
      const offset = circumference - (78 / 100) * circumference
      return {
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset: offset,
      }
    },
  },
  mounted() {
    // Mark as client-side and properly hydrated
    this.isClient = true
    this.$nextTick(() => {
      this.isHydrated = true
      // Initialize client-side functionality after hydration
      this.initializeClientFeatures()
    })
  },
  beforeDestroy() {
    this.cleanupClientFeatures()
  },
  methods: {
    initializeClientFeatures() {
      // Only initialize after proper hydration
      if (this.isClient && typeof window !== 'undefined') {
        window.addEventListener('scroll', this.handleScroll)
        this.startCardRotation()
        
        // Force initial state check
        this.handleScroll()
      }
    },
    cleanupClientFeatures() {
      if (typeof window !== 'undefined') {
        window.removeEventListener('scroll', this.handleScroll)
      }
      this.stopCardRotation()
    },
    handleScroll() {
      if (typeof window !== 'undefined') {
        this.scrolled = window.scrollY > 50
      }
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    startCardRotation() {
      // Clear any existing interval first
      this.stopCardRotation()
      
      // Only start if client-side and hydrated
      if (this.isClient && this.isHydrated) {
        this.cardRotationInterval = setInterval(() => {
          this.activeCard = (this.activeCard + 1) % 3
        }, 3000)
      }
    },
    stopCardRotation() {
      if (this.cardRotationInterval) {
        clearInterval(this.cardRotationInterval)
        this.cardRotationInterval = null
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Hero Banner Wrapper - Ultra-Safe SSR/Hydration */
.hero-banner-wrapper {
  /* Triple-layer background approach for maximum reliability */
  /* Layer 1: Solid fallback */
  background-color: #9333ea !important;
  
  /* Layer 2: Primary gradient */
  background-image: linear-gradient(135deg, #9333ea 0%, #a855f7 25%, #7c3aed 50%, #8b5cf6 75%, #a855f7 100%) !important;
  min-height: 100vh;
  position: relative;
}

/* Force grape gradient on all possible selectors */
.performance-view .hero-banner-wrapper,
.hero-banner-wrapper.performance-view,
div.hero-banner-wrapper {
  background: linear-gradient(135deg, #9333ea 0%, #a855f7 25%, #7c3aed 50%, #8b5cf6 75%, #a855f7 100%) !important;
  background-color: #9333ea !important;
}

/* Layer 3: Pseudo-element backup with higher z-index */
.hero-banner-wrapper::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #9333ea 0%, #a855f7 25%, #7c3aed 50%, #8b5cf6 75%, #a855f7 100%) !important;
  z-index: 1;
  pointer-events: none;
}

/* Ensure content stays above background */
.hero-banner-wrapper > * {
  position: relative;
  z-index: 2;
}

/* Additional hydration-safe layer */
.hero-banner-wrapper::after {
  content: '';
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #9333ea 0%, #a855f7 25%, #7c3aed 50%, #8b5cf6 75%, #a855f7 100%) !important;
  z-index: -2;
  pointer-events: none;
}

/* Navigation Styles - Sticky without color changes */
.hero-navbar {
  backdrop-filter: blur(10px);
  position: sticky !important;
  top: 0 !important;
  z-index: 50 !important;
}

.nav-link {
  @apply font-medium transition-all duration-300;
  position: relative;
}

.nav-link:hover {
  color: #703a95 !important;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: #703a95;
  transition: width 0.3s ease;
}

.nav-link:hover:after,
.nav-link.active:after {
  width: 100%;
}

.dropdown-link {
  @apply block px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors duration-200;
  color: #374151;
}

.dropdown-link:hover {
  color: #703a95 !important;
}

.dropdown-link.active {
  background-color: #f1ebf4 !important;
  color: #703a95 !important;
  font-weight: 500;
}

.cta-phone {
  @apply px-4 py-2 backdrop-blur-sm text-white border rounded-l-lg transition-all duration-300;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

/* Ensure phone number stays visible when scrolled */
.hero-navbar.scrolled .cta-phone {
  background: rgba(112, 58, 149, 0.1);
  border-color: rgba(112, 58, 149, 0.3);
  color: #703a95 !important;
}

.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(112, 58, 149, 0.2);
  color: #532b6e !important;
}

.cta-phone:hover {
  background: rgba(255, 255, 255, 0.2);
}

.cta-demo {
  /* Force production-safe styling with explicit values */
  padding: 0.5rem 1rem !important;
  background: #703a95 !important;
  color: #ffffff !important;
  border-top-right-radius: 0.5rem !important;
  border-bottom-right-radius: 0.5rem !important;
  transition: all 0.3s ease !important;
  transform: scale(1) !important;
  display: inline-flex !important;
  align-items: center !important;
  text-decoration: none !important;
  border: none !important;
  position: relative !important;
  z-index: 100 !important;
  white-space: nowrap !important;
}

.cta-demo:hover {
  background: #532b6e !important;
  transform: scale(1.05) !important;
  color: #ffffff !important;
}

/* Force visibility during scroll states */
.hero-navbar.scrolled .cta-demo {
  background: #703a95 !important;
  color: #ffffff !important;
  opacity: 1 !important;
  visibility: visible !important;
}

.hero-navbar.scrolled .cta-demo:hover {
  background: #532b6e !important;
  color: #ffffff !important;
}

/* Hero Content Animations */
.content-view {
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-in-out;
}

.content-view.view-active {
  opacity: 1;
  transform: translateY(0);
}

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

.content-view.view-active .flex:last-child {
  animation-delay: 0.8s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Dashboard Preview */
.dashboard-preview {
  position: relative;
  height: 500px;
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-in-out;
}

.dashboard-preview.view-active {
  opacity: 1;
  transform: translateY(0);
}

.performance-mockup {
  position: relative;
  width: 100%;
  height: 100%;
  animation: float 6s ease-in-out infinite;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

.dashboard-card {
  @apply backdrop-blur-md rounded-2xl border;
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.2);
  padding: 2rem;
  max-width: 400px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
  animation: slideInRight 1s ease-out forwards;
  animation-delay: 0.8s;
  opacity: 0;
}

@keyframes slideInRight {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.card-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.performance-stats {
  margin-bottom: 2rem;
}

.stat-card {
  @apply flex items-center gap-3 p-3 rounded-lg;
  background: rgba(255, 255, 255, 0.05);
}

.stat-icon {
  @apply w-10 h-10 rounded-full flex items-center justify-center text-white;
}

.performance-icon {
  background: linear-gradient(135deg, #a855f7, #9333ea);
}

.feedback-icon {
  background: linear-gradient(135deg, #ec4899, #be185d);
}

.stat-number {
  @apply text-xl font-bold text-white;
}

.stat-label {
  @apply text-sm text-gray-300;
}

/* Progress Circles */
.progress-circles {
  gap: 2rem;
}

.progress-item {
  @apply flex flex-col items-center;
}

.circular-progress {
  position: relative;
  width: 60px;
  height: 60px;
}

.circular-progress::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid rgba(255, 255, 255, 0.1);
}

.circular-progress::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 3px solid transparent;
  border-top-color: #a855f7;
  transform: rotate(-90deg);
  transition: stroke-dashoffset 2s ease-out;
}

.progress-text {
  @apply absolute inset-0 flex items-center justify-center text-white text-sm font-bold;
}

.progress-label {
  @apply text-xs text-gray-300 mt-2;
}

/* Floating Cards */
.floating-cards {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.feature-card {
  @apply absolute backdrop-blur-md rounded-xl border p-4 w-40;
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.25);
  opacity: 0;
  transform: scale(0.8) translateY(20px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.feature-card.active {
  opacity: 1;
  transform: scale(1) translateY(0);
}

.card-1 {
  top: -20px;
  right: -60px;
}

.card-2 {
  top: 180px;
  right: -80px;
}

.card-3 {
  bottom: 20px;
  left: -60px;
}

.card-icon {
  @apply w-10 h-10 rounded-full flex items-center justify-center mb-2 text-white;
}

.goal-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.review-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.analytics-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.card-title {
  @apply text-white font-semibold text-sm mb-1;
}

.card-metric {
  @apply text-purple-300 font-bold text-xs;
}

/* Floating Shapes */
.floating-shapes {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.shape {
  position: absolute;
  background: linear-gradient(45deg, rgba(168, 85, 247, 0.1), rgba(236, 72, 153, 0.1));
  border-radius: 50%;
  animation: float 8s ease-in-out infinite;
}

.shape-1 {
  width: 120px;
  height: 120px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 80px;
  height: 80px;
  top: 60%;
  right: 20%;
  animation-delay: 2s;
}

.shape-3 {
  width: 100px;
  height: 100px;
  bottom: 30%;
  left: 15%;
  animation-delay: 4s;
}

.shape-4 {
  width: 60px;
  height: 60px;
  bottom: 10%;
  right: 30%;
  animation-delay: 1s;
}

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

/* Text Gradient Safe - Production Compatible */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #a855f7 !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #a855f7, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  -moz-background-clip: text !important;
  -moz-text-fill-color: transparent !important;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #a855f7 !important;
    background: none !important;
    -webkit-text-fill-color: initial !important;
    -moz-text-fill-color: initial !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #a855f7 !important;
  }
}

.btn-primary {
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(168, 85, 247, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  box-shadow: 0 8px 25px rgba(168, 85, 247, 0.6);
}

.btn-secondary {
  @apply backdrop-blur-sm text-white border;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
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
  @apply absolute w-1 h-2 rounded-full left-1/2 top-2 transform -translate-x-1/2;
  background: rgba(255, 255, 255, 0.7);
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
  0%, 20%, 53%, 80%, 100% {
    transform: translateY(0);
  }
  40%, 43% {
    transform: translateY(-8px);
  }
  70% {
    transform: translateY(-4px);
  }
  90% {
    transform: translateY(-2px);
  }
}

/* Pulse Animation */
.pulse-animation {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .hero-section {
    padding-top: 6rem;
  }

  .hero-title {
    font-size: 3rem;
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
}
</style>