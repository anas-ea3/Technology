<template>
  <div class="payroll-banner-wrapper">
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
                  <NuxtLink to="/product/payroll" class="dropdown-link active">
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
            <div
              class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
            >
              <h5
                class="text-white text-sm font-medium flex items-center justify-center"
              >
                <div
                  class="w-2 h-2 bg-green-400 rounded-full mr-2 pulse-animation"
                ></div>
                Automated Payroll Software
              </h5>
            </div>

            <h1
              class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
            >
              Streamlined
              <span
                class="text-gradient-safe bg-gradient-to-r from-green-400 to-blue-500"
                >Payroll</span
              ><br />
              Management
            </h1>

            <!-- Centered Description -->
            <div class="flex justify-center mb-8">
              <p
                class="hero-description text-xl text-gray-200 max-w-2xl leading-relaxed text-center"
              >
                It doesn't take hours or days to process your monthly payroll.
                You can do it with RadixHR in minutes with just one click from
                our payroll page. Automated calculations, compliance, and
                seamless integration.
              </p>
            </div>

            <!-- Centered Stats -->
            <div class="flex justify-center mb-8">
              <div
                class="hero-stats flex items-center justify-center space-x-8"
              >
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">99.9%</div>
                  <div class="text-sm text-gray-300">Accuracy</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">&lt; 5min</div>
                  <div class="text-sm text-gray-300">Processing</div>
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

      <!-- Scroll Indicator -->
      <!-- <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20">
        <div class="scroll-indicator">
          <div class="mouse">
            <div class="wheel"></div>
          </div>
          <div class="text-white text-sm mt-2">Scroll</div>
        </div>
      </div> -->
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PayrollBanner',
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
.payroll-banner-wrapper {
  background-image: url('~/assets/images/productPayroll-IMG2.png');
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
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
  color: #10b981 !important;
}

.nav-link:after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #10b981, #3b82f6);
  transition: width 0.3s ease;
}

.nav-link:hover:after,
.nav-link.active:after {
  width: 100%;
}

.dropdown-link {
  @apply block px-4 py-2 text-gray-700 hover:bg-gray-50 hover:text-green-600 transition-colors duration-200;
}

.dropdown-link.active {
  @apply bg-green-50 text-green-600 font-medium;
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

/* Ensure phone number stays white when scrolled */
.hero-navbar.scrolled .cta-phone {
  background: rgba(16, 185, 129, 0.1);
  border-color: rgba(16, 185, 129, 0.3);
  color: #10b981 !important;
}

.hero-navbar.scrolled .cta-phone:hover {
  background: rgba(16, 185, 129, 0.2);
  color: #059669 !important;
}

.cta-demo {
  @apply px-4 py-2 text-white rounded-r-lg transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(90deg, #059669 0%, #2563eb 100%) !important;
  background: -webkit-linear-gradient(90deg, #059669 0%, #2563eb 100%) !important;
  background: -moz-linear-gradient(90deg, #059669 0%, #2563eb 100%) !important;
  background: -o-linear-gradient(90deg, #059669 0%, #2563eb 100%) !important;
}

.cta-demo:hover {
  background: linear-gradient(90deg, #047857 0%, #1d4ed8 100%) !important;
  background: -webkit-linear-gradient(90deg, #047857 0%, #1d4ed8 100%) !important;
  background: -moz-linear-gradient(90deg, #047857 0%, #1d4ed8 100%) !important;
  background: -o-linear-gradient(90deg, #047857 0%, #1d4ed8 100%) !important;
}

/* Text Gradient Safe - Production Compatible */
.text-gradient-safe {
  background: linear-gradient(135deg, #10b981, #3b82f6) !important;
  background: -webkit-linear-gradient(135deg, #10b981, #3b82f6) !important;
  background: -moz-linear-gradient(135deg, #10b981, #3b82f6) !important;
  background: -o-linear-gradient(135deg, #10b981, #3b82f6) !important;
  -webkit-background-clip: text !important;
  -moz-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  -moz-text-fill-color: transparent !important;
  color: transparent !important;
  /* Fallback for browsers that don't support gradient text */
  display: inline-block;
  position: relative;
}

/* Fallback for unsupported browsers */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #10b981 !important;
    background: none !important;
    -webkit-text-fill-color: #10b981 !important;
  }
}

/* Ensure visibility in production */
.text-gradient-safe::before {
  content: attr(data-text);
  position: absolute;
  top: 0;
  left: 0;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  background: -webkit-linear-gradient(135deg, #10b981, #3b82f6);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  z-index: 1;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.15);
  background: linear-gradient(135deg, #10b981, #3b82f6) !important;
  color: white !important;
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
    rgba(16, 185, 129, 0.1),
    rgba(59, 130, 246, 0.1)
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

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  background: linear-gradient(90deg, #10b981 0%, #3b82f6 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #059669 0%, #2563eb 100%) !important;
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.6);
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

/* Stats */
.stat-item {
  @apply text-center;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .payroll-banner-wrapper {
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
