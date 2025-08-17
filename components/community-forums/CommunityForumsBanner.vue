<template>
  <div
    class="hero-banner-wrapper community-forums-view"
    :class="'community-view'"
  >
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

        <!-- Mobile Menu -->
        <div
          class="lg:hidden absolute top-full left-0 right-0 bg-white shadow-lg transition-all duration-300"
          :class="
            mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          "
        >
          <div class="container mx-auto px-4 py-6">
            <div class="space-y-4">
              <NuxtLink
                to="/"
                class="block text-gray-800 hover:text-purple-600 font-medium"
                @click="closeMobileMenu"
              >
                Home
              </NuxtLink>
              <NuxtLink
                to="/why-radixhr"
                class="block text-gray-800 hover:text-purple-600 font-medium"
                @click="closeMobileMenu"
              >
                Why RadixHR
              </NuxtLink>
              <div class="space-y-2">
                <div class="text-gray-800 font-medium">Product</div>
                <div class="pl-4 space-y-2">
                  <NuxtLink
                    to="/product/people-management"
                    class="block text-gray-600 hover:text-purple-600"
                    @click="closeMobileMenu"
                  >
                    People Management
                  </NuxtLink>
                  <NuxtLink
                    to="/product/payroll"
                    class="block text-gray-600 hover:text-purple-600"
                    @click="closeMobileMenu"
                  >
                    Payroll
                  </NuxtLink>
                  <NuxtLink
                    to="/product/attendance"
                    class="block text-gray-600 hover:text-purple-600"
                    @click="closeMobileMenu"
                  >
                    Attendance
                  </NuxtLink>
                </div>
              </div>
              <NuxtLink
                to="/blogs"
                class="block text-gray-800 hover:text-purple-600 font-medium"
                @click="closeMobileMenu"
              >
                Blogs
              </NuxtLink>
              <NuxtLink
                to="/contact"
                class="block text-gray-800 hover:text-purple-600 font-medium"
                @click="closeMobileMenu"
              >
                Contact
              </NuxtLink>
              <div class="pt-4 border-t border-gray-200 space-y-3">
                <a
                  href="tel:+971528621714"
                  class="flex items-center text-gray-600"
                >
                  <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
                  +971 52 86 21714
                </a>
                <NuxtLink
                  to="/contact"
                  class="block bg-purple-600 text-white px-6 py-3 rounded-lg text-center font-medium"
                  @click="closeMobileMenu"
                >
                  Book Demo
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section class="hero-section relative overflow-hidden py-20 lg:py-32">
      <!-- Background with gradient -->
      <div class="absolute inset-0 z-0 hero-gradient"></div>

      <!-- Overlay Pattern -->
      <div class="absolute inset-0 z-10 opacity-10">
        <div class="absolute inset-0 hero-pattern"></div>
      </div>

      <div class="container mx-auto px-4 xl:px-6 relative z-20 pt-20">
        <div class="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <!-- Left Content -->
          <div class="text-center lg:text-left">
            <!-- Badge -->
            <div
              class="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 mb-6"
            >
              <font-awesome-icon
                :icon="['fas', 'users']"
                class="text-white text-sm mr-2"
              />
              <span class="text-white text-sm font-medium"
                >Join 15,000+ HR Professionals</span
              >
            </div>

            <!-- Main Headline -->
            <h1
              class="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight"
            >
              Connect with the
              <span class="relative inline-block gradient-text">
                HR Community
              </span>
            </h1>

            <!-- Subtitle -->
            <p
              class="text-xl lg:text-2xl text-white/90 mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0"
            >
              Share insights, discuss best practices, and grow your HR expertise
              with professionals from around the world.
            </p>

            <!-- CTA Buttons -->
            <div
              class="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                class="px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl cta-primary"
              >
                Join Community
              </button>
              <button
                class="px-8 py-4 rounded-xl font-semibold text-lg bg-white/20 backdrop-blur-sm text-white border border-white/30 hover:bg-white/30 transition-all duration-300"
              >
                Browse Forums
              </button>
            </div>

            <!-- Social Proof -->
            <div
              class="flex items-center justify-center lg:justify-start mt-8 space-x-6 text-white/80"
            >
              <div class="text-center">
                <div class="text-2xl font-bold text-white">15K+</div>
                <div class="text-sm">Active Members</div>
              </div>
              <div class="w-px h-12 bg-white/30"></div>
              <div class="text-center">
                <div class="text-2xl font-bold text-white">250+</div>
                <div class="text-sm">Daily Discussions</div>
              </div>
              <div class="w-px h-12 bg-white/30"></div>
              <div class="text-center">
                <div class="text-2xl font-bold text-white">95%</div>
                <div class="text-sm">Satisfaction Rate</div>
              </div>
            </div>
          </div>

          <!-- Right Content - Hero Image -->
          <div class="relative">
            <div class="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Community Discussion"
                class="w-full h-auto rounded-2xl shadow-2xl"
              />

              <!-- Floating Cards -->
              <div
                class="absolute -top-4 -left-4 bg-white rounded-xl p-4 shadow-lg"
              >
                <div class="flex items-center space-x-3">
                  <div
                    class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'comments']"
                      class="text-blue-600"
                    />
                  </div>
                  <div>
                    <div class="font-semibold text-gray-800">
                      Live Discussions
                    </div>
                    <div class="text-sm text-gray-500">24/7 Active</div>
                  </div>
                </div>
              </div>

              <div
                class="absolute -bottom-4 -right-4 bg-white rounded-xl p-4 shadow-lg"
              >
                <div class="flex items-center space-x-3">
                  <div
                    class="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'trophy']"
                      class="text-green-600"
                    />
                  </div>
                  <div>
                    <div class="font-semibold text-gray-800">
                      Expert Answers
                    </div>
                    <div class="text-sm text-gray-500">Industry Leaders</div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Background Decorative Elements -->
            <div
              class="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-3xl"
            ></div>
            <div
              class="absolute -bottom-8 -left-8 w-40 h-40 bg-yellow-400/20 rounded-full blur-3xl"
            ></div>
          </div>
        </div>
      </div>

      <!-- Bottom Wave -->
      <div class="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          class="w-full h-20"
        >
          <path
            d="M0 120L48 110C96 100 192 80 288 70C384 60 480 60 576 65C672 70 768 80 864 85C960 90 1056 90 1152 85C1248 80 1344 70 1392 65L1440 60V120H1392C1344 120 1248 120 1152 120C1056 120 960 120 864 120C768 120 672 120 576 120C480 120 384 120 288 120C192 120 96 120 48 120H0V120Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface ComponentData {
  scrolled: boolean
  mobileMenuOpen: boolean
}

export default Vue.extend({
  name: 'CommunityForumsBanner',
  data(): ComponentData {
    return {
      scrolled: false,
      mobileMenuOpen: false,
    }
  },
  mounted(): void {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeDestroy(): void {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll(): void {
      this.scrolled = window.scrollY > 50
    },
    toggleMobileMenu(): void {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    closeMobileMenu(): void {
      this.mobileMenuOpen = false
    },
  },
})
</script>

<style lang="postcss" scoped>
.hero-banner-wrapper {
  position: relative;
  min-height: 100vh;
}

.hero-section {
  min-height: 100vh;
  @apply flex items-center;
}

/* Navbar Styles */
.nav-link {
  @apply font-medium transition-colors duration-300 hover:text-purple-400;
}

.dropdown-link {
  @apply block px-4 py-3 text-gray-700 hover:bg-gray-50 transition-colors duration-200;
}

.cta-phone {
  @apply text-white/80 hover:text-white transition-colors duration-300 flex items-center text-sm;
}

.cta-demo {
  @apply bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center font-medium border border-white/30;
}

.mobile-menu-btn {
  @apply p-2 hover:bg-white/10 rounded-lg transition-colors duration-300;
}

/* Hero Navbar States */
.hero-navbar.scrolled {
  .cta-phone {
    @apply text-gray-600 hover:text-gray-800;
  }

  .cta-demo {
    @apply bg-purple-600 hover:bg-purple-700 border-purple-600;
  }
}

/* Hero Background */
.hero-gradient {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.hero-pattern {
  background-image: url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23ffffff" fill-opacity="0.1"><circle cx="7" cy="7" r="2"/><circle cx="27" cy="7" r="2"/><circle cx="47" cy="7" r="2"/><circle cx="7" cy="27" r="2"/><circle cx="27" cy="27" r="2"/><circle cx="47" cy="27" r="2"/><circle cx="7" cy="47" r="2"/><circle cx="27" cy="47" r="2"/><circle cx="47" cy="47" r="2"/></g></g></svg>');
  background-size: 60px 60px;
}

.gradient-text {
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.cta-primary {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
  color: white;
}

/* Responsive adjustments */
@media (max-width: 1024px) {
  .hero-section {
    min-height: 80vh;
  }
}

@media (max-width: 768px) {
  .hero-section {
    min-height: 70vh;
    @apply py-16;
  }
}
</style>
