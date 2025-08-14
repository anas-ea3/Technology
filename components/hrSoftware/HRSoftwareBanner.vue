<template>
  <div class="hero-banner-wrapper hr-software-view" :class="'hr-view'">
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
                      :icon="['fas', 'users-gear']"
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
                  <NuxtLink to="/product/attendance" class="dropdown-link">
                    <font-awesome-icon
                      :icon="['fas', 'calendar']"
                      class="mr-3"
                    />
                    Attendance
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
              Book Demo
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
      <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
        <div class="flex items-center justify-center min-h-[70vh]">
          <!-- Centered Text Content -->
          <div class="text-white hero-content text-center max-w-4xl mx-auto">
            <!-- HR Software View -->
            <div class="content-view hr-software-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center justify-center">
                  <div
                    class="w-2 h-2 bg-purple-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  Complete HR Software Suite
                </h5>
              </div>

              <h1 class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
                Comprehensive
                <span class="text-gradient-safe bg-gradient-to-r from-purple-400 to-pink-400">HR Software</span><br />
                for Modern Businesses
              </h1>

              <!-- Centered Description -->
              <div class="flex justify-center mb-8">
                <p
                  class="hero-description text-xl text-gray-200 max-w-2xl leading-relaxed text-center"
                >
                  Transform your HR operations with RadixHR's all-in-one software
                  solution. Streamline employee management, payroll, attendance,
                  performance tracking, and recruitment processes with intelligent
                  automation.
                </p>
              </div>

              <!-- Centered Stats -->
              <div class="flex justify-center mb-8">
                <div class="hero-stats flex items-center justify-center space-x-8">
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">6</div>
                    <div class="text-sm text-gray-300">Core Modules</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">Cloud</div>
                    <div class="text-sm text-gray-300">Based</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">UAE</div>
                    <div class="text-sm text-gray-300">Compliant</div>
                  </div>
                </div>
              </div>

              <!-- Centered Buttons -->
              <div class="flex justify-center">
                <div class="flex flex-col sm:flex-row gap-4">
                  <NuxtLink to="/contact">
                    <button class="btn btn-primary group mb-5 mr-16">
                      <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                      Start Free Trial
                      <font-awesome-icon
                        :icon="['fas', 'arrow-right']"
                        class="ml-2 group-hover:translate-x-1 transition-transform"
                      />
                    </button>
                  </NuxtLink>
                  <NuxtLink to="/why-radixhr">
                    <button class="btn btn-secondary mb-5 mr-10">
                      <font-awesome-icon
                        :icon="['fas', 'circle-play']"
                        class="mr-2"
                      />
                      Watch Demo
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
                  src="~/assets/images/Hr-Hero.png"
                  alt="HR Software Dashboard"
                  class="hero-image-mobile"
                />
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
  name: 'HRSoftwareBanner',
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
      activeCard: 0,
      cardRotationInterval: null as NodeJS.Timeout | null,
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this.startCardRotation()
    setTimeout(() => {
      this.startCounterAnimation()
    }, 1000)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
    this.stopCardRotation()
  },
  methods: {
    handleScroll() {
      this.scrolled = window.scrollY > 50
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    startCardRotation() {
      this.cardRotationInterval = setInterval(() => {
        this.activeCard = (this.activeCard + 1) % 3
      }, 3000) // Rotate every 3 seconds
    },
    stopCardRotation() {
      if (this.cardRotationInterval) {
        clearInterval(this.cardRotationInterval)
        this.cardRotationInterval = null
      }
    },
    startCounterAnimation() {
      const counters = document.querySelectorAll('.counter-animation')
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0')
        let current = 0
        const increment = target / 60 // 60 frames for 1 second
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            counter.textContent = target + (target === 500 ? '+' : '')
            clearInterval(timer)
          } else {
            counter.textContent =
              Math.floor(current) + (target === 500 ? '+' : '')
          }
        }, 16) // 60fps
      })
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Hero Banner Wrapper */
.hero-banner-wrapper {
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  min-height: 100vh;
  transition: background-image 1s ease-in-out;
}

.hero-banner-wrapper.hr-software-view {
  background-image: url('~/assets/images/Hr-Hero.png');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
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

/* Ensure phone number stays visible when scrolled */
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
  @apply px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-r-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105;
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

/* Hero Content Animations for active view only */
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

/* Hero Visual */
.hero-visual {
  position: relative;
  margin-top: 2rem;
  height: 500px;
}

/* Hero Image Container */
.hero-image-container {
  position: relative;
  width: 100%;
  height: 100%;
  animation: float 6s ease-in-out infinite;
}

.hero-image-wrapper {
  position: relative;
  width: 100%;
  height: 400px;
  border-radius: 20px;
  overflow: hidden;
  transform: perspective(1000px) rotateY(-5deg) rotateX(2deg);
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
  opacity: 0;
  animation: slideInRight 1s ease-out forwards;
  animation-delay: 0.8s;
}

.hero-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: center;
  transition: transform 0.3s ease;
}

.hero-image:hover {
  transform: scale(1.02);
}

.image-glow {
  position: absolute;
  inset: -20px;
  background: linear-gradient(45deg, rgba(168, 85, 247, 0.2), rgba(236, 72, 153, 0.2));
  border-radius: 30px;
  filter: blur(20px);
  z-index: -1;
  opacity: 0;
  animation: glowPulse 3s ease-in-out infinite;
  animation-delay: 2s;
}

@keyframes glowPulse {
  0%, 100% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

@keyframes slideInRight {
  to {
    opacity: 1;
    transform: perspective(1000px) rotateY(0deg) rotateX(0deg);
  }
}

/* Floating Features */
.floating-features {
  position: absolute;
  inset: 0;
  pointer-events: none;
}

.feature-card {
  @apply absolute backdrop-blur-md rounded-xl border p-4 w-48;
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

.feature-card-1 {
  top: -10px;
  right: -60px;
}

.feature-card-2 {
  top: 50%;
  left: -70px;
  transform-origin: center;
}

.feature-card-3 {
  bottom: -10px;
  right: -50px;
}

.dashboard-preview {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 400px;
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-in-out;
  pointer-events: none;
}

.dashboard-preview.view-active {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.dashboard-card {
  @apply backdrop-blur-md rounded-2xl border;
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.2);
  padding: 2rem;
  position: relative;
  overflow: hidden;
  transform: translateX(30px) scale(0.98);
  opacity: 0;
  animation: dashboardSlideIn 1s ease-out forwards;
  animation-delay: 0.5s;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
  z-index: 1;
  width: 100%;
  max-width: 350px;
}

@keyframes dashboardSlideIn {
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

/* Card styling */
.card-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.status-indicator {
  @apply flex items-center;
}

.card-content {
  color: white;
}

/* Enhanced Stats Grid */
.stats-grid-enhanced {
  @apply flex flex-col gap-4 mb-6;
}

.stat-box-large {
  @apply flex items-center gap-3 p-3 rounded-lg;
  background: rgba(255, 255, 255, 0.05);
}

.stat-icon {
  @apply w-10 h-10 rounded-full flex items-center justify-center;
  background: rgba(255, 255, 255, 0.1);
}

.stat-number {
  @apply text-2xl font-bold text-white mb-1;
}

.stat-label {
  @apply text-sm text-gray-300 mb-1;
}

.stat-trend {
  @apply text-xs font-medium;
}

.stat-trend.positive {
  @apply text-green-400;
}

/* Department Overview */
.departments-overview {
  margin-top: 1.5rem;
}

.dept-bars {
  @apply space-y-3;
}

.dept-bar {
  @apply flex items-center gap-3;
}

.dept-name {
  @apply text-xs text-gray-300 w-20 text-right;
}

.progress-bar {
  @apply flex-1 h-2 rounded-full;
  background: rgba(255, 255, 255, 0.1);
}

.progress {
  @apply h-full rounded-full bg-gradient-to-r from-purple-500 to-pink-500;
  animation: progressGrow 2s ease-out forwards;
  animation-delay: 1.8s;
  width: 0;
}

.progress-95 {
  animation-delay: 1.8s;
  --progress-width: 95%;
}
.progress-98 {
  animation-delay: 2s;
  --progress-width: 98%;
}
.progress-92 {
  animation-delay: 2.2s;
  --progress-width: 92%;
}

@keyframes progressGrow {
  to {
    width: var(--progress-width, 0%);
  }
}

.dept-score {
  @apply text-xs text-white font-medium w-10;
}

/* Rotating Cards Container */
.rotating-cards-container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 10;
}

.rotating-cards {
  position: relative;
  width: 100%;
  height: 100%;
}

.rotating-card {
  @apply absolute backdrop-blur-md rounded-xl border;
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.25);
  padding: 1.2rem;
  width: 220px;
  opacity: 0;
  transform: scale(0.8) translateY(20px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.rotating-card.active {
  opacity: 1;
  transform: scale(1) translateY(0);
}

/* Card Positioning */
.card-1 {
  top: -30px;
  right: -50px;
  transform-origin: center;
}

.card-2 {
  top: 80px;
  right: -80px;
  transform-origin: center;
}

.card-3 {
  top: 200px;
  right: -60px;
  transform-origin: center;
}

.card-4 {
  bottom: 80px;
  right: -70px;
  transform-origin: center;
}

.card-5 {
  bottom: -20px;
  left: -50px;
  transform-origin: center;
}

.card-6 {
  top: 150px;
  left: -80px;
  transform-origin: center;
}

/* Card Content */
.card-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center mb-3;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.employee-icon {
  @apply text-white;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.payroll-icon {
  @apply text-white;
  background: linear-gradient(135deg, #10b981, #059669);
}

.leave-icon {
  @apply text-white;
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.analytics-icon-new {
  @apply text-white;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.recruitment-icon {
  @apply text-white;
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.compliance-icon {
  @apply text-white;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
}

.card-title {
  @apply text-white font-semibold text-sm mb-2;
}

.card-metric {
  @apply text-purple-300 font-bold text-lg mb-2;
}

.card-desc {
  @apply text-gray-300 text-xs leading-relaxed;
}

/* Dashboard Glows */
.dashboard-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  pointer-events: none;
}

.dashboard-glow-1 {
  top: -50px;
  right: -50px;
  width: 100px;
  height: 100px;
  background: linear-gradient(
    45deg,
    rgba(168, 85, 247, 0.3),
    rgba(236, 72, 153, 0.3)
  );
  animation: glow1 3s ease-in-out infinite alternate;
  animation-delay: 2s;
  opacity: 0;
}

.dashboard-glow-2 {
  bottom: -30px;
  left: -30px;
  width: 80px;
  height: 80px;
  background: linear-gradient(
    45deg,
    rgba(59, 130, 246, 0.3),
    rgba(16, 185, 129, 0.3)
  );
  animation: glow2 4s ease-in-out infinite alternate;
  animation-delay: 2.5s;
  opacity: 0;
}

.dashboard-glow-3 {
  top: 50%;
  right: -40px;
  width: 60px;
  height: 60px;
  background: linear-gradient(
    45deg,
    rgba(245, 158, 11, 0.3),
    rgba(239, 68, 68, 0.3)
  );
  animation: glow1 5s ease-in-out infinite alternate;
  animation-delay: 3s;
  opacity: 0;
}

@keyframes glow1 {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 0.6;
    transform: scale(1.2);
  }
}

@keyframes glow2 {
  0% {
    opacity: 0;
    transform: scale(1.2);
  }
  100% {
    opacity: 0.4;
    transform: scale(0.8);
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
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.6);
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

/* HR User Image */
.hr-user-image {
  @apply relative;
}

.pulse-ring {
  @apply absolute inset-0 rounded-full border-2 border-purple-400;
  animation: pulse-ring 2s infinite;
}

@keyframes pulse-ring {
  0% {
    transform: scale(1);
    opacity: 1;
  }
  100% {
    transform: scale(1.5);
    opacity: 0;
  }
}

.hero-title-section {
  animation: slideInFromLeft 1s ease-out;
}

@keyframes slideInFromLeft {
  0% {
    opacity: 0;
    transform: translateX(-50px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #a855f7; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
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
  .hero-banner-wrapper {
    background-attachment: scroll;
  }

  .hero-section {
    padding-top: 6rem;
  }

  .hero-title {
    font-size: 3rem;
  }

  .hero-stats {
    flex-direction: column;
    space-x: 0;
    gap: 1rem;
  }

  .hero-image-wrapper {
    transform: none;
    height: 300px;
  }
  
  .floating-features {
    display: none;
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
  
  .hero-visual {
    display: block;
    height: auto;
    margin-top: 3rem;
  }
  
  .hero-image-wrapper {
    height: 250px;
    margin: 0 auto;
    max-width: 400px;
  }
}
</style>
