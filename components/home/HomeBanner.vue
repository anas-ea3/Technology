<template>
  <div
    class="hero-banner-wrapper"
    :class="currentView === 0 ? 'ai-view' : 'hr-view'"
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
      </div>
    </nav>

    <!-- Hero Section -->
    <div
      class="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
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
                automates complex tasks, and provides intelligent insights to
                help you make better decisions.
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
                    <font-awesome-icon :icon="['fas', 'robot']" class="mr-2" />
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
                RadixHR is a modern, all-in-one HR and people management
                solution for SMEs. It reduces the daily hassle of managing your
                processes and automates them.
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
                      :icon="['fas', 'circle-play']"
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
                    <h3
                      class="text-white font-semibold text-lg flex items-center"
                    >
                      <font-awesome-icon
                        :icon="['fas', 'robot']"
                        class="mr-2 text-blue-400"
                      />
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
                        <div class="stat-trend ai-trend">
                          AI Learning Active
                        </div>
                      </div>
                    </div>

                    <div class="stat-box-large">
                      <div class="stat-icon ai-automation">
                        <font-awesome-icon
                          :icon="['fas', 'gear']"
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
                          <font-awesome-icon
                            :icon="['fas', 'file-alt']"
                            class="text-green-400"
                          />
                        </span>
                        <span class="action-text">Generated 15 reports</span>
                      </div>
                      <div class="ai-action-item">
                        <span class="action-icon">
                          <font-awesome-icon
                            :icon="['fas', 'bell']"
                            class="text-yellow-400"
                          />
                        </span>
                        <span class="action-text">Sent 28 notifications</span>
                      </div>
                      <div class="ai-action-item">
                        <span class="action-icon">
                          <font-awesome-icon
                            :icon="['fas', 'shield-alt']"
                            class="text-red-400"
                          />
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
                  <!-- AI Card 1: Multi-Platform Integration -->
                  <div
                    class="rotating-card ai-card-1"
                    :class="{ active: activeCard === 0 }"
                  >
                    <div class="card-icon ai-integration-icon">
                      <font-awesome-icon :icon="['fas', 'plug']" />
                    </div>
                    <div class="card-title">Multi-Platform</div>
                    <div class="card-metric">4 Platforms</div>
                    <div class="card-desc">
                      Available on Slack, Teams, WhatsApp & Email
                    </div>
                    <div class="platform-icons">
                      <span class="platform-dot slack">S</span>
                      <span class="platform-dot teams">T</span>
                      <span class="platform-dot whatsapp">W</span>
                      <span class="platform-dot email">@</span>
                    </div>
                  </div>

                  <!-- AI Card 2: Meeting Assistant -->
                  <div
                    class="rotating-card ai-card-2"
                    :class="{ active: activeCard === 1 }"
                  >
                    <div class="card-icon ai-meeting-icon">
                      <font-awesome-icon :icon="['fas', 'video']" />
                    </div>
                    <div class="card-title">Meeting Assistant</div>
                    <div class="card-metric">Auto Join</div>
                    <div class="card-desc">
                      Joins meetings, takes notes, creates summaries
                    </div>
                    <div class="meeting-status">
                      <span class="status-dot active-meeting"></span>
                      <span class="meeting-text">In meeting</span>
                    </div>
                  </div>

                  <!-- AI Card 3: Voice Commands -->
                  <div
                    class="rotating-card ai-card-3"
                    :class="{ active: activeCard === 2 }"
                  >
                    <div class="card-icon ai-voice-icon">
                      <font-awesome-icon :icon="['fas', 'microphone']" />
                    </div>
                    <div class="card-title">Voice Assistant</div>
                    <div class="card-metric">Always Listening</div>
                    <div class="card-desc">
                      Voice-activated commands and responses
                    </div>
                    <div class="voice-indicator">
                      <div class="voice-wave"></div>
                      <div class="voice-wave"></div>
                      <div class="voice-wave"></div>
                    </div>
                  </div>

                  <!-- AI Card 4: Smart Notifications -->
                  <div
                    class="rotating-card ai-card-4"
                    :class="{ active: activeCard === 3 }"
                  >
                    <div class="card-icon ai-notification-icon">
                      <font-awesome-icon :icon="['fas', 'bell']" />
                    </div>
                    <div class="card-title">Smart Alerts</div>
                    <div class="card-metric">Real-time</div>
                    <div class="card-desc">
                      Intelligent notifications across all platforms
                    </div>
                    <div class="notification-badges">
                      <span class="badge urgent">2 Urgent</span>
                      <span class="badge normal">5 Normal</span>
                    </div>
                  </div>

                  <!-- AI Card 5: Document Processing -->
                  <div
                    class="rotating-card ai-card-5"
                    :class="{ active: activeCard === 4 }"
                  >
                    <div class="card-icon ai-document-icon">
                      <font-awesome-icon :icon="['fas', 'file-alt']" />
                    </div>
                    <div class="card-title">Document AI</div>
                    <div class="card-metric">Auto Process</div>
                    <div class="card-desc">
                      Reads, understands, and processes documents
                    </div>
                    <div class="doc-counter">
                      <span class="counter-number">47</span>
                      <span class="counter-label">processed today</span>
                    </div>
                  </div>

                  <!-- AI Card 6: Employee Onboarding -->
                  <div
                    class="rotating-card ai-card-6"
                    :class="{ active: activeCard === 5 }"
                  >
                    <div class="card-icon ai-onboarding-icon">
                      <font-awesome-icon :icon="['fas', 'user-plus']" />
                    </div>
                    <div class="card-title">Smart Onboarding</div>
                    <div class="card-metric">Automated</div>
                    <div class="card-desc">
                      Guides new employees through process
                    </div>
                    <div class="onboarding-progress">
                      <div class="progress-ring">
                        <span class="progress-text">73%</span>
                      </div>
                    </div>
                  </div>

                  <!-- AI Card 7: Policy Assistant -->
                  <div
                    class="rotating-card ai-card-7"
                    :class="{ active: activeCard === 6 }"
                  >
                    <div class="card-icon ai-policy-icon">
                      <font-awesome-icon :icon="['fas', 'gavel']" />
                    </div>
                    <div class="card-title">Policy Expert</div>
                    <div class="card-metric">Instant Answers</div>
                    <div class="card-desc">
                      Answers policy questions and compliance
                    </div>
                    <div class="policy-status">
                      <span class="policy-badge uae">UAE Law</span>
                      <span class="policy-badge company">Company</span>
                    </div>
                  </div>

                  <!-- AI Card 8: Task Automation -->
                  <div
                    class="rotating-card ai-card-8"
                    :class="{ active: activeCard === 7 }"
                  >
                    <div class="card-icon ai-automation-full-icon">
                      <font-awesome-icon :icon="['fas', 'gear']" />
                    </div>
                    <div class="card-title">Task Automation</div>
                    <div class="card-metric">247 Tasks</div>
                    <div class="card-desc">
                      Automated workflows and processes
                    </div>
                    <div class="automation-stats">
                      <span class="auto-stat">+15 today</span>
                      <span class="efficiency">95% efficient</span>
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
      cardRotationInterval: null as NodeJS.Timeout | null,
      currentView: 0, // 0 = AI Employee, 1 = HR Management
      viewSwitchInterval: null as NodeJS.Timeout | null,
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this.startCardRotation()
    this.startViewSwitching()
    setTimeout(() => {
      this.startCounterAnimation()
    }, 1000) // Start counters after initial animations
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
      // Check current view and rotate cards accordingly
      const maxCards = this.currentView === 0 ? 8 : 6 // 8 for AI, 6 for HR
      this.cardRotationInterval = setInterval(() => {
        this.activeCard = (this.activeCard + 1) % maxCards
      }, 3000) // Rotate every 3 seconds
    },
    stopCardRotation() {
      if (this.cardRotationInterval) {
        clearInterval(this.cardRotationInterval)
        this.cardRotationInterval = null
      }
    },
    startViewSwitching() {
      this.viewSwitchInterval = setInterval(() => {
        this.currentView = (this.currentView + 1) % 2
      }, 8000) // Switch every 8 seconds
    },
    startCounterAnimation() {
      const counters = document.querySelectorAll('.counter-animation')
      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0')
        let current = 0
        const increment = target / 60 // 60 frames for 1 second
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            counter.textContent = target + (target === 500 ? '+' : '')
            clearInterval(timer)
          } else {
            counter.textContent =
              Math.floor(current) + (target === 500 ? '+' : '')
          }
        }, 16) // 60fps
      })
    },
    stopViewSwitching() {
      if (this.viewSwitchInterval) {
        clearInterval(this.viewSwitchInterval)
        this.viewSwitchInterval = null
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

/* Enhanced Stats */
.enhanced-stat {
  @apply flex items-center space-x-3 p-3 rounded-lg transition-all duration-300;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.enhanced-stat:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateY(-2px);
}

.stat-icon-mini {
  @apply w-10 h-10 rounded-full flex items-center justify-center;
  background: rgba(255, 255, 255, 0.1);
}

.stat-content {
  @apply flex flex-col;
}

/* AI Capabilities Grid */
.ai-capabilities-grid {
  @apply grid grid-cols-1 gap-4;
}

.capability-item {
  @apply flex items-center space-x-4 p-4 rounded-xl transition-all duration-300;
  background: rgba(59, 130, 246, 0.1);
  border: 1px solid rgba(59, 130, 246, 0.2);
  backdrop-filter: blur(10px);
  opacity: 0;
  transform: translateX(-20px);
  animation: slideInFromLeft 0.6s ease-out forwards;
}

.capability-item:nth-child(1) {
  animation-delay: 0.2s;
}
.capability-item:nth-child(2) {
  animation-delay: 0.4s;
}
.capability-item:nth-child(3) {
  animation-delay: 0.6s;
}

.capability-item:hover {
  background: rgba(59, 130, 246, 0.15);
  transform: translateX(5px);
}

@keyframes slideInFromLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.capability-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white;
  min-width: 48px;
}

.ai-brain-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.ai-automation-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.ai-insights-icon {
  background: linear-gradient(135deg, #ec4899, #be185d);
}

.capability-content {
  @apply flex flex-col;
}

.capability-title {
  @apply text-white font-semibold text-sm mb-1;
}

.capability-desc {
  @apply text-gray-300 text-xs;
}

/* Key Features List */
.key-features-list {
  @apply space-y-3;
}

.feature-point {
  @apply flex items-center space-x-3 text-gray-200 text-sm;
  opacity: 0;
  transform: translateX(-20px);
  animation: slideInFromLeft 0.6s ease-out forwards;
}

.feature-point:nth-child(1) {
  animation-delay: 0.2s;
}
.feature-point:nth-child(2) {
  animation-delay: 0.4s;
}
.feature-point:nth-child(3) {
  animation-delay: 0.6s;
}

.feature-check {
  @apply w-6 h-6 rounded-full flex items-center justify-center text-green-400;
  background: rgba(34, 197, 94, 0.2);
  border: 1px solid rgba(34, 197, 94, 0.3);
  min-width: 24px;
}

/* Enhanced AI Actions */
.status-dot {
  @apply w-2 h-2 rounded-full mr-2;
  background: #22c55e;
  animation: pulse 2s infinite;
}

.ai-action-item {
  @apply flex items-center justify-between p-3 rounded-lg transition-all duration-300;
  background: rgba(255, 255, 255, 0.05);
  border-left: 3px solid transparent;
  opacity: 0;
  transform: translateX(-20px);
}

.ai-action-item:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(5px);
}

.animated-item {
  animation: slideInFromLeft 0.5s ease-out forwards;
}

.action-content {
  @apply flex flex-col flex-1 ml-3;
}

.action-time {
  @apply text-xs text-gray-400 mt-1;
}

.action-indicator {
  @apply w-2 h-2 rounded-full;
  background: rgba(156, 163, 175, 0.5);
}

.action-indicator.active {
  background: #ef4444;
  animation: pulse 1s infinite;
}

.success-icon {
  border-left-color: #22c55e;
}
.warning-icon {
  border-left-color: #eab308;
}
.alert-icon {
  border-left-color: #ef4444;
}
.info-icon {
  border-left-color: #3b82f6;
}

/* Enhanced AI Cards */
.enhanced-ai-card {
  border: 1px solid rgba(59, 130, 246, 0.3);
  background: rgba(59, 130, 246, 0.08);
}

.card-header-mini {
  @apply flex items-center justify-between mb-3;
}

.card-status {
  @apply text-xs font-medium;
}

.card-status.online {
  color: #22c55e;
}
.card-status.processing {
  color: #eab308;
}
.card-status.success {
  color: #06b6d4;
}

.card-progress {
  @apply mt-3;
}

.progress-bar-mini {
  @apply w-full h-1 rounded-full;
  background: rgba(255, 255, 255, 0.2);
}

.progress-fill {
  @apply h-full rounded-full bg-gradient-to-r from-blue-400 to-cyan-400;
  animation: progressFill 2s ease-out;
}

@keyframes progressFill {
  from {
    width: 0;
  }
}

.progress-text {
  @apply text-xs text-gray-300 mt-1 block;
}

.card-mini-stats {
  @apply mt-3;
}

.mini-stat {
  @apply text-xs text-green-400 font-medium;
}

.card-mini-chart {
  @apply mt-3;
}

.mini-bars {
  @apply flex items-end space-x-1 h-8;
}

.bar {
  @apply w-2 bg-gradient-to-t from-blue-400 to-cyan-400 rounded-sm;
  animation: barGrow 1.5s ease-out;
}

@keyframes barGrow {
  from {
    height: 0;
  }
}

.card-counter {
  @apply mt-3 flex items-center justify-between;
}

.counter-label {
  @apply text-xs text-gray-400;
}

.counter-value {
  @apply text-xs text-green-400 font-medium;
}

.sentiment-indicator {
  @apply mt-3;
}

.sentiment-bar {
  @apply h-1 rounded-full;
}

.sentiment-bar.positive {
  @apply bg-gradient-to-r from-green-400 to-emerald-400;
  width: 78%;
  animation: sentimentGrow 2s ease-out;
}

@keyframes sentimentGrow {
  from {
    width: 0;
  }
}

/* Additional AI Card Icons */
.ai-automation-card-icon {
  @apply text-white;
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.ai-sentiment-icon {
  @apply text-white;
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

.ai-integration-icon {
  @apply text-white;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
}

.ai-meeting-icon {
  @apply text-white;
  background: linear-gradient(135deg, #059669, #047857);
}

.ai-voice-icon {
  @apply text-white;
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
}

.ai-notification-icon {
  @apply text-white;
  background: linear-gradient(135deg, #ea580c, #dc2626);
}

.ai-document-icon {
  @apply text-white;
  background: linear-gradient(135deg, #0891b2, #0e7490);
}

.ai-onboarding-icon {
  @apply text-white;
  background: linear-gradient(135deg, #16a34a, #15803d);
}

.ai-policy-icon {
  @apply text-white;
  background: linear-gradient(135deg, #9333ea, #7c3aed);
}

.ai-automation-full-icon {
  @apply text-white;
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

/* Platform Icons */
.platform-icons {
  @apply flex items-center justify-between mt-3;
}

.platform-dot {
  @apply w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white;
}

.platform-dot.slack {
  background: #4a154b;
}

.platform-dot.teams {
  background: #6264a7;
}

.platform-dot.whatsapp {
  background: #25d366;
}

.platform-dot.email {
  background: #ea4335;
}

/* Meeting Status */
.meeting-status {
  @apply flex items-center mt-3;
}

.active-meeting {
  @apply w-2 h-2 rounded-full mr-2;
  background: #22c55e;
  animation: pulse 1.5s infinite;
}

.meeting-text {
  @apply text-xs text-green-300;
}

/* Voice Indicator */
.voice-indicator {
  @apply flex items-center justify-center space-x-1 mt-3 h-6;
}

.voice-wave {
  @apply w-1 bg-purple-400 rounded-full;
  animation: voiceWave 1.5s ease-in-out infinite;
}

.voice-wave:nth-child(1) {
  height: 12px;
  animation-delay: 0s;
}

.voice-wave:nth-child(2) {
  height: 20px;
  animation-delay: 0.3s;
}

.voice-wave:nth-child(3) {
  height: 16px;
  animation-delay: 0.6s;
}

@keyframes voiceWave {
  0%,
  100% {
    transform: scaleY(0.5);
  }
  50% {
    transform: scaleY(1);
  }
}

/* Notification Badges */
.notification-badges {
  @apply flex items-center space-x-2 mt-3;
}

.badge {
  @apply px-2 py-1 rounded-full text-xs font-medium;
}

.badge.urgent {
  @apply bg-red-500/20 text-red-300 border border-red-400/30;
}

.badge.normal {
  @apply bg-blue-500/20 text-blue-300 border border-blue-400/30;
}

/* Document Counter */
.doc-counter {
  @apply flex items-baseline mt-3;
}

.counter-number {
  @apply text-lg font-bold text-cyan-400 mr-1;
}

.counter-label {
  @apply text-xs text-gray-300;
}

/* Onboarding Progress */
.onboarding-progress {
  @apply flex justify-center mt-3;
}

.progress-ring {
  @apply w-10 h-10 rounded-full flex items-center justify-center relative;
  background: conic-gradient(
    from 0deg,
    #22c55e 0deg 262.8deg,
    rgba(255, 255, 255, 0.1) 262.8deg 360deg
  );
}

.progress-ring::before {
  content: '';
  @apply absolute inset-1 rounded-full;
  background: rgba(59, 130, 246, 0.08);
}

.progress-text {
  @apply text-xs font-bold text-green-400 relative z-10;
}

/* Policy Status */
.policy-status {
  @apply flex items-center space-x-2 mt-3;
}

.policy-badge {
  @apply px-2 py-1 rounded text-xs font-medium;
}

.policy-badge.uae {
  @apply bg-green-500/20 text-green-300;
}

.policy-badge.company {
  @apply bg-purple-500/20 text-purple-300;
}

/* Automation Stats */
.automation-stats {
  @apply flex flex-col mt-3;
}

.auto-stat {
  @apply text-xs text-green-400 font-medium;
}

.efficiency {
  @apply text-xs text-blue-300;
}

/* AI Card Positioning Updates for 8 cards */
.ai-card-4 {
  bottom: 60px;
  right: -90px;
  transform-origin: center;
}

.ai-card-5 {
  top: 100px;
  left: -90px;
  transform-origin: center;
}

.ai-card-6 {
  bottom: 120px;
  left: -70px;
  transform-origin: center;
}

.ai-card-7 {
  top: 250px;
  right: -100px;
  transform-origin: center;
}

.ai-card-8 {
  top: 50px;
  left: -120px;
  transform-origin: center;
}

/* View Indicators */
.view-indicators {
  @apply flex flex-col items-center space-y-4 py-4;
}

.indicator {
  @apply w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 cursor-pointer;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
}

.indicator:hover {
  background: rgba(255, 255, 255, 0.2);
  transform: scale(1.1);
}

.indicator.active {
  background: rgba(139, 92, 246, 0.3);
  border-color: rgba(139, 92, 246, 0.5);
  color: #a855f7;
}

.indicator-line {
  @apply w-0.5 h-16 bg-gradient-to-b from-transparent via-white/30 to-transparent;
}

/* Enhanced Scroll Indicator */
.enhanced-scroll {
  @apply p-4 rounded-full;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.bounce-arrow {
  animation: bounceArrow 2s infinite;
}

@keyframes bounceArrow {
  0%,
  20%,
  50%,
  80%,
  100% {
    transform: translateY(0);
  }
  40% {
    transform: translateY(-4px);
  }
  60% {
    transform: translateY(-2px);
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

/* Particles Animation */
.particles-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(139, 92, 246, 0.6);
  border-radius: 50%;
  animation: particleFloat 8s linear infinite;
}

.particle-1 {
  left: 10%;
  animation-delay: 0s;
}
.particle-2 {
  left: 25%;
  animation-delay: 2s;
}
.particle-3 {
  left: 50%;
  animation-delay: 4s;
}
.particle-4 {
  left: 75%;
  animation-delay: 1s;
}
.particle-5 {
  left: 85%;
  animation-delay: 3s;
}
.particle-6 {
  left: 40%;
  animation-delay: 5s;
}

@keyframes particleFloat {
  0% {
    transform: translateY(100vh) scale(0);
    opacity: 0;
  }
  10% {
    opacity: 1;
  }
  90% {
    opacity: 1;
  }
  100% {
    transform: translateY(-100vh) scale(1);
    opacity: 0;
  }
}

/* Grid Lines */
.grid-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.1;
}

.grid-line {
  position: absolute;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(139, 92, 246, 0.3),
    transparent
  );
}

.grid-line.horizontal {
  width: 100%;
  height: 1px;
}

.grid-line.vertical {
  width: 1px;
  height: 100%;
}

.line-1 {
  top: 25%;
  animation: gridPulse 4s ease-in-out infinite;
}
.line-2 {
  top: 75%;
  animation: gridPulse 4s ease-in-out infinite;
  animation-delay: 2s;
}
.line-3 {
  left: 25%;
  animation: gridPulse 4s ease-in-out infinite;
  animation-delay: 1s;
}
.line-4 {
  right: 25%;
  animation: gridPulse 4s ease-in-out infinite;
  animation-delay: 3s;
}

@keyframes gridPulse {
  0%,
  100% {
    opacity: 0.1;
  }
  50% {
    opacity: 0.3;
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

  .ai-capabilities-grid {
    @apply grid-cols-1 gap-3;
  }

  .capability-item {
    @apply p-3;
  }

  .particles-container {
    display: none;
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

  .enhanced-stat {
    @apply flex-col items-start space-x-0 space-y-2 p-2;
  }

  .capability-item {
    @apply flex-col items-start space-x-0 space-y-3 p-3;
  }

  .grid-lines {
    display: none;
  }

  .view-indicators {
    display: none;
  }

  .platform-icons {
    @apply flex-wrap gap-1;
  }

  .platform-dot {
    @apply w-5 h-5 text-xs;
  }

  .voice-indicator {
    @apply h-4;
  }

  .voice-wave {
    @apply w-0.5;
  }

  .voice-wave:nth-child(1) {
    height: 8px;
  }
  .voice-wave:nth-child(2) {
    height: 12px;
  }
  .voice-wave:nth-child(3) {
    height: 10px;
  }
}
</style>
