<template>
  <div
    class="hero-banner-wrapper statutory-wiki-view"
    :class="'statutory-view'"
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
    <section
      class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      <!-- Background Overlay -->
      <div
        class="absolute inset-0 z-10"
        style="
          background: linear-gradient(
            to right,
            rgba(0, 0, 0, 0.8),
            rgba(0, 0, 0, 0.6),
            rgba(0, 0, 0, 0.4)
          ) !important;
        "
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
            <div class="content-view statutory-content view-active">
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center">
                  <div
                    class="w-2 h-2 bg-blue-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  Legal & Statutory Compliance
                </h5>
              </div>

              <h1
                class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              >
                Statutory
                <span
                  class="text-gradient"
                  style="
                    background: linear-gradient(
                      to right,
                      #3b82f6,
                      #9333ea
                    ) !important;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    background-clip: text;
                    color: #3b82f6;
                  "
                  >Knowledge Base</span
                ><br />
                for HR Professionals
              </h1>

              <p
                class="hero-description text-xl text-gray-200 mb-8 max-w-lg leading-relaxed"
              >
                Access comprehensive legal and statutory knowledge covering UAE
                labor laws, compliance regulations, tax requirements, and HR
                policies. Expert-curated content to ensure your organization
                stays compliant.
              </p>

              <!-- Search Bar -->
              <div class="search-container mb-8">
                <div class="relative max-w-lg">
                  <input
                    type="text"
                    placeholder="Search laws, regulations, policies..."
                    class="w-full px-6 py-4 pr-14 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-300 focus:outline-none focus:bg-white/20 focus:border-white/40 transition-all duration-300"
                  />
                  <button
                    class="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/70 hover:text-white transition-colors duration-300"
                  >
                    <font-awesome-icon
                      :icon="['fas', 'search']"
                      class="text-lg"
                    />
                  </button>
                </div>
              </div>

              <div class="hero-stats flex items-center space-x-8 mb-8">
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">500+</div>
                  <div class="text-sm text-gray-300">Legal Articles</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">15+</div>
                  <div class="text-sm text-gray-300">Categories</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">24/7</div>
                  <div class="text-sm text-gray-300">Updated</div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4">
                <button
                  class="btn btn-primary group"
                  style="
                    background: linear-gradient(
                      to right,
                      #7c3aed,
                      #ec4899
                    ) !important;
                    color: white !important;
                  "
                >
                  <font-awesome-icon
                    :icon="['fas', 'book-open']"
                    class="mr-2"
                  />
                  Browse Knowledge Base
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </button>
                <button class="btn btn-secondary">
                  <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
                  Contribute Article
                </button>
              </div>
            </div>
          </div>

          <!-- Right Column - Legal Themed Image -->
          <div class="hidden lg:block hero-visual">
            <div class="dashboard-preview statutory-dashboard view-active">
              <!-- Legal Document Preview -->
              <div class="dashboard-card main-card statutory-card">
                <div class="card-header">
                  <div class="flex items-center justify-between">
                    <h3
                      class="text-white font-semibold text-lg flex items-center"
                    >
                      <font-awesome-icon
                        :icon="['fas', 'gavel']"
                        class="mr-2 text-blue-400"
                      />
                      Legal Dashboard
                    </h3>
                    <div class="status-indicator">
                      <div
                        class="w-2 h-2 bg-green-400 rounded-full pulse-animation"
                      ></div>
                      <span class="text-xs text-gray-300 ml-2"
                        >Live Updates</span
                      >
                    </div>
                  </div>
                </div>

                <div class="card-content">
                  <!-- Legal Stats Grid -->
                  <div class="stats-grid-enhanced">
                    <div class="stat-box-large">
                      <div class="stat-icon legal-monitoring">
                        <font-awesome-icon
                          :icon="['fas', 'scale-balanced']"
                          class="text-blue-400"
                        />
                      </div>
                      <div>
                        <div class="stat-number">247</div>
                        <div class="stat-label">Active Regulations</div>
                        <div class="stat-trend legal-trend">
                          Updated Monthly
                        </div>
                      </div>
                    </div>

                    <div class="stat-box-large">
                      <div class="stat-icon compliance-monitoring">
                        <font-awesome-icon
                          :icon="['fas', 'certificate']"
                          class="text-green-400"
                        />
                      </div>
                      <div>
                        <div class="stat-number">98%</div>
                        <div class="stat-label">Compliance Rate</div>
                        <div class="stat-trend legal-trend">
                          +5% this quarter
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Recent Updates -->
                  <div class="departments-overview">
                    <h4 class="text-white text-sm font-medium mb-3">
                      Recent Updates
                    </h4>
                    <div class="legal-updates">
                      <div class="legal-update-item">
                        <span class="update-icon">
                          <font-awesome-icon
                            :icon="['fas', 'file-contract']"
                            class="text-yellow-400"
                          />
                        </span>
                        <span class="update-text">UAE Labor Law Amendment</span>
                      </div>
                      <div class="legal-update-item">
                        <span class="update-icon">
                          <font-awesome-icon
                            :icon="['fas', 'calculator']"
                            class="text-blue-400"
                          />
                        </span>
                        <span class="update-text">VAT Rate Changes</span>
                      </div>
                      <div class="legal-update-item">
                        <span class="update-icon">
                          <font-awesome-icon
                            :icon="['fas', 'users-cog']"
                            class="text-green-400"
                          />
                        </span>
                        <span class="update-text">Employment Visa Rules</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Floating Legal Cards -->
              <div class="rotating-cards-container">
                <div class="rotating-cards">
                  <!-- Legal Card 1: Labor Laws -->
                  <div class="rotating-card legal-card-1 active">
                    <div class="card-icon labor-law-icon">
                      <font-awesome-icon :icon="['fas', 'hammer']" />
                    </div>
                    <div class="card-title">Labor Laws</div>
                    <div class="card-metric">125 Articles</div>
                    <div class="card-desc">
                      Comprehensive coverage of UAE employment regulations
                    </div>
                  </div>

                  <!-- Legal Card 2: Tax Compliance -->
                  <div class="rotating-card legal-card-2">
                    <div class="card-icon tax-compliance-icon">
                      <font-awesome-icon :icon="['fas', 'receipt']" />
                    </div>
                    <div class="card-title">Tax Regulations</div>
                    <div class="card-metric">89 Guides</div>
                    <div class="card-desc">
                      VAT, corporate tax, and payroll tax requirements
                    </div>
                  </div>

                  <!-- Legal Card 3: HR Policies -->
                  <div class="rotating-card legal-card-3">
                    <div class="card-icon hr-policy-icon">
                      <font-awesome-icon :icon="['fas', 'clipboard-list']" />
                    </div>
                    <div class="card-title">HR Policies</div>
                    <div class="card-metric">156 Templates</div>
                    <div class="card-desc">
                      Ready-to-use policy templates and guidelines
                    </div>
                  </div>
                </div>
              </div>

              <!-- Enhanced Decorative Elements -->
              <div class="dashboard-glow dashboard-glow-1 legal-glow"></div>
              <div class="dashboard-glow dashboard-glow-2 legal-glow"></div>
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
          <div class="text-white text-sm mt-2">Explore</div>
        </div>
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
  name: 'WikiHeroSection',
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
/* Hero Banner Wrapper */
.hero-banner-wrapper {
  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-attachment: fixed;
  min-height: 100vh;
  transition: background-image 1s ease-in-out;
}

.hero-banner-wrapper.statutory-wiki-view {
  background-image: url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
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
  @apply px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-l-lg transition-all duration-300;
  color: white !important;
}

.cta-phone:hover {
  background: rgba(255, 255, 255, 0.2) !important;
}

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
  @apply px-4 py-2 text-white rounded-r-lg transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
}

.cta-demo:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
}

.mobile-menu-btn {
  @apply p-2 rounded-lg transition-colors duration-300;
}

.mobile-menu-btn:hover {
  background: rgba(255, 255, 255, 0.1) !important;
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

.content-view.view-active .search-container {
  animation-delay: 0.8s;
}

.content-view.view-active .hero-stats {
  animation-delay: 1s;
}

.content-view.view-active .flex:last-child {
  animation-delay: 1.2s;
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

/* Search Container */
.search-container input:focus {
  box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
}

/* Dashboard Views */
.hero-visual {
  position: relative;
  margin-top: 2rem;
  height: 400px;
}

.dashboard-preview {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 400px;
  opacity: 0;
  transform: translateY(30px);
  transition: all 1s ease-in-out;
  pointer-events: none;
}

.dashboard-preview.view-active {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.dashboard-card {
  @apply backdrop-blur-md rounded-2xl border;
  background: rgba(255, 255, 255, 0.12);
  border-color: rgba(255, 255, 255, 0.2);
  padding: 2rem;
  position: relative;
  overflow: hidden;
  transform: translateX(30px) scale(0.98);
  opacity: 0;
  animation: dashboardSlideIn 1s ease-out forwards;
  animation-delay: 1.2s;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
  z-index: 1;
  width: 100%;
  max-width: 350px;
}

.dashboard-preview.view-active .dashboard-card {
  animation-delay: 0.5s;
}

@keyframes dashboardSlideIn {
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

.statutory-card {
  border-color: rgba(99, 102, 241, 0.3);
  background: rgba(99, 102, 241, 0.08);
  box-shadow: 0 25px 50px -12px rgba(99, 102, 241, 0.2);
}

/* Card styling */
.card-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.status-indicator {
  @apply flex items-center;
}

.card-content {
  color: white;
}

/* Enhanced Stats Grid */
.stats-grid-enhanced {
  @apply flex flex-col gap-4 mb-6;
}

.stat-box-large {
  @apply flex items-center gap-3 p-3 rounded-lg;
  background: rgba(255, 255, 255, 0.05);
}

.stat-icon {
  @apply w-10 h-10 rounded-full flex items-center justify-center;
  background: rgba(255, 255, 255, 0.1);
}

.stat-number {
  @apply text-2xl font-bold text-white mb-1;
}

.stat-label {
  @apply text-sm text-gray-300 mb-1;
}

.stat-trend {
  @apply text-xs font-medium;
}

.stat-trend.legal-trend {
  @apply text-blue-400;
}

/* Legal Specific Styles */
.legal-monitoring {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.compliance-monitoring {
  background: linear-gradient(135deg, #10b981, #059669);
}

.legal-updates {
  @apply space-y-2;
}

.legal-update-item {
  @apply flex items-center text-sm text-gray-300;
}

.update-icon {
  @apply w-6 h-6 rounded-full flex items-center justify-center mr-3;
  background: rgba(255, 255, 255, 0.1);
}

.update-text {
  @apply text-xs;
}

/* Rotating Cards Container */
.rotating-cards-container {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  pointer-events: none;
  z-index: 10;
}

.rotating-cards {
  position: relative;
  width: 100%;
  height: 100%;
}

.rotating-card {
  @apply absolute backdrop-blur-md rounded-xl border;
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.25);
  padding: 1.2rem;
  width: 220px;
  opacity: 0;
  transform: scale(0.8) translateY(20px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
}

.rotating-card.active {
  opacity: 1;
  transform: scale(1) translateY(0);
}

/* Legal Card Positioning */
.legal-card-1 {
  top: -30px;
  right: -50px;
  transform-origin: center;
}

.legal-card-2 {
  top: 120px;
  right: -70px;
  transform-origin: center;
}

.legal-card-3 {
  bottom: -10px;
  left: -60px;
  transform-origin: center;
}

/* Card Content */
.card-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center mb-3;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.labor-law-icon {
  @apply text-white;
  background: linear-gradient(135deg, #dc2626, #991b1b);
}

.tax-compliance-icon {
  @apply text-white;
  background: linear-gradient(135deg, #059669, #047857);
}

.hr-policy-icon {
  @apply text-white;
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
}

.card-title {
  @apply text-white font-semibold text-sm mb-2;
}

.card-metric {
  @apply text-blue-300 font-bold text-lg mb-2;
}

.card-desc {
  @apply text-gray-300 text-xs leading-relaxed;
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
    rgba(99, 102, 241, 0.1),
    rgba(139, 92, 246, 0.1)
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

/* Dashboard Glows */
.dashboard-glow {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  pointer-events: none;
}

.dashboard-glow-1 {
  top: -50px;
  right: -50px;
  width: 100px;
  height: 100px;
  background: linear-gradient(
    45deg,
    rgba(99, 102, 241, 0.3),
    rgba(139, 92, 246, 0.3)
  );
  animation: glow1 3s ease-in-out infinite alternate;
  animation-delay: 2s;
  opacity: 0;
}

.dashboard-glow-2 {
  bottom: -30px;
  left: -30px;
  width: 80px;
  height: 80px;
  background: linear-gradient(
    45deg,
    rgba(59, 130, 246, 0.3),
    rgba(16, 185, 129, 0.3)
  );
  animation: glow2 4s ease-in-out infinite alternate;
  animation-delay: 2.5s;
  opacity: 0;
}

.legal-glow {
  background: linear-gradient(
    45deg,
    rgba(99, 102, 241, 0.3),
    rgba(139, 92, 246, 0.3)
  ) !important;
}

@keyframes glow1 {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 0.6;
    transform: scale(1.2);
  }
}

@keyframes glow2 {
  0% {
    opacity: 0;
    transform: scale(1.2);
  }
  100% {
    opacity: 0.4;
    transform: scale(0.8);
  }
}

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  @apply text-white border-none;
  box-shadow: 0 4px 15px rgba(124, 58, 237, 0.4);
}

.btn-primary:hover {
  box-shadow: 0 8px 25px rgba(124, 58, 237, 0.6);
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

/* Hero Stats */
.stat-item {
  @apply text-center;
}

/* Text Gradient Fallback */
.text-gradient {
  color: #3b82f6; /* Fallback color */
  background: linear-gradient(to right, #3b82f6, #9333ea);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Fallback for browsers that don't support background-clip */
@supports not (background-clip: text) {
  .text-gradient {
    color: #3b82f6 !important;
    background: none !important;
  }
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

  .dashboard-preview {
    position: relative;
    top: 0;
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

  .search-container {
    margin-bottom: 1.5rem;
  }

  .search-container input {
    padding: 1rem;
    font-size: 1rem;
  }
}
</style>
