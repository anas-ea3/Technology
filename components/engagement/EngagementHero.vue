<template>
  <div class="hero-banner-wrapper engagement-view">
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
                  <NuxtLink to="/product/performance" class="dropdown-link">
                    <font-awesome-icon
                      :icon="['fas', 'chart-bar']"
                      class="mr-3"
                    />
                    Performance
                  </NuxtLink>
                  <NuxtLink to="/product/engagement" class="dropdown-link active">
                    <font-awesome-icon
                      :icon="['fas', 'heart']"
                      class="mr-3"
                    />
                    Engagement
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
        class="absolute inset-0 z-10"
        style="background: linear-gradient(90deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 50%, rgba(0,0,0,0.4) 100%) !important;"
      ></div>

      <!-- Engagement Background Elements -->
      <div class="absolute inset-0 z-5">
        <div class="engagement-background">
          <!-- Connection Network -->
          <svg class="connection-network" viewBox="0 0 800 600">
            <g stroke="rgba(20, 184, 166, 0.2)" stroke-width="1" fill="none">
              <!-- Network connections -->
              <path d="M100 150 L200 100 L300 180 L400 120 L500 200 L600 140 L700 220" />
              <path d="M150 300 L250 250 L350 330 L450 270 L550 350 L650 290" />
              <path d="M80 450 L180 400 L280 480 L380 420 L480 500 L580 440 L680 520" />
              <!-- Connecting lines between networks -->
              <path d="M200 100 L250 250" opacity="0.3" />
              <path d="M300 180 L350 330" opacity="0.3" />
              <path d="M400 120 L450 270" opacity="0.3" />
              <path d="M500 200 L550 350" opacity="0.3" />
            </g>
            <!-- Connection nodes -->
            <g class="connection-nodes">
              <circle cx="200" cy="100" r="4" fill="rgba(20, 184, 166, 0.6)" />
              <circle cx="300" cy="180" r="4" fill="rgba(20, 184, 166, 0.6)" />
              <circle cx="400" cy="120" r="4" fill="rgba(20, 184, 166, 0.6)" />
              <circle cx="500" cy="200" r="4" fill="rgba(20, 184, 166, 0.6)" />
              <circle cx="250" cy="250" r="4" fill="rgba(20, 184, 166, 0.6)" />
              <circle cx="350" cy="330" r="4" fill="rgba(20, 184, 166, 0.6)" />
              <circle cx="450" cy="270" r="4" fill="rgba(20, 184, 166, 0.6)" />
              <circle cx="550" cy="350" r="4" fill="rgba(20, 184, 166, 0.6)" />
            </g>
          </svg>
          
          <!-- Floating Engagement Elements -->
          <div class="engagement-elements">
            <div class="engagement-card card-1">
              <div class="card-icon">💡</div>
              <div class="card-text">Ideas</div>
            </div>
            <div class="engagement-card card-2">
              <div class="card-icon">🎯</div>
              <div class="card-text">Goals</div>
            </div>
            <div class="engagement-card card-3">
              <div class="card-icon">🤝</div>
              <div class="card-text">Teamwork</div>
            </div>
          </div>
          
          <!-- Pulse Waves -->
          <div class="pulse-waves">
            <div class="pulse-wave wave-1"></div>
            <div class="pulse-wave wave-2"></div>
            <div class="pulse-wave wave-3"></div>
          </div>
        </div>
      </div>

      <!-- Hero Content -->
      <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left Column - Text Content -->
          <div class="text-white hero-content">
            <div class="content-view engagement-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center">
                  <div
                    class="w-2 h-2 bg-teal-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  Employee Engagement Solutions
                </h5>
              </div>

              <h1
                class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              >
                Employee Engagement
                <span
                  class="text-gradient-safe bg-gradient-to-r from-teal-400 to-cyan-400 bg-clip-text text-transparent"
                  >Solutions</span
                >
              </h1>

              <p
                class="hero-description text-xl text-gray-200 mb-8 max-w-lg leading-relaxed"
              >
                Transform your workplace culture with data-driven engagement strategies 
                that boost productivity, retention, and employee satisfaction. Create a 
                thriving work environment where every team member feels valued and motivated.
              </p>

              <div class="hero-stats flex items-center space-x-8 mb-8">
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">92%</div>
                  <div class="text-sm text-gray-300">Satisfaction</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">85%</div>
                  <div class="text-sm text-gray-300">Retention</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">76%</div>
                  <div class="text-sm text-gray-300">Engagement</div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4 mb-5">
                <NuxtLink to="/contact">
                  <button class="btn btn-primary group">
                    <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                    Get Started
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

          <!-- Right Column - Engagement Hub Visualization -->
          <div class="hidden lg:block hero-visual">
            <div class="engagement-hub">
              <!-- Central Circle -->
              <div class="central-hub">
                <div class="inner-hub">
                  <!-- <font-awesome-icon :icon="['fas', 'heart']" class="text-4xl text-white" /> -->
                  <p class="text-sm font-semibold text-white mt-2">Employee<br>Engagement Solutions</p>
                </div>
              </div>

              <!-- Surrounding Statistics -->
              <div class="engagement-factors">
                <div class="factor factor-1">
                  <div class="factor-icon">
                    <font-awesome-icon :icon="['fas', 'chart-bar']" />
                  </div>
                  <div class="factor-stat">92%</div>
                </div>

                <div class="factor factor-2">
                  <div class="factor-icon">
                    <font-awesome-icon :icon="['fas', 'users']" />
                  </div>
                  <div class="factor-stat">88%</div>
                </div>

                <div class="factor factor-3">
                  <div class="factor-icon">
                    <font-awesome-icon :icon="['fas', 'chart-line']" />
                  </div>
                  <div class="factor-stat">85%</div>
                </div>

                <div class="factor factor-4">
                  <div class="factor-icon">
                    <font-awesome-icon :icon="['fas', 'award']" />
                  </div>
                  <div class="factor-stat">91%</div>
                </div>

                <div class="factor factor-5">
                  <div class="factor-icon">
                    <font-awesome-icon :icon="['fas', 'heart']" />
                  </div>
                  <div class="factor-stat">76%</div>
                </div>

                <div class="factor factor-6">
                  <div class="factor-icon">
                    <font-awesome-icon :icon="['fas', 'star']" />
                  </div>
                  <div class="factor-stat">94%</div>
                </div>
              </div>

              <!-- Connection Lines -->
              <svg class="connection-lines" viewBox="0 0 400 400">
                <g stroke="rgba(255, 255, 255, 0.3)" stroke-width="2" fill="none">
                  <line x1="200" y1="200" x2="200" y2="80" />
                  <line x1="200" y1="200" x2="320" y2="140" />
                  <line x1="200" y1="200" x2="320" y2="260" />
                  <line x1="200" y1="200" x2="200" y2="320" />
                  <line x1="200" y1="200" x2="80" y2="260" />
                  <line x1="200" y1="200" x2="80" y2="140" />
                </g>
                <!-- Animated pulse rings -->
                <g class="pulse-rings">
                  <circle cx="200" cy="200" r="60" stroke="rgba(20, 184, 166, 0.4)" stroke-width="1" fill="none" class="pulse-ring ring-1" />
                  <circle cx="200" cy="200" r="80" stroke="rgba(20, 184, 166, 0.3)" stroke-width="1" fill="none" class="pulse-ring ring-2" />
                  <circle cx="200" cy="200" r="100" stroke="rgba(20, 184, 166, 0.2)" stroke-width="1" fill="none" class="pulse-ring ring-3" />
                </g>
              </svg>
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
  name: 'EngagementHero',
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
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
  },
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for engagement colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #2dd4bf, #22d3ee);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #2dd4bf; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #2dd4bf !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #2dd4bf !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #2dd4bf !important;
  background: linear-gradient(135deg, #2dd4bf, #22d3ee) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}
/* Hero Banner Wrapper */
.hero-banner-wrapper.engagement-view {
  background: linear-gradient(135deg, #059669 0%, #10b981 25%, #14b8a6 50%, #06b6d4 75%, #0ea5e9 100%) !important;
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
  color: #14b8a6 !important;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #14b8a6, #06b6d4);
  transition: width 0.3s ease;
}

.nav-link:hover:after,
.nav-link.active:after {
  width: 100%;
}

.dropdown-link {
  @apply block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-teal-600 transition-colors duration-200;
}

.dropdown-link.active {
  @apply bg-teal-50 text-teal-600 font-medium;
}

.cta-phone {
  @apply px-4 py-2 backdrop-blur-sm border rounded-l-lg transition-all duration-300;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  color: white !important;
}

.cta-phone:hover {
  background: rgba(255, 255, 255, 0.2);
  color: white !important;
}

/* Ensure phone number stays visible when scrolled */
.hero-navbar.scrolled .cta-phone {
  background: rgba(20, 184, 166, 0.1);
  border-color: rgba(20, 184, 166, 0.3);
  color: #14b8a6 !important;
}

.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(20, 184, 166, 0.2);
  color: #0d9488 !important;
}

.cta-demo {
  background: linear-gradient(90deg, #0d9488 0%, #0891b2 100%) !important;
  color: white !important;
  border: none !important;
  @apply px-4 py-2 rounded-r-lg transition-all duration-300 transform hover:scale-105;
}

.cta-demo:hover {
  background: linear-gradient(90deg, #0f766e 0%, #075985 100%) !important;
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

/* Engagement Background Elements */
.engagement-background {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.connection-network {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.4;
}

.connection-nodes circle {
  animation: pulseNode 3s ease-in-out infinite;
}

@keyframes pulseNode {
  0%, 100% {
    opacity: 0.4;
    r: 4;
  }
  50% {
    opacity: 1;
    r: 7;
  }
}

.engagement-elements {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.engagement-card {
  position: absolute;
  background: linear-gradient(135deg, rgba(20, 184, 166, 0.15), rgba(6, 182, 212, 0.2));
  border: 1px solid rgba(20, 184, 166, 0.3);
  border-radius: 16px;
  padding: 16px;
  backdrop-filter: blur(10px);
  animation: floatCard 6s ease-in-out infinite;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.card-1 {
  top: 15%;
  left: 10%;
  animation-delay: 0s;
}

.card-2 {
  top: 25%;
  right: 15%;
  animation-delay: 1.5s;
}

.card-3 {
  bottom: 35%;
  left: 15%;
  animation-delay: 3s;
}

.card-4 {
  bottom: 20%;
  right: 25%;
  animation-delay: 4.5s;
}

.card-icon {
  font-size: 24px;
  margin-bottom: 8px;
}

.card-text {
  color: rgba(255, 255, 255, 0.9);
  font-size: 12px;
  font-weight: 600;
}

@keyframes floatCard {
  0%, 100% {
    transform: translateY(0px) scale(1);
  }
  50% {
    transform: translateY(-15px) scale(1.05);
  }
}

.pulse-waves {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.pulse-wave {
  position: absolute;
  border: 2px solid rgba(20, 184, 166, 0.3);
  border-radius: 50%;
  animation: pulseWave 4s ease-out infinite;
}

.wave-1 {
  width: 100px;
  height: 100px;
  animation-delay: 0s;
}

.wave-2 {
  width: 200px;
  height: 200px;
  animation-delay: 1s;
}

.wave-3 {
  width: 300px;
  height: 300px;
  animation-delay: 2s;
}

@keyframes pulseWave {
  0% {
    opacity: 0.8;
    transform: translate(-50%, -50%) scale(0);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1);
  }
}

/* Engagement Hub Visualization */
.engagement-hub {
  position: relative;
  width: 400px;
  height: 400px;
  margin: 0 auto;
  animation: float 6s ease-in-out infinite;
}

.central-hub {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, rgba(20, 184, 166, 0.25), rgba(6, 182, 212, 0.2));
  border: 3px solid rgba(20, 184, 166, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  animation: centralPulse 3s ease-in-out infinite;
  backdrop-filter: blur(20px);
  box-shadow: 0 8px 30px rgba(20, 184, 166, 0.3);
}

.inner-hub {
  text-align: center;
  color: white;
}

@keyframes centralPulse {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
    box-shadow: 0 8px 30px rgba(20, 184, 166, 0.3), 0 0 0 0 rgba(20, 184, 166, 0.4);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.05);
    box-shadow: 0 12px 40px rgba(20, 184, 166, 0.4), 0 0 0 20px rgba(20, 184, 166, 0);
  }
}

.engagement-factors {
  position: relative;
  width: 100%;
  height: 100%;
}

.factor {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: factorFloat 4s ease-in-out infinite;
}

.factor-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.25), rgba(255, 255, 255, 0.15));
  border: 2px solid rgba(20, 184, 166, 0.6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #14b8a6;
  margin-bottom: 6px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
  backdrop-filter: blur(15px);
  transition: all 0.3s ease;
}

.factor-icon:hover {
  transform: scale(1.1);
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0.25));
  border-color: rgba(20, 184, 166, 0.8);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.factor-stat {
  font-size: 16px;
  font-weight: bold;
  color: white;
  background: rgba(20, 184, 166, 0.2);
  padding: 4px 10px;
  border-radius: 12px;
  border: 1px solid rgba(20, 184, 166, 0.4);
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* Factor positioning */
.factor-1 {
  top: 6px;
  left: 45%;
  transform: translateX(-50%);
  animation-delay: 0s;
}

.factor-2 {
  top: 80px;
  right: 20px;
  animation-delay: 0.5s;
}

.factor-3 {
  bottom: 80px;
  right: 20px;
  animation-delay: 1s;
}

.factor-4 {
  bottom: -15px;
  left: 45%;
  transform: translateX(-50%);
  animation-delay: 1.5s;
}

.factor-5 {
  bottom: 80px;
  left: 20px;
  animation-delay: 2s;
}

.factor-6 {
  top: 80px;
  left: 20px;
  animation-delay: 2.5s;
}

@keyframes factorFloat {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.connection-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

.pulse-rings {
  animation: ringPulse 4s ease-in-out infinite;
}

.pulse-ring {
  animation: ringExpand 4s ease-in-out infinite;
}

.ring-1 {
  animation-delay: 0s;
}

.ring-2 {
  animation-delay: 1s;
}

.ring-3 {
  animation-delay: 2s;
}

@keyframes ringExpand {
  0%, 100% {
    opacity: 0.6;
    r: 60;
  }
  50% {
    opacity: 0.2;
    r: 120;
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  background: linear-gradient(90deg, #0d9488 0%, #0891b2 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(20, 184, 166, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #0f766e 0%, #075985 100%) !important;
  box-shadow: 0 8px 25px rgba(20, 184, 166, 0.6);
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

/* Hero Stats */
.stat-item {
  @apply text-center;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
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

  .engagement-hub {
    width: 300px;
    height: 300px;
  }

  .central-hub {
    width: 100px;
    height: 100px;
  }

  .inner-hub .text-4xl {
    font-size: 2rem;
  }

  .factor-icon {
    width: 45px;
    height: 45px;
    font-size: 16px;
  }

  .factor-stat {
    font-size: 14px;
    padding: 3px 8px;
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

  .engagement-elements {
    display: none;
  }

  .engagement-hub {
    width: 280px;
    height: 280px;
  }

  .central-hub {
    width: 80px;
    height: 80px;
  }

  .inner-hub .text-4xl {
    font-size: 1.5rem;
  }

  .inner-hub p {
    font-size: 10px;
  }

  .factor-icon {
    width: 38px;
    height: 38px;
    font-size: 14px;
  }

  .factor-stat {
    font-size: 12px;
    padding: 2px 6px;
  }
}
</style>