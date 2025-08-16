<template>
  <div class="guide-attendance-banner bg-white">
    <!-- Sticky Navbar integrated in hero -->
    <nav
      :class="
        'hero-navbar fixed top-0 w-full z-50 transition-all duration-300' +
        (scrolled
          ? ' bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/30 scrolled'
          : ' bg-white/90 backdrop-blur-sm')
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
              class="nav-link text-gray-800"
            >
              Home
            </NuxtLink>
            <NuxtLink
              to="/why-radixhr"
              class="nav-link text-gray-800"
            >
              Why RadixHR
            </NuxtLink>
            <div class="relative group">
              <button
                class="nav-link flex items-center text-gray-800"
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
              class="nav-link text-gray-800"
            >
              Blogs
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="nav-link text-gray-800"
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
            class="lg:hidden mobile-menu-btn text-gray-800"
            @click="toggleMobileMenu"
          >
            <font-awesome-icon :icon="['fas', 'bars']" class="text-xl" />
          </button>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <div class="relative min-h-screen flex items-center justify-center overflow-hidden">
      <!-- Background Gradient -->
      <div class="absolute inset-0" style="background: linear-gradient(135deg, #faf5ff 0%, #ffffff 50%, #fdf2f8 100%) !important;"></div>

      <!-- Floating Elements -->
      <div class="absolute inset-0 overflow-hidden">
        <div class="floating-shape shape-1"></div>
        <div class="floating-shape shape-2"></div>
        <div class="floating-shape shape-3"></div>
      </div>

      <div class="relative z-10 container mx-auto px-4 xl:px-6 pt-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Left Column - Content -->
          <div class="order-2 lg:order-1">
            <!-- Badge -->
            <div class="badge-container mb-6">
              <div class="bg-purple-100 text-purple-700 px-6 py-2 rounded-full inline-block border border-purple-200">
                <div class="flex items-center">
                  <div class="w-2 h-2 bg-purple-500 rounded-full mr-2 animate-pulse"></div>
                  <span class="text-sm font-medium">Complete Attendance Guide</span>
                </div>
              </div>
            </div>

            <!-- Main Heading -->
            <h1 class="hero-title text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6 text-gray-900">
              Complete Guide to
              <span class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600">
                Attendance Management
              </span>
            </h1>

            <!-- Description -->
            <p class="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
              Streamline workforce attendance with modern solutions and best practices. 
              Learn about digital, biometric, and GPS-based systems to transform your organization.
            </p>

            <!-- Stats -->
            <div class="stats-grid grid grid-cols-3 gap-6 mb-8">
              <div class="stat-item text-center">
                <div class="text-2xl font-bold text-purple-600">95%</div>
                <div class="text-sm text-gray-500">Accuracy Rate</div>
              </div>
              <div class="stat-item text-center">
                <div class="text-2xl font-bold text-purple-600">50%</div>
                <div class="text-sm text-gray-500">Time Saved</div>
              </div>
              <div class="stat-item text-center">
                <div class="text-2xl font-bold text-purple-600">24/7</div>
                <div class="text-sm text-gray-500">Monitoring</div>
              </div>
            </div>

            <!-- CTA Buttons -->
            <div class="flex flex-col sm:flex-row gap-4">
              <NuxtLink to="/contact" class="btn-primary">
                <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                Explore RadixHR Solutions
              </NuxtLink>
              <NuxtLink to="#guide-content" class="btn-secondary">
                <font-awesome-icon :icon="['fas', 'book-open']" class="mr-2" />
                Read Complete Guide
              </NuxtLink>
            </div>
          </div>

          <!-- Right Column - Image -->
          <div class="order-1 lg:order-2 text-center">
            <div class="hero-image-container">
              <div class="hero-image-wrapper">
                <img
                  src="~/assets/images/guideAttendanceManagement-IMG2.png"
                  alt="Modern attendance management system interface"
                  class="hero-image w-full h-auto object-cover"
                />
              </div>
              <!-- Floating Cards -->
              <div class="floating-cards">
                <div class="floating-card card-1">
                  <div class="card-icon bg-blue-500">
                    <font-awesome-icon :icon="['fas', 'fingerprint']" class="text-white" />
                  </div>
                  <div class="card-content">
                    <div class="card-title">Biometric</div>
                    <div class="card-subtitle">99.9% Accurate</div>
                  </div>
                </div>
                
                <div class="floating-card card-2">
                  <div class="card-icon bg-green-500">
                    <font-awesome-icon :icon="['fas', 'mobile-alt']" class="text-white" />
                  </div>
                  <div class="card-content">
                    <div class="card-title">Mobile App</div>
                    <div class="card-subtitle">GPS Enabled</div>
                  </div>
                </div>
                
                <div class="floating-card card-3">
                  <div class="card-icon bg-purple-500">
                    <font-awesome-icon :icon="['fas', 'chart-line']" class="text-white" />
                  </div>
                  <div class="card-content">
                    <div class="card-title">Analytics</div>
                    <div class="card-subtitle">Real-time Data</div>
                  </div>
                </div>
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
  name: 'GuideAttendanceBanner',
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
/* Hero Section */
.guide-attendance-banner {
  min-height: 100vh;
}

/* Floating Shapes */
.floating-shape {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.1), rgba(236, 72, 153, 0.1));
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 120px;
  height: 120px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.shape-2 {
  width: 80px;
  height: 80px;
  top: 60%;
  right: 10%;
  animation-delay: 2s;
}

.shape-3 {
  width: 100px;
  height: 100px;
  bottom: 20%;
  left: 10%;
  animation-delay: 4s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(5deg);
  }
  66% {
    transform: translateY(10px) rotate(-5deg);
  }
}

/* Hero Image */
.hero-image-container {
  position: relative;
  max-width: 600px;
  margin: 0 auto;
}

.hero-image-wrapper {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.1);
  transform: translateY(0);
  transition: transform 0.3s ease;
}

.hero-image-wrapper:hover {
  transform: translateY(-10px);
}

.hero-image {
  border-radius: 20px;
}

/* Floating Cards */
.floating-cards {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.floating-card {
  position: absolute;
  background: white;
  border-radius: 12px;
  padding: 1rem;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  display: flex;
  align-items: center;
  gap: 0.75rem;
  min-width: 140px;
  animation: cardFloat 4s ease-in-out infinite;
}

.card-1 {
  top: 20%;
  right: -20px;
  animation-delay: 0s;
}

.card-2 {
  bottom: 30%;
  left: -20px;
  animation-delay: 1.5s;
}

.card-3 {
  top: 50%;
  right: -30px;
  animation-delay: 3s;
}

.card-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.card-content {
  flex: 1;
}

.card-title {
  font-size: 0.875rem;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 2px;
}

.card-subtitle {
  font-size: 0.75rem;
  color: #6b7280;
}

@keyframes cardFloat {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-15px);
  }
}

/* Production-safe gradient text fallbacks */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #9333ea !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    background: none !important;
    color: #9333ea !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #9333ea !important;
  }
}

/* Buttons */
.btn-primary {
  padding: 2rem;
  color: white;
  border-radius: 9999px;
  font-weight: 600;
  font-size: 1.125rem;
  transition: all 0.3s ease;
  transform: scale(1);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.6);
  transform: scale(1.05) translateY(-4px);
}

.btn-secondary {
  @apply px-8 py-4 bg-white text-gray-700 border-2 border-gray-300 rounded-full font-semibold text-lg transition-all duration-300 hover:border-purple-600 hover:text-purple-600 hover:bg-purple-50 inline-flex items-center justify-center;
}

/* Badge Animation */
.badge-container {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease-out 0.2s forwards;
}

/* Hero Title Animation */
.hero-title {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out 0.4s forwards;
}

/* Stats Animation */
.stats-grid {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.8s ease-out 0.8s forwards;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .floating-cards {
    display: none;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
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

@media screen and (max-width: 768px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .stats-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }
  
  .btn-primary,
  .btn-secondary {
    width: 100%;
    justify-content: center;
  }
  
  .floating-shape {
    display: none;
  }
}
</style>