<template>
  <div class="hero-banner-wrapper self-service-view">
    <!-- Sticky Navbar integrated in hero -->
    <nav
      :class="
        'hero-navbar fixed top-0 w-full z-50 transition-all duration-300' +
        (scrolled
          ? ' bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/30'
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
                  <NuxtLink to="/product/performance" class="dropdown-link">
                    <font-awesome-icon
                      :icon="['fas', 'chart-bar']"
                      class="mr-3"
                    />
                    Performance
                  </NuxtLink>
                  <NuxtLink to="/product/self-service" class="dropdown-link active">
                    <font-awesome-icon
                      :icon="['fas', 'user-cog']"
                      class="mr-3"
                    />
                    Self-Service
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

      <!-- Digital Tech Background Elements -->
      <div class="absolute inset-0 z-5">
        <div class="tech-background">
          <!-- Circuit Lines -->
          <svg class="circuit-pattern" viewBox="0 0 800 600">
            <g stroke="rgba(6, 182, 212, 0.2)" stroke-width="1" fill="none">
              <path d="M0 300 L150 300 L150 200 L300 200" />
              <path d="M300 200 L400 200 L400 350 L550 350" />
              <path d="M550 350 L650 350 L650 150 L800 150" />
              <path d="M0 150 L100 150 L100 450 L250 450" />
              <path d="M250 450 L350 450 L350 100 L500 100" />
              <circle cx="150" cy="200" r="3" fill="rgba(6, 182, 212, 0.4)" />
              <circle cx="400" cy="350" r="3" fill="rgba(6, 182, 212, 0.4)" />
              <circle cx="650" cy="150" r="3" fill="rgba(6, 182, 212, 0.4)" />
            </g>
            <g class="pulse-nodes">
              <circle cx="150" cy="200" r="5" fill="rgba(14, 165, 233, 0.8)" />
              <circle cx="400" cy="350" r="5" fill="rgba(14, 165, 233, 0.8)" />
              <circle cx="650" cy="150" r="5" fill="rgba(14, 165, 233, 0.8)" />
            </g>
          </svg>
          
          <!-- Floating UI Elements -->
          <div class="ui-elements">
            <div class="ui-card ui-card-1">
              <div class="ui-header"></div>
              <div class="ui-content">
                <div class="ui-line"></div>
                <div class="ui-line short"></div>
              </div>
            </div>
            <div class="ui-card ui-card-2">
              <div class="ui-icon">📱</div>
            </div>
            <div class="ui-card ui-card-3">
              <div class="ui-chart"></div>
            </div>
          </div>
          
          <!-- Data Flow Particles -->
          <div class="data-particles">
            <div class="particle particle-1"></div>
            <div class="particle particle-2"></div>
            <div class="particle particle-3"></div>
            <div class="particle particle-4"></div>
          </div>
        </div>
      </div>

      <!-- Hero Content -->
      <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
        <div class="flex items-center justify-center min-h-[70vh]">
          <!-- Centered Text Content -->
          <div class="text-white hero-content text-center max-w-4xl mx-auto">
            <div class="content-view self-service-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center justify-center">
                  <div
                    class="w-2 h-2 bg-blue-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  Employee Self-Service Portal
                </h5>
              </div>

              <h1
                class="hero-title text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6"
              >
                Empower Your
                <span
                  class="text-gradient bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                  >Employees</span
                ><br />
                with Self-Service
              </h1>

              <p
                class="hero-description text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed"
              >
                Give your employees instant access to their HR information, payroll data, 
                leave management, and more. Our intuitive self-service portal reduces 
                HR workload while improving employee satisfaction.
              </p>

              <div class="flex flex-col sm:flex-row gap-4 justify-center">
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

          <!-- Right Column - Self-Service Portal Mockup -->
          <div class="hidden lg:block hero-visual">
            <div class="portal-preview self-service-portal view-active">
              <!-- Floating Self-Service Portal -->
              <div class="portal-mockup">
                <!-- Main Portal Card -->
                <div class="portal-card main-card">
                  <div class="card-header">
                    <div class="flex items-center justify-between">
                      <h3 class="text-white font-semibold text-lg">
                        Employee Portal
                      </h3>
                      <div class="user-info flex items-center">
                        <div class="user-avatar w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                          <font-awesome-icon :icon="['fas', 'user']" class="text-white text-sm" />
                        </div>
                        <span class="text-xs text-gray-300 ml-2">Sarah Ahmed</span>
                      </div>
                    </div>
                  </div>

                  <div class="card-content">
                    <!-- Quick Actions Grid -->
                    <div class="quick-actions grid grid-cols-2 gap-3 mb-6">
                      <div class="action-item bg-gradient-to-br from-blue-500/20 to-purple-500/20 p-3 rounded-lg border border-white/10">
                        <div class="flex items-center">
                          <div class="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                            <font-awesome-icon :icon="['fas', 'calendar-alt']" class="text-white text-xs" />
                          </div>
                          <div>
                            <div class="text-white text-sm font-medium">Leave</div>
                            <div class="text-gray-300 text-xs">12 days left</div>
                          </div>
                        </div>
                      </div>

                      <div class="action-item bg-gradient-to-br from-green-500/20 to-emerald-500/20 p-3 rounded-lg border border-white/10">
                        <div class="flex items-center">
                          <div class="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center mr-3">
                            <font-awesome-icon :icon="['fas', 'money-bill']" class="text-white text-xs" />
                          </div>
                          <div>
                            <div class="text-white text-sm font-medium">Payslip</div>
                            <div class="text-gray-300 text-xs">View latest</div>
                          </div>
                        </div>
                      </div>

                      <div class="action-item bg-gradient-to-br from-orange-500/20 to-amber-500/20 p-3 rounded-lg border border-white/10">
                        <div class="flex items-center">
                          <div class="w-8 h-8 bg-orange-500 rounded-lg flex items-center justify-center mr-3">
                            <font-awesome-icon :icon="['fas', 'user-edit']" class="text-white text-xs" />
                          </div>
                          <div>
                            <div class="text-white text-sm font-medium">Profile</div>
                            <div class="text-gray-300 text-xs">Update info</div>
                          </div>
                        </div>
                      </div>

                      <div class="action-item bg-gradient-to-br from-purple-500/20 to-violet-500/20 p-3 rounded-lg border border-white/10">
                        <div class="flex items-center">
                          <div class="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center mr-3">
                            <font-awesome-icon :icon="['fas', 'clock']" class="text-white text-xs" />
                          </div>
                          <div>
                            <div class="text-white text-sm font-medium">Timesheet</div>
                            <div class="text-gray-300 text-xs">38.5 hrs</div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <!-- Recent Activity -->
                    <div class="recent-activity">
                      <h4 class="text-white text-sm font-medium mb-3">
                        Recent Activity
                      </h4>
                      <div class="activity-list space-y-2">
                        <div class="activity-item flex items-center">
                          <div class="w-2 h-2 bg-green-400 rounded-full mr-3"></div>
                          <span class="text-gray-300 text-xs">Leave approved - Annual Leave</span>
                        </div>
                        <div class="activity-item flex items-center">
                          <div class="w-2 h-2 bg-blue-400 rounded-full mr-3"></div>
                          <span class="text-gray-300 text-xs">Payslip available for March</span>
                        </div>
                        <div class="activity-item flex items-center">
                          <div class="w-2 h-2 bg-orange-400 rounded-full mr-3"></div>
                          <span class="text-gray-300 text-xs">Profile updated successfully</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Floating Feature Cards -->
                <div class="floating-cards">
                  <div class="feature-card card-1" :class="{ active: activeCard === 0 }">
                    <div class="card-icon mobile-icon">
                      <font-awesome-icon :icon="['fas', 'mobile-alt']" />
                    </div>
                    <div class="card-title">Mobile Ready</div>
                    <div class="card-metric">24/7 Access</div>
                  </div>

                  <div class="feature-card card-2" :class="{ active: activeCard === 1 }">
                    <div class="card-icon security-icon">
                      <font-awesome-icon :icon="['fas', 'shield-alt']" />
                    </div>
                    <div class="card-title">Secure Access</div>
                    <div class="card-metric">Bank-Grade</div>
                  </div>

                  <div class="feature-card card-3" :class="{ active: activeCard === 2 }">
                    <div class="card-icon automation-icon">
                      <font-awesome-icon :icon="['fas', 'bolt']" />
                    </div>
                    <div class="card-title">Instant Updates</div>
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
  name: 'SelfServiceHero',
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
      }, 3000)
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
/* Hero Banner Wrapper */
.hero-banner-wrapper.self-service-view {
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 25%, #0ea5e9 50%, #06b6d4 75%, #67e8f9 100%);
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
  color: #3b82f6 !important;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #3b82f6, #8b5cf6);
  transition: width 0.3s ease;
}

.nav-link:hover:after,
.nav-link.active:after {
  width: 100%;
}

.dropdown-link {
  @apply block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-colors duration-200;
}

.dropdown-link.active {
  @apply bg-blue-50 text-blue-600 font-medium;
}

.cta-phone {
  @apply px-4 py-2 backdrop-blur-sm text-white border rounded-l-lg transition-all duration-300;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.cta-phone:hover {
  background: rgba(255, 255, 255, 0.2);
}

.cta-demo {
  @apply px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-r-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105;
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

/* Portal Preview */
.portal-preview {
  position: relative;
  height: 500px;
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-in-out;
}

.portal-preview.view-active {
  opacity: 1;
  transform: translateY(0);
}

.portal-mockup {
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

.portal-card {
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
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

/* Quick Actions Grid */
.quick-actions {
  margin-bottom: 1.5rem;
}

.action-item {
  transition: all 0.3s ease;
  cursor: pointer;
}

.action-item:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.1) !important;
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

.mobile-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.security-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.automation-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.card-title {
  @apply text-white font-semibold text-sm mb-1;
}

.card-metric {
  @apply text-blue-300 font-bold text-xs;
}

/* Tech Background Elements */
.tech-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.circuit-pattern {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.4;
}

.pulse-nodes circle {
  animation: pulseNode 3s ease-in-out infinite;
}

@keyframes pulseNode {
  0%, 100% {
    opacity: 0.4;
    r: 5;
  }
  50% {
    opacity: 1;
    r: 8;
  }
}

.ui-elements {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.ui-card {
  position: absolute;
  background: linear-gradient(135deg, rgba(6, 182, 212, 0.15), rgba(14, 165, 233, 0.2));
  border: 1px solid rgba(6, 182, 212, 0.3);
  border-radius: 12px;
  padding: 12px;
  backdrop-filter: blur(10px);
  animation: floatUI 6s ease-in-out infinite;
}

.ui-card-1 {
  top: 15%;
  left: 20%;
  width: 100px;
  height: 60px;
  animation-delay: 0s;
}

.ui-card-2 {
  top: 50%;
  right: 15%;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  animation-delay: 2s;
}

.ui-card-3 {
  bottom: 25%;
  left: 15%;
  width: 80px;
  height: 50px;
  animation-delay: 4s;
}

.ui-header {
  height: 8px;
  background: linear-gradient(90deg, rgba(6, 182, 212, 0.6), rgba(14, 165, 233, 0.4));
  border-radius: 4px;
  margin-bottom: 8px;
}

.ui-content {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.ui-line {
  height: 3px;
  background: rgba(6, 182, 212, 0.3);
  border-radius: 2px;
}

.ui-line.short {
  width: 60%;
}

.ui-icon {
  font-size: 20px;
  filter: grayscale(0.2) brightness(1.2);
}

.ui-chart {
  height: 100%;
  background: linear-gradient(135deg, 
    transparent 0%, 
    rgba(6, 182, 212, 0.2) 20%, 
    transparent 40%,
    rgba(6, 182, 212, 0.3) 60%,
    transparent 80%,
    rgba(6, 182, 212, 0.1) 100%
  );
  border-radius: 4px;
}

@keyframes floatUI {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-10px) rotate(1deg);
  }
  66% {
    transform: translateY(5px) rotate(-1deg);
  }
}

.data-particles {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(6, 182, 212, 0.8);
  border-radius: 50%;
  animation: particleFlow 4s linear infinite;
}

.particle-1 {
  top: 30%;
  left: 0;
  animation-delay: 0s;
}

.particle-2 {
  top: 60%;
  left: 0;
  animation-delay: 1s;
}

.particle-3 {
  top: 20%;
  left: 0;
  animation-delay: 2s;
}

.particle-4 {
  top: 70%;
  left: 0;
  animation-delay: 3s;
}

@keyframes particleFlow {
  0% {
    left: 0;
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    left: 100%;
    opacity: 0;
  }
}

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  @apply bg-gradient-to-r from-blue-500 to-purple-500 text-white border-none;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
}

.btn-primary:hover {
  @apply from-blue-600 to-purple-600;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.6);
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
    @apply text-3xl lg:text-4xl;
  }
}

@media screen and (max-width: 768px) {
  .hero-title {
    @apply text-3xl;
  }

  .hero-description {
    @apply text-lg;
  }

  .btn {
    @apply w-full justify-center;
  }
}
</style>