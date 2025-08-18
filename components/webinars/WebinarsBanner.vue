<template>
  <div class="hero-banner-wrapper webinars-view">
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
      style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;"
    >
      <!-- Background Overlay -->
      <div
        class="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40 z-10"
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
      <div class="relative z-20 container mx-auto px-4 xl:px-6 pt-20">
        <div class="flex items-center justify-center min-h-[70vh]">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full max-w-7xl">
            <!-- Left Column - Text Content -->
            <div class="text-white hero-content">
              <div class="content-view view-active">
                <div
                  class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
                >
                  <h5 class="text-white text-sm font-medium flex items-center">
                    <div
                      class="w-2 h-2 bg-blue-400 rounded-full mr-2 pulse-animation"
                    ></div>
                    Expert-Led Training
                  </h5>
                </div>

                <h1
                  class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
                >
                  HR Webinars &
                  <span class="text-gradient-safe">Training Sessions</span><br />
                  Master Best Practices
                </h1>

                <p
                  class="hero-description text-xl text-gray-200 mb-8 leading-relaxed"
                >
                  Join expert-led webinars and training sessions to advance your HR career. Learn compliance, best practices, and cutting-edge strategies from industry leaders.
                </p>

                <div class="hero-stats flex items-center space-x-8 mb-8">
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">{{ totalWebinars }}+</div>
                    <div class="text-sm text-gray-300">Live Sessions</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">{{ totalAttendees }}+</div>
                    <div class="text-sm text-gray-300">Attendees</div>
                  </div>
                  <div class="stat-item">
                    <div class="text-2xl font-bold text-white">UAE</div>
                    <div class="text-sm text-gray-300">Focused</div>
                  </div>
                </div>

                <!-- <div class="flex flex-col sm:flex-row gap-4">
                  <button class="btn btn-primary group" @click="scrollToWebinars">
                    <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
                    View Upcoming Sessions
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                  <NuxtLink to="/contact">
                    <button class="btn btn-secondary">
                      <font-awesome-icon
                        :icon="['fas', 'calendar-plus']"
                        class="mr-2"
                      />
                      Schedule Custom Training
                    </button>
                  </NuxtLink>
                </div> -->
              </div>
            </div>

            <!-- Right Column - Webinar Preview Visual -->
            <div class="hidden lg:block hero-visual">
              <div class="webinar-preview-dashboard">
                <!-- Main Webinar Dashboard Card -->
                <div class="dashboard-card main-card webinar-card">
                  <div class="card-header">
                    <div class="flex items-center justify-between">
                      <h3
                        class="text-white font-semibold text-lg flex items-center"
                      >
                        <font-awesome-icon
                          :icon="['fas', 'video']"
                          class="mr-2 text-blue-400"
                        />
                        Live Training Hub
                      </h3>
                      <div class="status-indicator">
                        <div
                          class="w-2 h-2 bg-red-400 rounded-full pulse-animation"
                        ></div>
                        <span class="text-xs text-gray-300 ml-2">{{ webinarStats.liveCount }} Live Now</span>
                      </div>
                    </div>
                  </div>

                  <div class="card-content">
                    <!-- Webinar Stats Grid -->
                    <div class="stats-grid-enhanced">
                      <div class="stat-box-large">
                        <div class="stat-icon webinar-icon">
                          <font-awesome-icon
                            :icon="['fas', 'users']"
                            class="text-blue-400"
                          />
                        </div>
                        <div>
                          <div class="stat-number">{{ webinarStats.attendees }}</div>
                          <div class="stat-label">Active Attendees</div>
                          <div class="stat-trend positive">+15% This Month</div>
                        </div>
                      </div>

                      <div class="stat-box-large">
                        <div class="stat-icon webinar-icon">
                          <font-awesome-icon
                            :icon="['fas', 'clock']"
                            class="text-green-400"
                          />
                        </div>
                        <div>
                          <div class="stat-number">{{ webinarStats.hoursLearned }}</div>
                          <div class="stat-label">Hours of Learning</div>
                          <div class="stat-trend positive">High Engagement</div>
                        </div>
                      </div>
                    </div>

                    <!-- Upcoming Sessions List -->
                    <div class="upcoming-sessions">
                      <h4 class="text-white text-sm font-medium mb-3">
                        Next Sessions
                      </h4>
                      <div class="session-list">
                        <div class="session-item" v-for="session in upcomingSessions" :key="session.id">
                          <span class="session-icon-small">
                            <font-awesome-icon
                              :icon="session.icon"
                              :class="session.iconColor"
                            />
                          </span>
                          <span class="session-name">{{ session.name }}</span>
                          <span class="session-time">{{ session.time }}</span>
                        </div>
                      </div>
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
          <div class="text-white text-sm mt-2">Explore</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'WebinarsBanner',
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
      totalWebinars: 50,
      totalAttendees: 5000,
      
      webinarStats: {
        liveCount: 3,
        attendees: 247,
        hoursLearned: 1250
      },
      
      upcomingSessions: [
        {
          id: 1,
          name: 'UAE Labor Law Updates',
          time: 'Today 2PM',
          icon: ['fas', 'gavel'],
          iconColor: 'text-red-400'
        },
        {
          id: 2,
          name: 'Performance Management',
          time: 'Tomorrow 10AM',
          icon: ['fas', 'chart-line'],
          iconColor: 'text-blue-400'
        },
        {
          id: 3,
          name: 'Recruitment Best Practices',
          time: 'Wed 3PM',
          icon: ['fas', 'user-plus'],
          iconColor: 'text-green-400'
        }
      ]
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
    scrollToWebinars() {
      this.$emit('scroll-to-webinars')
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Hero Banner Wrapper */
.hero-banner-wrapper {
  background: white;
  min-height: 100vh;
  transition: background-image 1s ease-in-out;
}

.hero-banner-wrapper.webinars-view {
  background: white;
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

.content-view.view-active .hero-stats {
  animation-delay: 0.8s;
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

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #9333ea;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #9333ea !important;
    background: none !important;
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
  background: linear-gradient(45deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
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

/* Hero Stats */
.stat-item {
  @apply text-center;
}

/* Buttons - Match HomeBanner.vue styling exactly */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  background: linear-gradient(to right, #9333ea, #ec4899) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(to right, #7c3aed, #db2777) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.6);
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

/* Dashboard Card */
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
  animation-delay: 0.5s;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.4);
  z-index: 1;
  width: 100%;
  max-width: 350px;
}

@keyframes dashboardSlideIn {
  to {
    opacity: 1;
    transform: translateX(0) scale(1);
  }
}

.card-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}

.card-content {
  color: white;
}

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

.stat-trend.positive {
  @apply text-green-400;
}

.upcoming-sessions {
  margin-top: 1.5rem;
}

.session-list {
  @apply space-y-2;
}

.session-item {
  @apply flex items-center text-sm text-gray-300;
}

.session-icon-small {
  @apply w-6 h-6 rounded-full flex items-center justify-center mr-3;
  background: rgba(255, 255, 255, 0.1);
}

.session-name {
  @apply flex-1 text-xs;
}

.session-time {
  @apply text-xs text-blue-400 font-medium;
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