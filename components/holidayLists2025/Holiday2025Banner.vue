<template>
  <div class="hero-banner-wrapper holiday-view" :class="'holiday-view'">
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
        style="background: linear-gradient(90deg, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.2) 50%, rgba(0,0,0,0.1) 100%) !important;"
      ></div>

      <!-- 2025 Background Elements -->
      <div class="absolute inset-0 z-5">
        <div class="year-decorations">
          <div class="year-number year-2025-1">2025</div>
          <div class="year-number year-2025-2">2025</div>
          <div class="calendar-icons">
            <div class="calendar-icon calendar-1">
              <font-awesome-icon :icon="['fas', 'calendar-alt']" />
            </div>
            <div class="calendar-icon calendar-2">
              <font-awesome-icon :icon="['fas', 'calendar-check']" />
            </div>
            <div class="calendar-icon calendar-3">
              <font-awesome-icon :icon="['fas', 'calendar-week']" />
            </div>
          </div>
        </div>
      </div>

      <!-- Hero Content - Centered -->
      <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
        <div class="flex items-center justify-center min-h-[70vh]">
          <!-- Centered Text Content -->
          <div class="text-white hero-content text-center max-w-4xl mx-auto">
            <!-- Holiday Lists 2025 View -->
            <div class="content-view holiday-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center justify-center">
                  <div
                    class="w-2 h-2 rounded-full mr-2 pulse-animation"
                    style="background: #703a95 !important;"
                  ></div>
                  Complete Holiday Calendar 2025
                </h5>
              </div>

              <h1 class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
                Complete
                <span class="text-gradient-safe">Holiday Lists</span><br />
                2025
              </h1>

              <!-- Centered Description -->
              <div class="flex justify-center mb-8">
                <p
                  class="hero-description text-xl text-gray-200 max-w-2xl leading-relaxed text-center"
                >
                  Comprehensive holiday calendars for effective UAE workforce planning and HR management.
                  Plan ahead with official UAE federal holidays, regional observances, and cultural celebrations
                  to enhance employee satisfaction and productivity.
                </p>
              </div>

              <!-- Centered Stats -->
              <div class="flex justify-center mb-8">
                <div class="hero-stats flex items-center justify-center space-x-8">
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">15+</div>
                    <div class="text-sm text-gray-300">UAE Federal</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">25+</div>
                    <div class="text-sm text-gray-300">Cultural Events</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">100%</div>
                    <div class="text-sm text-gray-300">UAE Compliant</div>
                  </div>
                </div>
              </div>

              <!-- Centered Buttons -->
              <div class="flex justify-center">
                <div class="flex flex-col sm:flex-row gap-4">
                  <button class="btn btn-primary group mb-5 mr-16" @click="downloadCalendar">
                    <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                    Download Holiday Calendar
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                  <NuxtLink to="/contact">
                    <button class="btn btn-secondary mb-5 mr-10">
                      <font-awesome-icon
                        :icon="['fas', 'headset']"
                        class="mr-2"
                      />
                      HR Consultation
                    </button>
                  </NuxtLink>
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
  name: 'Holiday2025Banner',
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
    downloadCalendar() {
      // Implement calendar download functionality
      console.log('Downloading 2025 Holiday Calendar...')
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

.hero-banner-wrapper.holiday-view {
  background: linear-gradient(135deg, #703a95 0%, #8b5cf6 50%, #a855f7 100%) !important;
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
  background: linear-gradient(90deg, #a855f7, #ec4899) !important;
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
  background: rgba(168, 85, 247, 0.1) !important;
  border-color: rgba(168, 85, 247, 0.3) !important;
  color: #8b5cf6 !important;
}

.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(168, 85, 247, 0.2) !important;
  color: #7c3aed !important;
}

.cta-demo {
  @apply px-4 py-2 text-white rounded-r-lg transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(90deg, #703a95 0%, #8b5cf6 100%) !important;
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

/* 2025 Background Decorations */
.year-decorations {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.year-number {
  position: absolute;
  font-size: 12rem;
  font-weight: 900;
  color: rgba(255, 255, 255, 0.08);
  user-select: none;
  animation: yearFloat 8s ease-in-out infinite;
}

.year-2025-1 {
  top: 10%;
  left: -5%;
  transform: rotate(-15deg);
  animation-delay: 0s;
}

.year-2025-2 {
  bottom: 10%;
  right: -5%;
  transform: rotate(15deg);
  animation-delay: 4s;
}

.calendar-icons {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.calendar-icon {
  position: absolute;
  width: 60px;
  height: 60px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: rgba(255, 255, 255, 0.3);
  background: rgba(255, 255, 255, 0.1) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  animation: iconFloat 6s ease-in-out infinite;
}

.calendar-1 {
  top: 20%;
  right: 10%;
  animation-delay: 0s;
}

.calendar-2 {
  top: 60%;
  left: 5%;
  animation-delay: 2s;
}

.calendar-3 {
  bottom: 25%;
  right: 20%;
  animation-delay: 4s;
}

@keyframes yearFloat {
  0%, 100% {
    transform: translateY(0px) rotate(-15deg);
    opacity: 0.08;
  }
  50% {
    transform: translateY(-10px) rotate(-10deg);
    opacity: 0.12;
  }
}

.year-2025-2 {
  animation-name: yearFloat2;
}

@keyframes yearFloat2 {
  0%, 100% {
    transform: translateY(0px) rotate(15deg);
    opacity: 0.08;
  }
  50% {
    transform: translateY(-10px) rotate(10deg);
    opacity: 0.12;
  }
}

@keyframes iconFloat {
  0%, 100% {
    transform: translateY(0px) scale(1);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-15px) scale(1.1);
    opacity: 0.5;
  }
}

/* Buttons with production-safe colors */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  background: linear-gradient(90deg, #703a95 0%, #8b5cf6 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #5c2d72 0%, #703a95 100%) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.6);
}

.btn-secondary {
  @apply bg-white/10 backdrop-blur-sm text-white border border-white/20;
}

.btn-secondary:hover {
  @apply bg-white/20;
}

/* Text Gradient Safe - Production compatible */
.text-gradient-safe {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important; /* Fallback color */
}

/* Fallback for browsers that don't support gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #703a95 !important;
    background: none !important;
  }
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