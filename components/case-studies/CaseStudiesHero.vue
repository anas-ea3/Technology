<template>
  <div class="hero-banner-wrapper case-studies-view">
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
    <div class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden">
      <!-- Background Overlay -->
      <div
        class="absolute inset-0 z-10"
        style="background: linear-gradient(to right, rgba(0, 0, 0, 0.8), rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.4)) !important;"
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
      <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left Column - Text Content -->
          <div class="text-white hero-content">
            <div class="content-view case-study-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center">
                  <div
                    class="w-2 h-2 bg-green-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  Client Success Stories
                </h5>
              </div>

              <h1
                class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              >
                Real Results from
                <span
                  class="text-gradient-safe"
                  >Real Companies</span
                ><br />
                Making a Difference
              </h1>

              <p
                class="hero-description text-xl text-gray-200 mb-8 max-w-lg leading-relaxed"
              >
                Discover how RadixHR has transformed HR operations for businesses across the UAE, delivering measurable results and driving growth through innovative solutions.
              </p>

              <div class="hero-stats flex items-center space-x-8 mb-8">
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">50+</div>
                  <div class="text-sm text-gray-300">Success Stories</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">95%</div>
                  <div class="text-sm text-gray-300">Client Satisfaction</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">60%</div>
                  <div class="text-sm text-gray-300">Time Savings</div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4">
                <NuxtLink to="/contact">
                  <button class="btn btn-primary group">
                    <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                    Download Case Studies
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </NuxtLink>
                <NuxtLink to="/contact">
                  <button class="btn btn-secondary">
                    <font-awesome-icon
                      :icon="['fas', 'phone']"
                      class="mr-2"
                    />
                    Schedule a Call
                  </button>
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Right Column - Success Visualization -->
          <div class="hidden lg:block hero-visual">
            <div class="dashboard-preview case-study-dashboard view-active">
              <!-- Success Metrics Dashboard -->
              <div class="dashboard-card main-card success-card">
                <div class="card-header">
                  <div class="flex items-center justify-between">
                    <h3
                      class="text-white font-semibold text-lg flex items-center"
                    >
                      <font-awesome-icon
                        :icon="['fas', 'chart-line']"
                        class="mr-2 text-green-400"
                      />
                      Success Dashboard
                    </h3>
                    <div class="status-indicator">
                      <div
                        class="w-2 h-2 bg-green-400 rounded-full pulse-animation"
                      ></div>
                      <span class="text-xs text-gray-300 ml-2">Live Results</span>
                    </div>
                  </div>
                </div>

                <div class="card-content">
                  <!-- Success Stats Grid -->
                  <div class="stats-grid-enhanced">
                    <div class="stat-box-large">
                      <div class="stat-icon success-companies">
                        <font-awesome-icon
                          :icon="['fas', 'building']"
                          class="text-green-400"
                        />
                      </div>
                      <div>
                        <div class="stat-number">50+</div>
                        <div class="stat-label">Companies Transformed</div>
                        <div class="stat-trend positive">+15 this quarter</div>
                      </div>
                    </div>

                    <div class="stat-box-large">
                      <div class="stat-icon success-satisfaction">
                        <font-awesome-icon
                          :icon="['fas', 'heart']"
                          class="text-red-400"
                        />
                      </div>
                      <div>
                        <div class="stat-number">95%</div>
                        <div class="stat-label">Client Satisfaction</div>
                        <div class="stat-trend positive">+5% vs last year</div>
                      </div>
                    </div>
                  </div>

                  <!-- Industry Overview -->
                  <div class="departments-overview">
                    <h4 class="text-white text-sm font-medium mb-3">
                      Industry Impact
                    </h4>
                    <div class="dept-bars">
                      <div class="dept-bar">
                        <span class="dept-name">IT/Tech</span>
                        <div class="progress-bar">
                          <div class="progress progress-88"></div>
                        </div>
                        <span class="dept-score">88%</span>
                      </div>
                      <div class="dept-bar">
                        <span class="dept-name">Manufacturing</span>
                        <div class="progress-bar">
                          <div class="progress progress-92"></div>
                        </div>
                        <span class="dept-score">92%</span>
                      </div>
                      <div class="dept-bar">
                        <span class="dept-name">Healthcare</span>
                        <div class="progress-bar">
                          <div class="progress progress-85"></div>
                        </div>
                        <span class="dept-score">85%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Enhanced Decorative Elements -->
              <div class="dashboard-glow dashboard-glow-1 success-glow"></div>
              <div class="dashboard-glow dashboard-glow-2 success-glow"></div>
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
          <div class="text-white text-sm mt-2">Explore</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CaseStudiesHero',
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    setTimeout(() => {
      this.startCounterAnimation()
    }, 1000)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      this.scrolled = window.scrollY > 50
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    startCounterAnimation() {
      const counters = document.querySelectorAll('.counter-animation')
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0')
        let current = 0
        const increment = target / 60
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            counter.textContent = target + (target === 50 ? '+' : '')
            clearInterval(timer)
          } else {
            counter.textContent =
              Math.floor(current) + (target === 50 ? '+' : '')
          }
        }, 16)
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

.hero-banner-wrapper.case-studies-view {
  background-image: url('https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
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
  color: #703a95 !important;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #703a95, #5b2d75);
  transition: width 0.3s ease;
}

.nav-link:hover:after,
.nav-link.nuxt-link-exact-active:after {
  width: 100%;
}

.nav-link.nuxt-link-exact-active {
  color: #703a95 !important;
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
  background: rgba(112, 58, 149, 0.1);
  border-color: rgba(112, 58, 149, 0.3);
  color: #703a95 !important;
}

.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(112, 58, 149, 0.2);
  color: #5b2d75 !important;
}

.cta-demo {
  @apply px-4 py-2 text-white rounded-r-lg transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
}

/* Success Card Styling */
.success-card {
  border-color: rgba(112, 58, 149, 0.3);
  background: rgba(112, 58, 149, 0.08);
  box-shadow: 0 25px 50px -12px rgba(112, 58, 149, 0.2);
}

/* Success Icons */
.success-companies {
  background: linear-gradient(135deg, #703a95, #5b2d75) !important;
}

.success-satisfaction {
  background: linear-gradient(135deg, #dc2626, #b91c1c) !important;
}

/* Success Glow */
.success-glow {
  background: linear-gradient(
    45deg,
    rgba(112, 58, 149, 0.3),
    rgba(91, 45, 117, 0.3)
  ) !important;
}

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #703a95, #5b2d75);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #703a95;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #703a95 !important;
    background: none !important;
  }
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

/* Dashboard Views */
.hero-visual {
  position: relative;
  margin-top: 2rem;
  height: 400px;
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
  backdrop-filter: blur(10px);
  border-radius: 2rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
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
  display: flex;
  align-items: center;
}

.card-content {
  color: white;
}

/* Enhanced Stats Grid */
.stats-grid-enhanced {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.stat-box-large {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem;
  border-radius: 0.5rem;
  background: rgba(255, 255, 255, 0.05);
}

.stat-icon {
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.1);
}

.stat-number {
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.875rem;
  color: #d1d5db;
  margin-bottom: 0.25rem;
}

.stat-trend {
  font-size: 0.75rem;
  font-weight: 500;
}

.stat-trend.positive {
  color: #10b981;
}

/* Department Overview */
.departments-overview {
  margin-top: 1.5rem;
}

.dept-bars {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.dept-bar {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.dept-name {
  font-size: 0.75rem;
  color: #d1d5db;
  width: 5rem;
  text-align: right;
}

.progress-bar {
  flex: 1;
  height: 0.5rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.1);
}

.progress {
  height: 100%;
  border-radius: 9999px;
  animation: progressGrow 2s ease-out forwards;
  animation-delay: 1.8s;
  width: 0;
}

.progress-88 {
  animation-delay: 1.8s;
  --progress-width: 88%;
  background: linear-gradient(to right, #3b82f6, #8b5cf6) !important;
}

.progress-92 {
  animation-delay: 2s;
  --progress-width: 92%;
  background: linear-gradient(to right, #3b82f6, #8b5cf6) !important;
}

.progress-85 {
  animation-delay: 2.2s;
  --progress-width: 85%;
  background: linear-gradient(to right, #3b82f6, #8b5cf6) !important;
}

@keyframes progressGrow {
  to {
    width: var(--progress-width, 0%);
  }
}

.dept-score {
  font-size: 0.75rem;
  color: white;
  font-weight: 500;
  width: 2.5rem;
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
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.shape {
  background: linear-gradient(
    45deg,
    rgba(112, 58, 149, 0.1),
    rgba(91, 45, 117, 0.1)
  ) !important;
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
  animation: glow1 3s ease-in-out infinite alternate;
  animation-delay: 2s;
  opacity: 0;
}

.dashboard-glow-2 {
  bottom: -30px;
  left: -30px;
  width: 80px;
  height: 80px;
  animation: glow2 4s ease-in-out infinite alternate;
  animation-delay: 2.5s;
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

/* Buttons */
.btn {
  padding: 1rem 2rem;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 1.125rem;
  transition: all 0.3s ease;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn:hover {
  transform: scale(1.05) translateY(-4px);
}

.btn-primary {
  color: white;
  border: none;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.4);
}

.btn-primary:hover {
  background: rgba(112, 58, 149, 0.8) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.3);
}

.btn-secondary {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(4px);
  color: white;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
}

/* Scroll Indicator */
.scroll-indicator {
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  animation: bounce 2s infinite;
}

.mouse {
  position: relative;
  width: 1.5rem;
  height: 2.5rem;
  border: 2px solid rgba(255, 255, 255, 0.5);
  border-radius: 9999px;
}

.wheel {
  position: absolute;
  width: 0.25rem;
  height: 0.5rem;
  background: rgba(255, 255, 255, 0.7);
  border-radius: 9999px;
  left: 50%;
  top: 0.5rem;
  transform: translateX(-50%);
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
  text-align: center;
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
    gap: 1rem;
  }

  .dashboard-preview {
    position: relative;
    top: 0;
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