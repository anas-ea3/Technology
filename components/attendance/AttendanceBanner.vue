<template>
  <div class="attendance-banner-wrapper">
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
              :class="
                'nav-link ' + (scrolled ? 'text-gray-800' : 'text-gray-800')
              "
            >
              Home
            </NuxtLink>
            <NuxtLink
              to="/why-radixhr"
              :class="
                'nav-link ' + (scrolled ? 'text-gray-800' : 'text-gray-800')
              "
            >
              Why RadixHR
            </NuxtLink>
            <div class="relative group">
              <button
                :class="
                  'nav-link flex items-center ' +
                  (scrolled ? 'text-gray-800' : 'text-gray-800')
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
                  <NuxtLink
                    to="/product/attendance"
                    class="dropdown-link active"
                  >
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
              :class="
                'nav-link ' + (scrolled ? 'text-gray-800' : 'text-gray-800')
              "
            >
              Blogs
            </NuxtLink>
            <NuxtLink
              to="/contact"
              :class="
                'nav-link ' + (scrolled ? 'text-gray-800' : 'text-gray-800')
              "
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
            <NuxtLink to="/contact" class="cta-demo" style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important; color: white !important;">
              <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-2" />
              Book Demo
            </NuxtLink>
          </div>

          <!-- Mobile Menu Button -->
          <button
            class="lg:hidden mobile-menu-btn"
            :class="scrolled ? 'text-gray-800' : 'text-gray-800'"
            @click="toggleMobileMenu"
          >
            <font-awesome-icon :icon="['fas', 'bars']" class="text-xl" />
          </button>
        </div>
      </div>
    </nav>

    <!-- Hero Section with White Background -->
    <div
      class="hero-section relative min-h-screen flex items-center justify-center bg-white"
    >
      <!-- Decorative Background Elements -->
      <div class="absolute inset-0">
        <div class="absolute top-0 left-0 w-full h-full opacity-5">
          <svg class="w-full h-full" viewBox="0 0 100 100">
            <defs>
              <pattern
                id="attendance-grid"
                width="10"
                height="10"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 10,0 L 0,0 0,10"
                  fill="none"
                  stroke="#a855f7"
                  stroke-width="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#attendance-grid)" />
          </svg>
        </div>

        <!-- Floating shapes for visual appeal -->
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
          <div class="text-gray-800 hero-content text-center max-w-4xl mx-auto">
            <div
              class="badge bg-gradient-to-r from-purple-500 to-pink-500 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
            >
              <div class="flex items-center justify-center">
                <font-awesome-icon
                  :icon="['fas', 'clock']"
                  class="mr-2 text-white"
                />
                <span class="text-white text-sm font-medium"
                  >Smart Attendance Management</span
                >
              </div>
            </div>

            <h1
              class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
            >
              Advanced
              <span
                class="text-gradient-safe bg-gradient-to-r from-purple-400 to-pink-400"
                >Time & Attendance</span
              >
              System
            </h1>

            <!-- Centered Description -->
            <div class="flex justify-center mb-8">
              <p
                class="hero-description text-xl text-gray-600 max-w-3xl leading-relaxed text-center"
              >
                Streamline workforce tracking with our comprehensive attendance
                management system. From biometric integration to mobile
                check-ins, automated calculations to real-time monitoring –
                transform how you manage employee time and attendance.
              </p>
            </div>

            <!-- Centered Stats -->
            <div class="flex justify-center mb-8">
              <div
                class="hero-stats flex items-center justify-center space-x-8"
              >
                <div class="stat-item">
                  <div class="text-2xl font-bold text-gray-800">96.8%</div>
                  <div class="text-sm text-gray-600">Attendance Rate</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-gray-800">Real-time</div>
                  <div class="text-sm text-gray-600">Tracking</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-gray-800">Mobile</div>
                  <div class="text-sm text-gray-600">Enabled</div>
                </div>
              </div>
            </div>

            <!-- Centered Buttons -->
            <div class="flex justify-center">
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
                <NuxtLink to="/why-radixhr">
                  <button class="btn btn-secondary">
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
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'AttendanceBanner',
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
/* Background */
.attendance-banner-wrapper {
  min-height: 100vh;
  position: relative;
  background-color: white;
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
.nav-link.active:after {
  width: 100%;
}

.dropdown-link {
  @apply block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-purple-600 transition-colors duration-200;
}

.dropdown-link.active {
  @apply bg-purple-50 text-purple-600 font-medium;
}

.cta-phone {
  @apply px-4 py-2 backdrop-blur-sm border rounded-l-lg transition-all duration-300;
  background: rgba(168, 85, 247, 0.1) !important;
  border-color: rgba(168, 85, 247, 0.3) !important;
  color: #a855f7 !important;
}

.cta-phone:hover {
  background: rgba(168, 85, 247, 0.2);
  color: #8b5cf6 !important;
}

/* Ensure phone number stays visible when scrolled */
.hero-navbar.scrolled .cta-phone {
  background: rgba(168, 85, 247, 0.1);
  border-color: rgba(168, 85, 247, 0.3);
  color: #a855f7 !important;
}

.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(168, 85, 247, 0.2);
  color: #8b5cf6 !important;
}

.cta-demo {
  @apply px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-r-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105;
}

/* Text Gradient Safe with Production Fallback */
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

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #a855f7 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #a855f7 !important;
  background: linear-gradient(135deg, #a855f7, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(168, 85, 247, 0.15);
  background: linear-gradient(135deg, #a855f7, #ec4899) !important;
  color: white !important;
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
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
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
  @apply bg-gray-100 text-gray-800 border-2 border-gray-200;
}

.btn-secondary:hover {
  @apply bg-gray-200 border-gray-300;
}

/* Stats */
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
