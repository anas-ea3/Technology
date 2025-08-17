<template>
  <div class="hero-banner-wrapper academy-banner">
    <!-- Navbar (identical to HomeBanner navbar) -->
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
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-gray-800')"
            >
              Home
            </NuxtLink>
            <NuxtLink
              to="/why-radixhr"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-gray-800')"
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
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-gray-800')"
            >
              Blogs
            </NuxtLink>
            <NuxtLink
              to="/contact"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-gray-800')"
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
            :class="scrolled ? 'text-gray-800' : 'text-gray-800'"
            @click="toggleMobileMenu"
          >
            <font-awesome-icon :icon="['fas', 'bars']" class="text-xl" />
          </button>
        </div>
      </div>
    </nav>

    <!-- Banner Content (Clean white background, center-aligned) -->
    <div class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden bg-white">
      <div class="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 text-center">
        <div class="academy-banner-content">
          <div class="badge bg-purple-100 text-purple-700 px-6 py-2 rounded-full inline-block mb-6 border border-purple-200">
            <h5 class="text-sm font-medium flex items-center justify-center">
              <div class="w-2 h-2 bg-purple-500 rounded-full mr-2 pulse-animation"></div>
              Professional Development Hub
            </h5>
          </div>

          <h1 class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6 text-gray-900">
            Welcome to
            <span class="text-purple-600">RadixHR Academy</span>
          </h1>

          <p class="hero-description text-xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            Master HR excellence with comprehensive courses, expert insights, and practical skills development.
            Transform your HR capabilities and advance your career with industry-leading training.
          </p>

          <div class="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <button class="btn btn-primary group">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" class="mr-2" />
              Start Learning
              <font-awesome-icon
                :icon="['fas', 'arrow-right']"
                class="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </button>
            <button class="btn btn-secondary">
              <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-2" />
              Watch Preview
            </button>
          </div>

          <!-- Academy Stats -->
          <div class="academy-stats grid grid-cols-3 gap-8 max-w-md mx-auto">
            <div class="stat-item">
              <div class="text-3xl font-bold text-gray-900">50+</div>
              <div class="text-sm text-gray-600">Expert Courses</div>
            </div>
            <div class="stat-item">
              <div class="text-3xl font-bold text-gray-900">1000+</div>
              <div class="text-sm text-gray-600">Professionals Trained</div>
            </div>
            <div class="stat-item">
              <div class="text-3xl font-bold text-gray-900">95%</div>
              <div class="text-sm text-gray-600">Completion Rate</div>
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
  name: 'AcademyBanner',
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false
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
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Academy Banner Styles */
.academy-banner {
  background: white;
  min-height: 100vh;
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
  @apply px-4 py-2 border border-purple-300 rounded-l-lg hover:bg-purple-50 transition-all duration-300;
  background: rgba(168, 85, 247, 0.1) !important;
  color: #8b5cf6 !important;
}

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
  @apply px-4 py-2 text-white rounded-r-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
}

/* Banner Content */
.academy-banner-content {
  animation: fadeInUp 1s ease-out;
}

.pulse-animation {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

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

/* Button Styles */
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
  background: linear-gradient(90deg, #7c3aed 0%, #be185d 100%) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.6);
}

.btn-secondary {
  @apply bg-white/10 backdrop-blur-sm text-gray-900 border border-gray-200;
}

.btn-secondary:hover {
  @apply bg-gray-50;
}

/* Academy Stats */
.academy-stats {
  margin-top: 3rem;
}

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

  .academy-stats {
    grid-template-columns: repeat(3, 1fr);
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

  .academy-stats {
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
    margin-bottom: 2rem;
  }
}
</style>