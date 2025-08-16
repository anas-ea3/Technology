<template>
  <div class="hero-banner-wrapper holiday-2024-view">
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

      <!-- Hero Content -->
      <div class="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left Column - Text Content -->
          <div class="text-white hero-content">
            <div class="content-view holiday-2024-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center">
                  <div
                    class="w-2 h-2 rounded-full mr-2 pulse-animation"
                    style="background: #703a95 !important;"
                  ></div>
                  Complete Holiday Calendar 2024
                </h5>
              </div>

              <h1 class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
                Complete
                <span class="text-gradient-safe">Holiday Lists</span><br />
                2024
              </h1>

              <p class="hero-description text-xl text-gray-200 mb-8 max-w-lg leading-relaxed">
                Comprehensive 2024 holiday calendars for effective workforce planning and HR management.
                Plan ahead with official holidays, regional observances, and cultural celebrations
                to enhance employee satisfaction and productivity.
              </p>

              <div class="hero-stats flex items-center space-x-8 mb-8">
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">55+</div>
                  <div class="text-sm text-gray-300">Holidays Listed</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">Federal</div>
                  <div class="text-sm text-gray-300">& Regional</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">Cultural</div>
                  <div class="text-sm text-gray-300">Celebrations</div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4">
                <button class="btn btn-primary group" @click="downloadCalendar">
                  <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
                  Download 2024 Calendar
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </button>
                <NuxtLink to="/contact">
                  <button class="btn btn-secondary">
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

          <!-- Right Column - Hero Image -->
          <div class="hidden lg:block hero-visual">
            <div class="hero-image-container">
              <div class="hero-image-wrapper">
                <div class="calendar-interface-preview">
                  <!-- Modern 3D Calendar Interface -->
                  <div class="calendar-mockup">
                    <div class="calendar-header-mock">
                      <h4 class="text-white font-bold text-lg mb-2">2024 Holiday Calendar</h4>
                      <p class="text-gray-300 text-sm">Interactive Planning Interface</p>
                    </div>
                    <div class="calendar-grid-mock">
                      <div class="calendar-month-view">
                        <div class="month-header">
                          <span class="month-name">January 2024</span>
                        </div>
                        <div class="calendar-days">
                          <div class="day-cell">1</div>
                          <div class="day-cell holiday-day" data-holiday="New Year's Day">1</div>
                          <div class="day-cell">2</div>
                          <div class="day-cell">3</div>
                          <div class="day-cell">4</div>
                          <div class="day-cell">5</div>
                          <div class="day-cell">6</div>
                          <div class="day-cell">7</div>
                          <div class="day-cell">8</div>
                          <div class="day-cell">9</div>
                          <div class="day-cell">10</div>
                          <div class="day-cell">11</div>
                          <div class="day-cell">12</div>
                          <div class="day-cell">13</div>
                          <div class="day-cell">14</div>
                          <div class="day-cell holiday-day" data-holiday="MLK Day">15</div>
                        </div>
                      </div>
                    </div>
                    <div class="calendar-legend-mock">
                      <div class="legend-item">
                        <div class="legend-color federal"></div>
                        <span>Federal</span>
                      </div>
                      <div class="legend-item">
                        <div class="legend-color cultural"></div>
                        <span>Cultural</span>
                      </div>
                      <div class="legend-item">
                        <div class="legend-color regional"></div>
                        <span>Regional</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div class="hero-glow"></div>
              </div>
            </div>
          </div>

          <!-- Mobile Hero Image -->
          <div class="block lg:hidden hero-visual-mobile mt-8">
            <div class="hero-image-container-mobile">
              <div class="calendar-interface-mobile">
                <div class="mobile-calendar-preview">
                  <div class="mobile-header">
                    <h4 class="text-white font-bold text-center mb-4">2024 Holiday Calendar</h4>
                  </div>
                  <div class="mobile-calendar-grid">
                    <div class="mobile-month">January 2024</div>
                    <div class="mobile-days">
                      <div class="mobile-day holiday">1</div>
                      <div class="mobile-day">2</div>
                      <div class="mobile-day">3</div>
                      <div class="mobile-day holiday">15</div>
                    </div>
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
  name: 'Holiday2024Banner',
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this.animateCalendar()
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
      console.log('Downloading 2024 Holiday Calendar...')
    },
    animateCalendar() {
      // Add floating animation to holiday days
      setTimeout(() => {
        const holidayDays = document.querySelectorAll('.holiday-day')
        holidayDays.forEach((day, index) => {
          const htmlElement = day as HTMLElement
          htmlElement.style.animationDelay = `${index * 0.5}s`
          htmlElement.classList.add('pulse-holiday')
        })
      }, 1000)
    }
  },
})
</script>

<style lang="postcss" scoped>
/* Hero Banner Wrapper - Matching homepage structure */
.hero-banner-wrapper {
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  min-height: 100vh;
  transition: background-image 1s ease-in-out;
}

.hero-banner-wrapper.holiday-2024-view {
  background-image: url('https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  position: relative;
}

/* Navigation Styles - Exact match to homepage */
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
  background: linear-gradient(90deg, #703a95, #8b5cf6) !important;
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
  @apply block px-4 py-2 text-gray-700 hover:bg-gray-50 transition-colors duration-200;
}

.dropdown-link:hover {
  color: #703a95 !important;
}

.cta-phone {
  @apply px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-l-lg hover:bg-white/20 transition-all duration-300;
  color: white !important;
}

.hero-navbar.scrolled .cta-phone {
  background: rgba(112, 58, 149, 0.1) !important;
  border-color: rgba(112, 58, 149, 0.3) !important;
  color: #703a95 !important;
}

.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(112, 58, 149, 0.2) !important;
  color: #5c2d72 !important;
}

.cta-demo {
  @apply px-4 py-2 text-white rounded-r-lg transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(90deg, #703a95 0%, #8b5cf6 100%) !important;
}

.cta-demo:hover {
  background: linear-gradient(90deg, #5c2d72 0%, #703a95 100%) !important;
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
  0%, 100% {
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
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
  background: linear-gradient(45deg, rgba(112, 58, 149, 0.1), rgba(139, 92, 246, 0.1)) !important;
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
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(10deg);
  }
  66% {
    transform: translateY(10px) rotate(-10deg);
  }
}

/* Hero Visual - Calendar Interface */
.hero-visual {
  position: relative;
  margin-top: 2rem;
  height: 500px;
}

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

.calendar-interface-preview {
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.9), rgba(139, 92, 246, 0.8)) !important;
  padding: 2rem;
  position: relative;
  overflow: hidden;
}

.calendar-mockup {
  background: rgba(255, 255, 255, 0.1) !important;
  backdrop-filter: blur(10px);
  border-radius: 15px;
  padding: 1.5rem;
  height: 100%;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.calendar-header-mock {
  text-align: center;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.2);
}

.calendar-grid-mock {
  margin-bottom: 1rem;
}

.month-header {
  text-align: center;
  margin-bottom: 1rem;
}

.month-name {
  color: white;
  font-weight: bold;
  font-size: 1.1rem;
}

.calendar-days {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 0.5rem;
}

.day-cell {
  width: 2rem;
  height: 2rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.8rem;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.day-cell.holiday-day {
  background: rgba(255, 255, 255, 0.2) !important;
  color: white !important;
  font-weight: bold;
  position: relative;
}

.day-cell.holiday-day::after {
  content: '';
  position: absolute;
  top: -2px;
  right: -2px;
  width: 6px;
  height: 6px;
  background: #fbbf24 !important;
  border-radius: 50%;
}

.pulse-holiday {
  animation: pulseHoliday 2s infinite;
}

@keyframes pulseHoliday {
  0%, 100% {
    transform: scale(1);
    box-shadow: 0 0 10px rgba(251, 191, 36, 0.3);
  }
  50% {
    transform: scale(1.05);
    box-shadow: 0 0 20px rgba(251, 191, 36, 0.6);
  }
}

.calendar-legend-mock {
  display: flex;
  justify-content: space-around;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

.legend-item {
  display: flex;
  align-items: center;
  color: white;
  font-size: 0.75rem;
}

.legend-color {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  margin-right: 0.5rem;
}

.legend-color.federal {
  background: #dc2626 !important;
}

.legend-color.cultural {
  background: #f59e0b !important;
}

.legend-color.regional {
  background: #3b82f6 !important;
}

.hero-glow {
  position: absolute;
  inset: -20px;
  background: linear-gradient(45deg, rgba(112, 58, 149, 0.2), rgba(139, 92, 246, 0.2)) !important;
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

/* Mobile Hero Image */
.hero-visual-mobile {
  @apply text-center;
}

.hero-image-container-mobile {
  @apply relative inline-block;
}

.calendar-interface-mobile {
  @apply relative w-full max-w-sm mx-auto rounded-2xl overflow-hidden;
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.9), rgba(139, 92, 246, 0.8)) !important;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
  padding: 1.5rem;
}

.mobile-calendar-preview {
  background: rgba(255, 255, 255, 0.1) !important;
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 1rem;
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.mobile-month {
  color: white;
  font-weight: bold;
  /* text-center; */
  margin-bottom: 1rem;
  font-size: 1rem;
}

.mobile-days {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.5rem;
}

.mobile-day {
  width: 2.5rem;
  height: 2.5rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
  border-radius: 8px;
  font-size: 0.9rem;
}

.mobile-day.holiday {
  background: rgba(255, 255, 255, 0.2) !important;
  color: white !important;
  font-weight: bold;
  position: relative;
}

.mobile-day.holiday::after {
  content: '';
  position: absolute;
  top: -2px;
  right: -2px;
  width: 6px;
  height: 6px;
  background: #fbbf24 !important;
  border-radius: 50%;
}

/* Text Gradient Safe - Production compatible */
.text-gradient-safe {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #703a95 !important;
    background: none !important;
  }
}

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  min-height: 44px; /* Touch-friendly height */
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

  /* Mobile-first: Content on top, image below */
  .hero-section .grid {
    grid-template-columns: 1fr;
  }

  .hero-content {
    order: 1;
  }

  .hero-visual-mobile {
    order: 2;
  }
}
</style>