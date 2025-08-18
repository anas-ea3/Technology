<template>
  <div class="hero-banner-wrapper video-view">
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
              to="/videos"
              :class="'nav-link ' + (scrolled ? 'text-gray-800' : 'text-white')"
            >
              Videos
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
    <section
      class="video-hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <!-- Background Video/Image -->
      <div class="absolute inset-0 z-0">
        <div class="w-full h-full bg-cover bg-center bg-no-repeat hero-bg"></div>
      </div>

    <!-- Content -->
    <div class="container mx-auto px-4 xl:px-6 relative z-10 text-center">
      <div class="max-w-4xl mx-auto">
        <!-- Badge -->
        <div
          class="inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-8"
        >
          <font-awesome-icon
            :icon="['fas', 'play']"
            class="text-white mr-3 text-lg"
          />
          <span class="text-white font-medium text-lg">Video Learning Hub</span>
        </div>

        <!-- Main Heading -->
        <h1
          class="text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight"
        >
          HR Training &
          <span class="block gradient-text-hero">
            Tutorial Videos
          </span>
        </h1>

        <!-- Subtitle -->
        <p
          class="text-xl lg:text-2xl text-white/90 mb-12 leading-relaxed max-w-3xl mx-auto"
        >
          Learn HR best practices through comprehensive video tutorials,
          training sessions, and expert-led demonstrations
        </p>

        <!-- Play Button -->
        <div class="flex items-center justify-center mb-12">
          <button
            class="group relative w-24 h-24 lg:w-32 lg:h-32 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
            style="
              background: linear-gradient(
                135deg,
                #3b82f6 0%,
                #9333ea 100%
              ) !important;
            "
          >
            <font-awesome-icon
              :icon="['fas', 'play']"
              class="text-white text-2xl lg:text-4xl ml-1 group-hover:ml-2 transition-all duration-300"
            />
            <div
              class="absolute inset-0 rounded-full animate-pulse"
              style="
                background: linear-gradient(
                  135deg,
                  #3b82f6 0%,
                  #9333ea 100%
                ) !important;
                opacity: 0.3;
              "
            ></div>
          </button>
        </div>

        <!-- CTA Button -->
        <div
          class="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            class="px-8 py-4 rounded-xl font-semibold text-lg text-white transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl"
            style="
              background: linear-gradient(
                135deg,
                #3b82f6 0%,
                #9333ea 100%
              ) !important;
            "
          >
            Browse All Videos
          </button>
          <button
            class="px-8 py-4 rounded-xl font-semibold text-lg text-white border-2 border-white/30 hover:bg-white/10 transition-all duration-300"
          >
            Watch Demo
          </button>
        </div>

        <!-- Stats -->
        <div
          class="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-16 pt-16 border-t border-white/20"
        >
          <div class="text-center">
            <div class="text-3xl lg:text-4xl font-bold text-white mb-2">
              100+
            </div>
            <div class="text-white/80 text-sm lg:text-base">
              Training Videos
            </div>
          </div>
          <div class="text-center">
            <div class="text-3xl lg:text-4xl font-bold text-white mb-2">
              50+
            </div>
            <div class="text-white/80 text-sm lg:text-base">Hours Content</div>
          </div>
          <div class="text-center">
            <div class="text-3xl lg:text-4xl font-bold text-white mb-2">
              10K+
            </div>
            <div class="text-white/80 text-sm lg:text-base">Total Views</div>
          </div>
          <div class="text-center">
            <div class="text-3xl lg:text-4xl font-bold text-white mb-2">
              95%
            </div>
            <div class="text-white/80 text-sm lg:text-base">Satisfaction</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div class="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
      <div
        class="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center"
      >
        <div class="w-1 h-3 bg-white rounded-full animate-bounce mt-2"></div>
      </div>
    </div>
  </section>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'VideoHeroSection',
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
.hero-banner-wrapper {
  position: relative;
}

/* Navbar Styles */
.hero-navbar {
  backdrop-filter: blur(10px);
}

.hero-navbar.scrolled {
  background: rgba(255, 255, 255, 0.95) !important;
}

.nav-link {
  font-weight: 500;
  transition: all 0.3s ease;
  padding: 0.5rem 0;
}

.nav-link:hover {
  color: #3b82f6 !important;
  transform: translateY(-1px);
}

.dropdown-link {
  display: block;
  padding: 0.75rem 1rem;
  color: #374151;
  text-decoration: none;
  transition: all 0.3s ease;
}

.dropdown-link:hover {
  background: #f3f4f6;
  color: #3b82f6;
  padding-left: 1.25rem;
}

.cta-phone {
  display: flex;
  align-items: center;
  padding: 0.5rem 1rem;
  color: #6b7280;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.3s ease;
}

.cta-phone:hover {
  color: #3b82f6;
}

.cta-demo {
  display: flex;
  align-items: center;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%);
  color: white;
  text-decoration: none;
  border-radius: 0.75rem;
  font-weight: 600;
  transition: all 0.3s ease;
}

.cta-demo:hover {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(59, 130, 246, 0.3);
}

.mobile-menu-btn {
  padding: 0.5rem;
  transition: all 0.3s ease;
}

.mobile-menu-btn:hover {
  transform: scale(1.1);
}

/* Hero background */
.hero-bg {
  background: linear-gradient(
    135deg,
    rgba(0, 0, 0, 0.7),
    rgba(0, 0, 0, 0.4)
  ), url('https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1920&h=1080&fit=crop');
}

/* Gradient text for hero */
.gradient-text-hero {
  background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.video-hero-section {
  background: #0f0f23;
}

@media (max-width: 768px) {
  .video-hero-section h1 {
    @apply text-4xl leading-tight;
  }

  .video-hero-section p {
    @apply text-lg;
  }
}

/* Play button pulse animation */
@keyframes pulse {
  0%,
  100% {
    transform: scale(1);
    opacity: 0.3;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.1;
  }
}

.animate-pulse {
  animation: pulse 2s infinite;
}
</style>
