<template>
  <div class="leave-management-banner-wrapper" :class="'leave-view'">
    <!-- Sticky Navbar integrated in banner -->
    <nav
      :class="
        'leave-navbar fixed top-0 w-full z-50 transition-all duration-300' +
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
                  <NuxtLink
                    to="/product/leave-management"
                    class="dropdown-link"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'user-gear']"
                      class="mr-3"
                    />
                    Leave Management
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

    <!-- Hero Section -->
    <div
      class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <!-- Background with gradient overlay -->
      <div class="absolute inset-0">
        <img
          src="~/assets/images/leaveManagement-IMG1.png"
          alt="Leave Management Background"
          class="w-full h-full object-cover"
        />
        <div class="absolute inset-0 z-10" style="background: linear-gradient(90deg, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.5) 100%) !important;"></div>
      </div>

      <!-- Floating Shapes -->
      <div class="absolute inset-0 z-5">
        <div class="floating-shapes">
          <div class="shape shape-1"></div>
          <div class="shape shape-2"></div>
          <div class="shape shape-3"></div>
        </div>
      </div>

      <!-- Hero Content - Centered -->
      <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
        <div class="flex items-center justify-center min-h-[70vh]">
          <!-- Centered Text Content -->
          <div class="text-white hero-content text-center max-w-4xl mx-auto">
            <div class="content-view leave-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center justify-center">
                  <div class="w-2 h-2 bg-purple-400 rounded-full mr-2 pulse-animation"></div>
                  Leave Management System
                </h5>
              </div>

              <h1 class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6">
                Streamlined
                <span class="text-gradient-safe bg-gradient-to-r from-purple-400 to-pink-400">Leave Management</span><br />
                for Modern Workplaces
              </h1>

              <p class="hero-description text-xl text-gray-200 mb-8 max-w-3xl mx-auto leading-relaxed">
              Employees and management can submit leave requests quickly and
              easily using RadixHR's leave management system. It is transparent
              to management what their employees are doing when it comes to
              their leave and schedules.
            </p>

              <div class="hero-stats flex items-center justify-center space-x-8 mb-8">
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">100%</div>
                  <div class="text-sm text-gray-300">Digital Process</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">24/7</div>
                  <div class="text-sm text-gray-300">Access</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">UAE</div>
                  <div class="text-sm text-gray-300">Compliant</div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4 justify-center mt-8 mb-8">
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
  name: 'LeaveManagementBanner',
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
/* Banner Wrapper */
.leave-management-banner-wrapper {
  position: relative;
}

/* Navigation Styles */
.leave-navbar {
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
.leave-navbar.scrolled .cta-phone {
  background: rgba(168, 85, 247, 0.1);
  border-color: rgba(168, 85, 247, 0.3);
  color: #8b5cf6 !important;
}

.leave-navbar.scrolled .cta-phone:hover {
  background: rgba(168, 85, 247, 0.2);
  color: #7c3aed !important;
}

.cta-demo {
  @apply px-4 py-2 text-white rounded-r-lg transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  background: -webkit-linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  background: -moz-linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  background: -o-linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
}

.cta-demo:hover {
  background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  background: -webkit-linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  background: -moz-linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  background: -o-linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
}

/* Text Gradient Safe - Production Compatible */
.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899) !important;
  background: -webkit-linear-gradient(135deg, #9333ea, #ec4899) !important;
  background: -moz-linear-gradient(135deg, #9333ea, #ec4899) !important;
  background: -o-linear-gradient(135deg, #9333ea, #ec4899) !important;
  -webkit-background-clip: text !important;
  -moz-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  -moz-text-fill-color: transparent !important;
  color: transparent !important;
  display: inline-block;
  position: relative;
}

/* Fallback for unsupported browsers */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #9333ea !important;
    background: none !important;
    -webkit-text-fill-color: #9333ea !important;
  }
}

/* Badge */
.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.15);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.2s;
  opacity: 0;
  transform: translateY(30px);
}

/* Hero Title Animation */
.hero-title {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.4s;
}

/* Hero Description Animation */
.hero-description {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.6s;
}

/* Stats Animation */
.stats-section {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.8s;
}

/* Content Animation */
.content-section > .flex {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1s;
}

.benefits-list {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1.2s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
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
    rgba(147, 51, 234, 0.1),
    rgba(236, 72, 153, 0.1)
  );
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 80px;
  height: 80px;
  top: 20%;
  left: 80%;
  animation-delay: 0s;
}

.shape-2 {
  width: 120px;
  height: 120px;
  top: 60%;
  right: 10%;
  animation-delay: 2s;
}

.shape-3 {
  width: 60px;
  height: 60px;
  bottom: 20%;
  left: 85%;
  animation-delay: 4s;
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

/* Image Section */
.image-section {
  position: relative;
  animation: slideInRight 1s ease-out;
  animation-delay: 0.8s;
  opacity: 0;
  transform: translateX(50px);
  animation-fill-mode: forwards;
}

@keyframes slideInRight {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.image-container {
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
}

.main-image-wrapper {
  position: relative;
  max-width: 500px;
  width: 100%;
  animation: float 6s ease-in-out infinite;
}

.main-image {
  width: 100%;
  height: auto;
  object-fit: cover;
  transition: transform 0.3s ease;
}

.main-image:hover {
  transform: scale(1.02);
}

.image-glow {
  position: absolute;
  inset: -20px;
  background: linear-gradient(
    45deg,
    rgba(147, 51, 234, 0.2),
    rgba(236, 72, 153, 0.2)
  );
  border-radius: 40px;
  filter: blur(20px);
  z-index: -1;
  opacity: 0;
  animation: glowPulse 3s ease-in-out infinite;
  animation-delay: 2s;
}

@keyframes glowPulse {
  0%,
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.1);
  }
}

/* Floating Card */
.floating-card {
  position: absolute;
  top: 20px;
  right: -20px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 16px;
  padding: 16px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  opacity: 0;
  transform: scale(0.8) translateY(20px);
  animation: floatingCardIn 1s ease-out forwards;
  animation-delay: 1.5s;
  max-width: 200px;
}

@keyframes floatingCardIn {
  to {
    opacity: 1;
    transform: scale(1) translateY(0);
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
  @apply bg-white text-gray-700 border-2;
  border-color: rgba(147, 51, 234, 0.2);
  backdrop-filter: blur(20px);
}

.btn-secondary:hover {
  transform: translateY(-2px) scale(1.02);
  border-color: rgba(147, 51, 234, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .banner-section {
    padding-top: 6rem;
  }

  .hero-title {
    font-size: 3rem;
  }

  .floating-card {
    position: relative;
    top: 0;
    right: 0;
    margin-top: 2rem;
    max-width: 100%;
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

  .stats-section .grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 1rem;
  }

  .image-section {
    margin-top: 3rem;
  }

  .main-image-wrapper {
    max-width: 400px;
  }
}
</style>
