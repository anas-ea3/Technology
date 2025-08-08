<template>
  <div class="hero-banner-wrapper" :class="currentView === 0 ? 'ai-view' : 'hr-view'">
    <!-- Sticky Navbar integrated in hero -->
    <nav
      :class="
        'hero-navbar fixed top-0 w-full z-50 transition-all duration-300' +
        (scrolled
          ? ' bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200/30'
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
              <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-2" />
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
    <div class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden">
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
      <div class="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <!-- Left Column - Text Content -->
          <div class="text-white hero-content">
            
            <!-- AI Employee View -->
            <div 
              v-show="currentView === 0"
              class="content-view ai-content"
              :class="{ 'view-active': currentView === 0 }"
            >
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center">
                  <div
                    class="w-2 h-2 bg-blue-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  AI-Powered Virtual Employee
                </h5>
              </div>

              <h1
                class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              >
                Meet Your
                <span
                  class="text-gradient bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent"
                  >AI Employee</span
                ><br />
                that never sleeps
              </h1>

              <p
                class="hero-description text-xl text-gray-200 mb-8 max-w-lg leading-relaxed"
              >
                RadixHR's AI employee works 24/7, monitors your organization,
                automates complex tasks, and provides intelligent insights to help
                you make better decisions.
              </p>

              <div class="hero-stats flex items-center space-x-8 mb-8">
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">24/7</div>
                  <div class="text-sm text-gray-300">AI Monitoring</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">95%</div>
                  <div class="text-sm text-gray-300">Task Automation</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">Real-time</div>
                  <div class="text-sm text-gray-300">Insights</div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4">
                <NuxtLink to="/contact">
                  <button class="btn btn-ai group">
                    <font-awesome-icon
                      :icon="['fas', 'robot']"
                      class="mr-2"
                    />
                    Meet AI Employee
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </NuxtLink>
                <NuxtLink to="/why-radixhr">
                  <button class="btn btn-secondary">
                    <font-awesome-icon
                      :icon="['fas', 'chart-line']"
                      class="mr-2"
                    />
                    See AI in Action
                  </button>
                </NuxtLink>
              </div>
            </div>

            <!-- HR Management View -->
            <div 
              v-show="currentView === 1"
              class="content-view hr-content"
              :class="{ 'view-active': currentView === 1 }"
            >
              <div
                class="badge bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full inline-block mb-6 border border-white/20"
              >
                <h5 class="text-white text-sm font-medium flex items-center">
                  <div
                    class="w-2 h-2 bg-green-400 rounded-full mr-2 pulse-animation"
                  ></div>
                  People, Process Management
                </h5>
              </div>

              <h1
                class="hero-title text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6"
              >
                The
                <span
                  class="text-gradient bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"
                  >one-stop shop</span
                ><br />
                for all your organization needs
              </h1>

              <p
                class="hero-description text-xl text-gray-200 mb-8 max-w-lg leading-relaxed"
              >
                RadixHR is a modern, all-in-one HR and people management solution
                for SMEs. It reduces the daily hassle of managing your processes
                and automates them.
              </p>

              <div class="hero-stats flex items-center space-x-8 mb-8">
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">500+</div>
                  <div class="text-sm text-gray-300">Companies Trust Us</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">99.9%</div>
                  <div class="text-sm text-gray-300">Uptime</div>
                </div>
                <div class="stat-item">
                  <div class="text-2xl font-bold text-white">24/7</div>
                  <div class="text-sm text-gray-300">Support</div>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-4">
                <NuxtLink to="/why-radixhr">
                  <button class="btn btn-primary group">
                    Learn More
                    <font-awesome-icon
                      :icon="['fas', 'arrow-right']"
                      class="ml-2 group-hover:translate-x-1 transition-transform"
                    />
                  </button>
                </NuxtLink>
                <NuxtLink to="/contact">
                  <button class="btn btn-secondary">
                    <font-awesome-icon
                      :icon="['fas', 'play-circle']"
                      class="mr-2"
                    />
                    Start Free Trial
                  </button>
                </NuxtLink>
              </div>
            </div>
          </div>

          <!-- Right Column - Interactive Dashboard with Rotating Cards -->
          <div class="hidden lg:block hero-visual">
            
            <!-- AI Employee Dashboard -->
            <div 
              v-show="currentView === 0"
              class="dashboard-preview ai-dashboard"
              :class="{ 'view-active': currentView === 0 }"
            >
              <!-- AI Control Center -->
              <div class="dashboard-card main-card ai-card">
                <div class="card-header">
                  <div class="flex items-center justify-between">
                    <h3 class="text-white font-semibold text-lg flex items-center">
                      <font-awesome-icon :icon="['fas', 'robot']" class="mr-2 text-blue-400" />
                      AI Control Center
                    </h3>
                    <div class="status-indicator">
                      <div
                        class="w-2 h-2 bg-blue-400 rounded-full pulse-animation"
                      ></div>
                      <span class="text-xs text-gray-300 ml-2">AI Active</span>
                    </div>
                  </div>
                </div>

                <div class="card-content">
                  <!-- AI Stats Grid -->
                  <div class="stats-grid-enhanced">
                    <div class="stat-box-large">
                      <div class="stat-icon ai-monitoring">
                        <font-awesome-icon
                          :icon="['fas', 'eye']"
                          class="text-cyan-400"
                        />
                      </div>
                      <div>
                        <div class="stat-number">1,247</div>
                        <div class="stat-label">Employees Monitored</div>
                        <div class="stat-trend ai-trend">AI Learning Active</div>
                      </div>
                    </div>

                    <div class="stat-box-large">
                      <div class="stat-icon ai-automation">
                        <font-awesome-icon
                          :icon="['fas', 'cogs']"
                          class="text-purple-400"
                        />
                      </div>
                      <div>
                        <div class="stat-number">247</div>
                        <div class="stat-label">Tasks Automated Today</div>
                        <div class="stat-trend ai-trend">+15 vs yesterday</div>
                      </div>
                    </div>
                  </div>

                  <!-- AI Actions Overview -->
                  <div class="departments-overview">
                    <h4 class="text-white text-sm font-medium mb-3">
                      AI Actions Today
                    </h4>
                    <div class="ai-actions">
                      <div class="ai-action-item">
                        <span class="action-icon">
                          <font-awesome-icon :icon="['fas', 'file-alt']" class="text-green-400" />
                        </span>
                        <span class="action-text">Generated 15 reports</span>
                      </div>
                      <div class="ai-action-item">
                        <span class="action-icon">
                          <font-awesome-icon :icon="['fas', 'bell']" class="text-yellow-400" />
                        </span>
                        <span class="action-text">Sent 28 notifications</span>
                      </div>
                      <div class="ai-action-item">
                        <span class="action-icon">
                          <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-red-400" />
                        </span>
                        <span class="action-text">Detected 3 anomalies</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- AI Floating Cards -->
              <div class="rotating-cards-container">
                <div class="rotating-cards">
                  <!-- AI Card 1: Smart Monitoring -->
                  <div class="rotating-card ai-card-1 active">
                    <div class="card-icon ai-monitoring-icon">
                      <font-awesome-icon :icon="['fas', 'brain']" />
                    </div>
                    <div class="card-title">Smart Monitoring</div>
                    <div class="card-metric">24/7 Active</div>
                    <div class="card-desc">
                      AI continuously monitors all employee activities
                    </div>
                  </div>

                  <!-- AI Card 2: Auto Reports -->
                  <div class="rotating-card ai-card-2">
                    <div class="card-icon ai-report-icon">
                      <font-awesome-icon :icon="['fas', 'chart-line']" />
                    </div>
                    <div class="card-title">Auto Reports</div>
                    <div class="card-metric">15 Generated</div>
                    <div class="card-desc">
                      Intelligent report generation and insights
                    </div>
                  </div>

                  <!-- AI Card 3: Predictive Analytics -->
                  <div class="rotating-card ai-card-3">
                    <div class="card-icon ai-predict-icon">
                      <font-awesome-icon :icon="['fas', 'magic-wand-sparkles']" />
                    </div>
                    <div class="card-title">Predictive AI</div>
                    <div class="card-metric">95% Accuracy</div>
                    <div class="card-desc">
                      Predicts trends and potential issues
                    </div>
                  </div>
                </div>
              </div>

              <!-- Enhanced Decorative Elements for AI -->
              <div class="dashboard-glow dashboard-glow-1 ai-glow"></div>
              <div class="dashboard-glow dashboard-glow-2 ai-glow"></div>
            </div>

            <!-- HR Management Dashboard -->
            <div 
              v-show="currentView === 1"
              class="dashboard-preview hr-dashboard"
              :class="{ 'view-active': currentView === 1 }"
            >
              <!-- Background Dashboard Card (Enhanced) -->
              <div class="dashboard-card main-card">
                <div class="card-header">
                  <div class="flex items-center justify-between">
                    <h3 class="text-white font-semibold text-lg">
                      RadixHR Analytics
                    </h3>
                    <div class="status-indicator">
                      <div
                        class="w-2 h-2 bg-green-400 rounded-full pulse-animation"
                      ></div>
                      <span class="text-xs text-gray-300 ml-2"
                        >Live Dashboard</span
                      >
                    </div>
                  </div>
                </div>

                <div class="card-content">
                  <!-- Enhanced Stats Grid -->
                  <div class="stats-grid-enhanced">
                    <div class="stat-box-large">
                      <div class="stat-icon">
                        <font-awesome-icon
                          :icon="['fas', 'building']"
                          class="text-blue-400"
                        />
                      </div>
                      <div>
                        <div class="stat-number">1,247</div>
                        <div class="stat-label">Total Employees</div>
                        <div class="stat-trend positive">+12% this month</div>
                      </div>
                    </div>

                    <div class="stat-box-large">
                      <div class="stat-icon">
                        <font-awesome-icon
                          :icon="['fas', 'clock']"
                          class="text-green-400"
                        />
                      </div>
                      <div>
                        <div class="stat-number">98.5%</div>
                        <div class="stat-label">Attendance Rate</div>
                        <div class="stat-trend positive">
                          +2.1% vs last week
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Department Overview -->
                  <div class="departments-overview">
                    <h4 class="text-white text-sm font-medium mb-3">
                      Department Performance
                    </h4>
                    <div class="dept-bars">
                      <div class="dept-bar">
                        <span class="dept-name">Sales</span>
                        <div class="progress-bar">
                          <div class="progress progress-92"></div>
                        </div>
                        <span class="dept-score">92%</span>
                      </div>
                      <div class="dept-bar">
                        <span class="dept-name">Engineering</span>
                        <div class="progress-bar">
                          <div class="progress progress-88"></div>
                        </div>
                        <span class="dept-score">88%</span>
                      </div>
                      <div class="dept-bar">
                        <span class="dept-name">Marketing</span>
                        <div class="progress-bar">
                          <div class="progress progress-95"></div>
                        </div>
                        <span class="dept-score">95%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Rotating Feature Cards -->
              <div class="rotating-cards-container">
                <div class="rotating-cards">
                  <!-- Card 1: Employee Management -->
                  <div
                    class="rotating-card card-1"
                    :class="{ active: activeCard === 0 }"
                  >
                    <div class="card-icon employee-icon">
                      <font-awesome-icon :icon="['fas', 'user-tie']" />
                    </div>
                    <div class="card-title">Employee Profiles</div>
                    <div class="card-metric">850+ Active</div>
                    <div class="card-desc">
                      Complete employee database with skills tracking
                    </div>
                  </div>

                  <!-- Card 2: Payroll Processing -->
                  <div
                    class="rotating-card card-2"
                    :class="{ active: activeCard === 1 }"
                  >
                    <div class="card-icon payroll-icon">
                      <font-awesome-icon :icon="['fas', 'money-bill-wave']" />
                    </div>
                    <div class="card-title">Smart Payroll</div>
                    <div class="card-metric">$2.4M Processed</div>
                    <div class="card-desc">
                      Automated calculations with compliance
                    </div>
                  </div>

                  <!-- Card 3: Leave Management -->
                  <div
                    class="rotating-card card-3"
                    :class="{ active: activeCard === 2 }"
                  >
                    <div class="card-icon leave-icon">
                      <font-awesome-icon :icon="['fas', 'calendar-check']" />
                    </div>
                    <div class="card-title">Leave Tracker</div>
                    <div class="card-metric">156 Requests</div>
                    <div class="card-desc">Streamlined approval workflows</div>
                  </div>

                  <!-- Card 4: Performance Analytics -->
                  <div
                    class="rotating-card card-4"
                    :class="{ active: activeCard === 3 }"
                  >
                    <div class="card-icon analytics-icon-new">
                      <font-awesome-icon :icon="['fas', 'chart-bar']" />
                    </div>
                    <div class="card-title">Performance Hub</div>
                    <div class="card-metric">Real-time</div>
                    <div class="card-desc">
                      360° employee performance insights
                    </div>
                  </div>

                  <!-- Card 5: Recruitment -->
                  <div
                    class="rotating-card card-5"
                    :class="{ active: activeCard === 4 }"
                  >
                    <div class="card-icon recruitment-icon">
                      <font-awesome-icon :icon="['fas', 'handshake']" />
                    </div>
                    <div class="card-title">Talent Acquisition</div>
                    <div class="card-metric">45 Open Roles</div>
                    <div class="card-desc">End-to-end recruitment pipeline</div>
                  </div>

                  <!-- Card 6: Compliance -->
                  <div
                    class="rotating-card card-6"
                    :class="{ active: activeCard === 5 }"
                  >
                    <div class="card-icon compliance-icon">
                      <font-awesome-icon :icon="['fas', 'shield-alt']" />
                    </div>
                    <div class="card-title">Compliance Suite</div>
                    <div class="card-metric">100% Secure</div>
                    <div class="card-desc">
                      UAE labor law compliance built-in
                    </div>
                  </div>
                </div>
              </div>

              <!-- Enhanced Decorative Elements -->
              <div class="dashboard-glow dashboard-glow-1"></div>
              <div class="dashboard-glow dashboard-glow-2"></div>
              <div class="dashboard-glow dashboard-glow-3"></div>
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
  data() {
    return {
      scrolled: false,
      mobileMenuOpen: false,
      activeCard: 0,
      cardRotationInterval: null,
      currentView: 0, // 0 = AI Employee, 1 = HR Management
      viewSwitchInterval: null,
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this.startCardRotation()
    this.startViewSwitching()
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
    this.stopCardRotation()
    this.stopViewSwitching()
  },
  methods: {
    handleScroll() {
      this.scrolled = window.scrollY > 50
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    startCardRotation() {
      this.cardRotationInterval = setInterval(() => {
        this.activeCard = (this.activeCard + 1) % 6
      }, 3000) // Rotate every 3 seconds
    },
    stopCardRotation() {
      if (this.cardRotationInterval) {
        clearInterval(this.cardRotationInterval)
      }
    },
    startViewSwitching() {
      this.viewSwitchInterval = setInterval(() => {
        this.currentView = (this.currentView + 1) % 2
      }, 8000) // Switch every 8 seconds
    },
    stopViewSwitching() {
      if (this.viewSwitchInterval) {
        clearInterval(this.viewSwitchInterval)
      }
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

.hero-banner-wrapper.ai-view {
  background-image: url('https://images.unsplash.com/photo-1555949963-aa79dcee981c?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
}

.hero-banner-wrapper.hr-view {
  background-image: url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80');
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
  @apply px-4 py-2 bg-white/10 backdrop-blur-sm text-white border border-white/20 rounded-l-lg hover:bg-white/20 transition-all duration-300;
}

.cta-demo {
  @apply px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-r-lg hover:from-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105;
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

/* Hero Content Animations for active view only */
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
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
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

.ai-card {
  border-color: rgba(59, 130, 246, 0.3);
  background: rgba(59, 130, 246, 0.08);
  box-shadow: 0 25px 50px -12px rgba(59, 130, 246, 0.2);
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

.stat-trend.positive {
  @apply text-green-400;
}

.stat-trend.ai-trend {
  @apply text-cyan-400;
}

/* Department Overview */
.departments-overview {
  margin-top: 1.5rem;
}

.dept-bars {
  @apply space-y-3;
}

.dept-bar {
  @apply flex items-center gap-3;
}

.dept-name {
  @apply text-xs text-gray-300 w-20 text-right;
}

.progress-bar {
  @apply flex-1 h-2 rounded-full;
  background: rgba(255, 255, 255, 0.1);
}

.progress {
  @apply h-full rounded-full bg-gradient-to-r from-blue-400 to-purple-500;
  animation: progressGrow 2s ease-out forwards;
  animation-delay: 1.8s;
  width: 0;
}

.progress-92 {
  animation-delay: 1.8s;
  --progress-width: 92%;
}
.progress-88 {
  animation-delay: 2s;
  --progress-width: 88%;
}
.progress-95 {
  animation-delay: 2.2s;
  --progress-width: 95%;
}

@keyframes progressGrow {
  to {
    width: var(--progress-width, 0%);
  }
}

.dept-score {
  @apply text-xs text-white font-medium w-10;
}

/* AI Dashboard Styles */
.ai-monitoring {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.ai-automation {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.ai-actions {
  @apply space-y-2;
}

.ai-action-item {
  @apply flex items-center text-sm text-gray-300;
}

.action-icon {
  @apply w-6 h-6 rounded-full flex items-center justify-center mr-3;
  background: rgba(255, 255, 255, 0.1);
}

.action-text {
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

/* Card Positioning for HR Dashboard */
.card-1 {
  top: -30px;
  right: -50px;
  transform-origin: center;
}

.card-2 {
  top: 80px;
  right: -80px;
  transform-origin: center;
}

.card-3 {
  top: 200px;
  right: -60px;
  transform-origin: center;
}

.card-4 {
  bottom: 80px;
  right: -70px;
  transform-origin: center;
}

.card-5 {
  bottom: -20px;
  left: -50px;
  transform-origin: center;
}

.card-6 {
  top: 150px;
  left: -80px;
  transform-origin: center;
}

/* AI Card Positioning */
.ai-card-1 {
  top: -20px;
  right: -40px;
  transform-origin: center;
}

.ai-card-2 {
  top: 120px;
  right: -70px;
  transform-origin: center;
}

.ai-card-3 {
  bottom: -10px;
  left: -60px;
  transform-origin: center;
}

/* Card Content */
.card-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center mb-3;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

.employee-icon {
  @apply text-white;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.payroll-icon {
  @apply text-white;
  background: linear-gradient(135deg, #10b981, #059669);
}

.leave-icon {
  @apply text-white;
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.analytics-icon-new {
  @apply text-white;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.recruitment-icon {
  @apply text-white;
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.compliance-icon {
  @apply text-white;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
}

/* AI Card Icons */
.ai-monitoring-icon {
  @apply text-white;
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.ai-report-icon {
  @apply text-white;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.ai-predict-icon {
  @apply text-white;
  background: linear-gradient(135deg, #ec4899, #be185d);
}

.card-title {
  @apply text-white font-semibold text-sm mb-2;
}

.card-metric {
  @apply text-purple-300 font-bold text-lg mb-2;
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
    rgba(168, 85, 247, 0.3),
    rgba(236, 72, 153, 0.3)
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

.dashboard-glow-3 {
  top: 50%;
  right: -40px;
  width: 60px;
  height: 60px;
  background: linear-gradient(
    45deg,
    rgba(245, 158, 11, 0.3),
    rgba(239, 68, 68, 0.3)
  );
  animation: glow1 5s ease-in-out infinite alternate;
  animation-delay: 3s;
  opacity: 0;
}

.ai-glow {
  background: linear-gradient(
    45deg,
    rgba(59, 130, 246, 0.3),
    rgba(6, 182, 212, 0.3)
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
  @apply bg-gradient-to-r from-purple-600 to-pink-600 text-white border-none;
  box-shadow: 0 4px 15px rgba(168, 85, 247, 0.4);
}

.btn-primary:hover {
  @apply from-purple-700 to-pink-700;
  box-shadow: 0 8px 25px rgba(168, 85, 247, 0.6);
}

.btn-ai {
  @apply bg-gradient-to-r from-blue-500 to-cyan-500 text-white border-none;
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
}

.btn-ai:hover {
  @apply from-blue-600 to-cyan-600;
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.6);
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
}
</style>