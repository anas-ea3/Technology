<template>
  <div class="hr-payroll-suite py-20 bg-white relative overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-5">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="hr-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10,0 L 0,0 0,10"
                fill="none"
                stroke="#703a95"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hr-grid)" />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-[#703a95]/10 to-blue-100 text-[#703a95] px-6 py-3 rounded-full inline-block mb-6 border border-[#703a95]/20"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'building']"
              class="mr-2 text-[#703a95]"
            />
            <span class="font-semibold">Complete HR Suite</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          All-in-One
          <span
            class="text-gradient bg-gradient-to-r from-[#703a95] to-pink-600 bg-clip-text text-transparent"
          >
            HR & Payroll
          </span>
          Platform
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Every HR function you need, enhanced with AI intelligence. From
          employee onboarding to payroll processing, manage your entire
          workforce with unprecedented efficiency and accuracy.
        </p>
      </div>

      <!-- Main Features Grid -->
      <div class="features-grid mb-20">
        <!-- Payroll Management -->
        <div
          class="feature-card payroll-card"
          @mouseenter="setActiveFeature('payroll')"
          :class="{ active: activeFeature === 'payroll' }"
        >
          <div class="feature-header">
            <div class="feature-icon payroll-icon">
              <font-awesome-icon :icon="['fas', 'money-check-dollar']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'robot']" />
              <span>AI Enhanced</span>
            </div>
          </div>

          <h3 class="feature-title">Smart Payroll</h3>
          <p class="feature-description">
            AI-powered payroll processing with automatic tax calculations,
            compliance checks, and UAE labor law adherence.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">99.9%</span>
              <span class="stat-label">Accuracy</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">&lt; 5min</span>
              <span class="stat-label">Processing Time</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Automatic tax calculations</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>UAE labor law compliance</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Multi-currency support</span>
            </div>
          </div>
        </div>

        <!-- Employee Management -->
        <div
          class="feature-card employee-card"
          @mouseenter="setActiveFeature('employee')"
          :class="{ active: activeFeature === 'employee' }"
        >
          <div class="feature-header">
            <div class="feature-icon employee-icon">
              <font-awesome-icon :icon="['fas', 'users-gear']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'robot']" />
              <span>AI Enhanced</span>
            </div>
          </div>

          <h3 class="feature-title">Employee Lifecycle</h3>
          <p class="feature-description">
            Complete employee management from onboarding to offboarding, with
            AI-driven insights and automated workflows.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">80%</span>
              <span class="stat-label">Time Saved</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">24/7</span>
              <span class="stat-label">AI Support</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Digital onboarding</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Performance tracking</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Career development</span>
            </div>
          </div>
        </div>

        <!-- Attendance & Leave -->
        <div
          class="feature-card attendance-card"
          @mouseenter="setActiveFeature('attendance')"
          :class="{ active: activeFeature === 'attendance' }"
        >
          <div class="feature-header">
            <div class="feature-icon attendance-icon">
              <font-awesome-icon :icon="['fas', 'calendar-check']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'robot']" />
              <span>AI Enhanced</span>
            </div>
          </div>

          <h3 class="feature-title">Smart Attendance</h3>
          <p class="feature-description">
            AI-powered attendance tracking with automatic leave management,
            overtime calculations, and pattern recognition.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">95%</span>
              <span class="stat-label">Accuracy</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">Real-time</span>
              <span class="stat-label">Updates</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Biometric integration</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Mobile check-in/out</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Overtime management</span>
            </div>
          </div>
        </div>

        <!-- Performance Management -->
        <div
          class="feature-card performance-card"
          @mouseenter="setActiveFeature('performance')"
          :class="{ active: activeFeature === 'performance' }"
        >
          <div class="feature-header">
            <div class="feature-icon performance-icon">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'robot']" />
              <span>AI Enhanced</span>
            </div>
          </div>

          <h3 class="feature-title">Performance Analytics</h3>
          <p class="feature-description">
            AI-driven performance insights with predictive analytics, goal
            tracking, and personalized development plans.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">360°</span>
              <span class="stat-label">Reviews</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">Smart</span>
              <span class="stat-label">Insights</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Goal setting & tracking</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Continuous feedback</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Development plans</span>
            </div>
          </div>
        </div>

        <!-- Document Management -->
        <div
          class="feature-card documents-card"
          @mouseenter="setActiveFeature('documents')"
          :class="{ active: activeFeature === 'documents' }"
        >
          <div class="feature-header">
            <div class="feature-icon documents-icon">
              <font-awesome-icon :icon="['fas', 'folder-open']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'robot']" />
              <span>AI Enhanced</span>
            </div>
          </div>

          <h3 class="feature-title">Smart Documents</h3>
          <p class="feature-description">
            AI-powered document management with automatic processing, digital
            signatures, and intelligent organization.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">100%</span>
              <span class="stat-label">Digital</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">Auto</span>
              <span class="stat-label">Processing</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Digital signatures</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Auto-classification</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Version control</span>
            </div>
          </div>
        </div>

        <!-- Recruitment -->
        <div
          class="feature-card recruitment-card"
          @mouseenter="setActiveFeature('recruitment')"
          :class="{ active: activeFeature === 'recruitment' }"
        >
          <div class="feature-header">
            <div class="feature-icon recruitment-icon">
              <font-awesome-icon :icon="['fas', 'handshake']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'robot']" />
              <span>AI Enhanced</span>
            </div>
          </div>

          <h3 class="feature-title">AI Recruitment</h3>
          <p class="feature-description">
            Intelligent candidate screening, AI-powered interviews, and
            automated recruitment workflows for faster hiring.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">70%</span>
              <span class="stat-label">Faster Hiring</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">Smart</span>
              <span class="stat-label">Matching</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>AI candidate screening</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Automated interviews</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Skills assessment</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Redesigned Transparent Dashboard Section -->
      <div class="transparent-dashboard-section">
        <div class="floating-background">
          <div class="bg-orb orb-1"></div>
          <div class="bg-orb orb-2"></div>
          <div class="bg-orb orb-3"></div>
        </div>

        <div class="section-header text-center mb-16">
          <div class="dashboard-badge">
            <font-awesome-icon :icon="['fas', 'desktop']" />
            <span>Unified Dashboard</span>
          </div>
          
          <h3 class="dashboard-title">
            See Everything in
            <span class="title-gradient">One Dashboard</span>
          </h3>
          
          <p class="dashboard-subtitle">
            Real-time insights, AI-powered analytics, and complete workforce visibility in one beautiful interface
          </p>
        </div>

        <div class="glass-dashboard-container">
          <div class="dashboard-glass-card">
            <!-- Dashboard Header -->
            <div class="glass-header">
              <div class="header-left">
                <div class="dashboard-logo">
                  <font-awesome-icon :icon="['fas', 'chart-line']" />
                </div>
                <div class="header-info">
                  <h4 class="dashboard-name">RadixHR Analytics</h4>
                  <div class="real-time-badge">
                    <span class="pulse-dot"></span>
                    <span>Live Data</span>
                  </div>
                </div>
              </div>
              <div class="header-right">
                <button class="glass-btn secondary">
                  <font-awesome-icon :icon="['fas', 'download']" />
                  Export
                </button>
                <button class="glass-btn primary">
                  <font-awesome-icon :icon="['fas', 'hand-sparkles']" />
                  AI Insights
                </button>
              </div>
            </div>

            <!-- Stats Grid -->
            <div class="glass-stats-grid">
              <div class="glass-stat-card employees">
                <div class="stat-header">
                  <div class="stat-icon-container">
                    <font-awesome-icon :icon="['fas', 'users']" />
                  </div>
                  <div class="stat-trend up">
                    <font-awesome-icon :icon="['fas', 'trending-up']" />
                    <span>+5.2%</span>
                  </div>
                </div>
                <div class="stat-content">
                  <div class="stat-number" :class="{ counting: isAnimating }">1,247</div>
                  <div class="stat-label">Active Employees</div>
                  <div class="stat-sublabel">Across 12 departments</div>
                </div>
                <div class="stat-visual">
                  <div class="mini-chart">
                    <div class="chart-bar" style="height: 40%"></div>
                    <div class="chart-bar" style="height: 65%"></div>
                    <div class="chart-bar" style="height: 80%"></div>
                    <div class="chart-bar" style="height: 95%"></div>
                  </div>
                </div>
              </div>

              <div class="glass-stat-card attendance">
                <div class="stat-header">
                  <div class="stat-icon-container">
                    <font-awesome-icon :icon="['fas', 'calendar-check']" />
                  </div>
                  <div class="stat-trend up">
                    <font-awesome-icon :icon="['fas', 'trending-up']" />
                    <span>+2.1%</span>
                  </div>
                </div>
                <div class="stat-content">
                  <div class="stat-number">96.8%</div>
                  <div class="stat-label">Attendance Rate</div>
                  <div class="stat-sublabel">This month</div>
                </div>
                <div class="stat-visual">
                  <div class="circular-progress">
                    <svg class="progress-ring" width="50" height="50">
                      <circle class="progress-ring-circle" stroke="#10b981" stroke-width="3" fill="transparent" r="22" cx="25" cy="25" style="stroke-dasharray: 138; stroke-dashoffset: 18;"/>
                    </svg>
                  </div>
                </div>
              </div>

              <div class="glass-stat-card payroll">
                <div class="stat-header">
                  <div class="stat-icon-container">
                    <font-awesome-icon :icon="['fas', 'money-bill-wave']" />
                  </div>
                  <div class="stat-trend up">
                    <font-awesome-icon :icon="['fas', 'trending-up']" />
                    <span>+8.5%</span>
                  </div>
                </div>
                <div class="stat-content">
                  <div class="stat-number">AED 2.4M</div>
                  <div class="stat-label">Monthly Payroll</div>
                  <div class="stat-sublabel">Processing complete</div>
                </div>
                <div class="stat-visual">
                  <div class="amount-flow">
                    <div class="flow-dot"></div>
                    <div class="flow-dot"></div>
                    <div class="flow-dot"></div>
                  </div>
                </div>
              </div>

              <div class="glass-stat-card satisfaction">
                <div class="stat-header">
                  <div class="stat-icon-container">
                    <font-awesome-icon :icon="['fas', 'face-smile']" />
                  </div>
                  <div class="stat-trend up">
                    <font-awesome-icon :icon="['fas', 'trending-up']" />
                    <span>+3.2%</span>
                  </div>
                </div>
                <div class="stat-content">
                  <div class="stat-number">87.5%</div>
                  <div class="stat-label">Employee Satisfaction</div>
                  <div class="stat-sublabel">Latest survey</div>
                </div>
                <div class="stat-visual">
                  <div class="satisfaction-meter">
                    <div class="meter-fill" style="width: 87.5%"></div>
                  </div>
                </div>
              </div>
            </div>

            <!-- Analytics Section -->
            <div class="glass-analytics-section">
              <div class="analytics-left">
                <div class="chart-glass-card">
                  <div class="chart-glass-header">
                    <h5>Department Performance Overview</h5>
                    <div class="chart-period">
                      <span 
                        class="period-btn" 
                        :class="{ active: activePeriod === 'week' }"
                        @click="setActivePeriod('week')"
                      >Week</span>
                      <span 
                        class="period-btn" 
                        :class="{ active: activePeriod === 'month' }"
                        @click="setActivePeriod('month')"
                      >Month</span>
                      <span 
                        class="period-btn" 
                        :class="{ active: activePeriod === 'quarter' }"
                        @click="setActivePeriod('quarter')"
                      >Quarter</span>
                    </div>
                  </div>
                  <div class="performance-chart">
                    <div class="chart-grid">
                      <div class="grid-line"></div>
                      <div class="grid-line"></div>
                      <div class="grid-line"></div>
                      <div class="grid-line"></div>
                    </div>
                    <div class="dept-bars">
                      <div class="dept-bar-group">
                        <div 
                          class="dept-bar sales" 
                          :style="{ height: currentChartData.sales.height + 'px' }"
                          :key="'sales-' + activePeriod"
                        >
                          <div class="bar-tooltip">{{ currentChartData.sales.tooltip }}</div>
                        </div>
                        <span class="bar-label">Sales</span>
                      </div>
                      <div class="dept-bar-group">
                        <div 
                          class="dept-bar engineering" 
                          :style="{ height: currentChartData.engineering.height + 'px' }"
                          :key="'engineering-' + activePeriod"
                        >
                          <div class="bar-tooltip">{{ currentChartData.engineering.tooltip }}</div>
                        </div>
                        <span class="bar-label">Engineering</span>
                      </div>
                      <div class="dept-bar-group">
                        <div 
                          class="dept-bar marketing" 
                          :style="{ height: currentChartData.marketing.height + 'px' }"
                          :key="'marketing-' + activePeriod"
                        >
                          <div class="bar-tooltip">{{ currentChartData.marketing.tooltip }}</div>
                        </div>
                        <span class="bar-label">Marketing</span>
                      </div>
                      <div class="dept-bar-group">
                        <div 
                          class="dept-bar finance" 
                          :style="{ height: currentChartData.finance.height + 'px' }"
                          :key="'finance-' + activePeriod"
                        >
                          <div class="bar-tooltip">{{ currentChartData.finance.tooltip }}</div>
                        </div>
                        <span class="bar-label">Finance</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div class="analytics-right">
                <div class="ai-glass-card">
                  <div class="ai-glass-header">
                    <div class="ai-title-section">
                      <div class="ai-icon-badge">
                        <font-awesome-icon :icon="['fas', 'brain']" />
                      </div>
                      <h5>AI Recommendations</h5>
                    </div>
                    <div class="ai-status">
                      <span class="status-dot active"></span>
                      <span>Learning</span>
                    </div>
                  </div>
                  
                  <div class="ai-insights-list">
                    <div class="ai-insight-item priority-high">
                      <div class="insight-indicator high">
                        <font-awesome-icon :icon="['fas', 'clock']" />
                      </div>
                      <div class="insight-details">
                        <p class="insight-message">3 employees approaching overtime limit</p>
                        <span class="insight-meta">Action needed • 2h ago</span>
                      </div>
                      <button class="insight-action">
                        <font-awesome-icon :icon="['fas', 'arrow-right']" />
                      </button>
                    </div>

                    <div class="ai-insight-item priority-medium">
                      <div class="insight-indicator medium">
                        <font-awesome-icon :icon="['fas', 'lightbulb']" />
                      </div>
                      <div class="insight-details">
                        <p class="insight-message">Suggest team building for Marketing</p>
                        <span class="insight-meta">Recommendation • 4h ago</span>
                      </div>
                      <button class="insight-action">
                        <font-awesome-icon :icon="['fas', 'arrow-right']" />
                      </button>
                    </div>

                    <div class="ai-insight-item priority-low">
                      <div class="insight-indicator low">
                        <font-awesome-icon :icon="['fas', 'chart-line']" />
                      </div>
                      <div class="insight-details">
                        <p class="insight-message">Attendance improved 5% this month</p>
                        <span class="insight-meta">Good news • 1d ago</span>
                      </div>
                      <button class="insight-action">
                        <font-awesome-icon :icon="['fas', 'check']" />
                      </button>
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
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HRPayrollSuite',
  data() {
    return {
      activeFeature: 'payroll',
      isAnimating: false,
      activePeriod: 'week',
      chartData: {
        week: {
          sales: { height: 180, percentage: 85, tooltip: 'Sales: 85%' },
          engineering: { height: 220, percentage: 92, tooltip: 'Engineering: 92%' },
          marketing: { height: 160, percentage: 78, tooltip: 'Marketing: 78%' },
          finance: { height: 200, percentage: 88, tooltip: 'Finance: 88%' }
        },
        month: {
          sales: { height: 200, percentage: 89, tooltip: 'Sales: 89%' },
          engineering: { height: 240, percentage: 95, tooltip: 'Engineering: 95%' },
          marketing: { height: 140, percentage: 72, tooltip: 'Marketing: 72%' },
          finance: { height: 180, percentage: 84, tooltip: 'Finance: 84%' }
        },
        quarter: {
          sales: { height: 160, percentage: 82, tooltip: 'Sales: 82%' },
          engineering: { height: 200, percentage: 88, tooltip: 'Engineering: 88%' },
          marketing: { height: 180, percentage: 86, tooltip: 'Marketing: 86%' },
          finance: { height: 220, percentage: 91, tooltip: 'Finance: 91%' }
        }
      }
    }
  },
  computed: {
    currentChartData(): any {
      const data = this.chartData as any
      return data[this.activePeriod]
    }
  },
  mounted() {
    // Auto-cycle through features
    const features = [
      'payroll',
      'employee',
      'attendance',
      'performance',
      'documents',
      'recruitment',
    ]
    let currentIndex = 0

    setInterval(() => {
      currentIndex = (currentIndex + 1) % features.length
      this.activeFeature = features[currentIndex]
    }, 5000)

    // Trigger dashboard animation
    setTimeout(() => {
      this.isAnimating = true
    }, 1000)
  },
  methods: {
    setActiveFeature(feature: string) {
      this.activeFeature = feature
    },
    setActivePeriod(period: string) {
      this.activePeriod = period
    },
  },
})
</script>

<style lang="postcss" scoped>
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
}

/* Features Grid */
.features-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.feature-card {
  @apply p-8 rounded-3xl border transition-all duration-500 cursor-pointer relative overflow-hidden;
  background: linear-gradient(135deg, #ffffff 0%, #fafbfc 100%);
  border-color: rgba(139, 92, 246, 0.1);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.feature-card::before {
  content: '';
  @apply absolute inset-0 opacity-0 transition-opacity duration-500;
  background: linear-gradient(
    135deg,
    rgba(139, 92, 246, 0.05),
    rgba(59, 130, 246, 0.05)
  );
}

.feature-card:hover,
.feature-card.active {
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(139, 92, 246, 0.15);
  border-color: rgba(139, 92, 246, 0.3);
}

.feature-card:hover::before,
.feature-card.active::before {
  opacity: 1;
}

.feature-header {
  @apply flex items-center justify-between mb-6;
}

.feature-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.payroll-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}
.employee-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}
.attendance-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}
.performance-icon {
  background: linear-gradient(135deg, #703a95, #703a95);
}
.documents-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}
.recruitment-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.ai-badge {
  @apply flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium;
  background: linear-gradient(135deg, #703a95, #703a95);
  color: white;
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.3);
}

.feature-title {
  @apply text-2xl font-bold text-gray-800 mb-4;
}

.feature-description {
  @apply text-gray-600 leading-relaxed mb-6;
}

.feature-stats {
  @apply flex items-center justify-between mb-6 p-4 rounded-xl;
  background: rgba(139, 92, 246, 0.05);
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply block text-2xl font-bold text-[#703a95];
}

.stat-label {
  @apply text-sm text-gray-600;
}

.feature-details {
  @apply space-y-3;
}

.detail-item {
  @apply flex items-center space-x-3 text-gray-700;
}

.check-icon {
  @apply text-green-500;
}

/* Transparent Dashboard Section */
.transparent-dashboard-section {
  @apply mt-20 relative;
  background: transparent;
  overflow: hidden;
}

.floating-background {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.bg-orb {
  position: absolute;
  border-radius: 50%;
  filter: blur(40px);
  animation: floatOrb 8s ease-in-out infinite;
}

.orb-1 {
  width: 200px;
  height: 200px;
  background: radial-gradient(circle, rgba(139, 92, 246, 0.15), rgba(59, 130, 246, 0.05));
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.orb-2 {
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(59, 130, 246, 0.1), rgba(139, 92, 246, 0.03));
  top: 60%;
  right: 10%;
  animation-delay: 3s;
}

.orb-3 {
  width: 150px;
  height: 150px;
  background: radial-gradient(circle, rgba(16, 185, 129, 0.12), rgba(139, 92, 246, 0.04));
  bottom: 15%;
  left: 60%;
  animation-delay: 6s;
}

@keyframes floatOrb {
  0%, 100% { transform: translate(0, 0) scale(1); }
  33% { transform: translate(20px, -15px) scale(1.1); }
  66% { transform: translate(-15px, 10px) scale(0.95); }
}

.dashboard-badge {
  @apply inline-flex items-center space-x-3 px-6 py-3 rounded-full mb-8;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: #703a95;
  box-shadow: 0 8px 32px rgba(139, 92, 246, 0.1);
}

.dashboard-title {
  @apply text-4xl lg:text-5xl font-bold text-gray-800 mb-6;
}

.title-gradient {
  background: linear-gradient(135deg, #703a95, #3b82f6, #10b981);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.dashboard-subtitle {
  @apply text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed;
}

/* Glass Dashboard Container */
.glass-dashboard-container {
  @apply max-w-7xl mx-auto;
}

.dashboard-glass-card {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 32px;
  box-shadow: 
    0 40px 120px rgba(0, 0, 0, 0.15),
    0 20px 60px rgba(0, 0, 0, 0.1),
    0 10px 30px rgba(139, 92, 246, 0.1),
    inset 0 1px 0 rgba(255, 255, 255, 0.2);
  overflow: hidden;
  position: relative;
}

/* Glass Header */
.glass-header {
  @apply flex items-center justify-between p-8;
  background: rgba(255, 255, 255, 0.05);
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.header-left {
  @apply flex items-center space-x-4;
}

.dashboard-logo {
  @apply w-12 h-12 rounded-xl flex items-center justify-center;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  color: white;
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);
}

.dashboard-name {
  @apply text-xl font-bold text-gray-800 mb-1;
}

.real-time-badge {
  @apply flex items-center space-x-2;
}

.pulse-dot {
  @apply w-2 h-2 rounded-full bg-green-400;
  animation: pulse 2s infinite;
}

.real-time-badge span:last-child {
  @apply text-sm text-gray-600;
}

.header-right {
  @apply flex items-center space-x-3;
}

.glass-btn {
  @apply inline-flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

.glass-btn.secondary {
  background: rgba(255, 255, 255, 0.1);
  color: #6b7280;
}

.glass-btn.primary {
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.8), rgba(59, 130, 246, 0.8));
  color: white;
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.25);
}

.glass-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(139, 92, 246, 0.3);
}

/* Glass Stats Grid */
.glass-stats-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8;
}

.glass-stat-card {
  @apply relative p-6 rounded-2xl transition-all duration-500;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.06);
}

.glass-stat-card:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.12);
  box-shadow: 0 15px 45px rgba(0, 0, 0, 0.1);
}

.stat-header {
  @apply flex items-center justify-between mb-4;
}

.stat-icon-container {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
  background: linear-gradient(135deg, #703a95, #3b82f6);
  box-shadow: 0 6px 20px rgba(139, 92, 246, 0.3);
}

.stat-trend {
  @apply flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium;
}

.stat-trend.up {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.stat-number {
  @apply text-3xl font-bold text-gray-800 mb-2;
}

.stat-number.counting {
  animation: countUp 1.5s ease-out;
}

@keyframes countUp {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.stat-label {
  @apply text-sm font-semibold text-gray-700 mb-1;
}

.stat-sublabel {
  @apply text-xs text-gray-500;
}

.stat-visual {
  @apply flex justify-end mt-4;
}

/* Mini Chart */
.mini-chart {
  @apply flex items-end space-x-1 h-8;
}

.chart-bar {
  @apply w-1 rounded-full;
  background: linear-gradient(to top, #703a95, #3b82f6);
  animation: chartBarGrow 1.5s ease-out;
}

@keyframes chartBarGrow {
  from { height: 0; }
}

/* Circular Progress */
.circular-progress {
  @apply relative;
}

.progress-ring {
  transform: rotate(-90deg);
}

.progress-ring-circle {
  transition: stroke-dashoffset 2s ease-in-out;
}

/* Amount Flow */
.amount-flow {
  @apply flex space-x-1;
}

.flow-dot {
  @apply w-2 h-2 rounded-full;
  background: linear-gradient(135deg, #10b981, #059669);
  animation: flowPulse 1.5s ease-in-out infinite;
}

.flow-dot:nth-child(2) { animation-delay: 0.5s; }
.flow-dot:nth-child(3) { animation-delay: 1s; }

@keyframes flowPulse {
  0%, 100% { opacity: 0.3; transform: scale(1); }
  50% { opacity: 1; transform: scale(1.2); }
}

/* Satisfaction Meter */
.satisfaction-meter {
  @apply w-16 h-2 rounded-full bg-gray-200 overflow-hidden;
}

.meter-fill {
  @apply h-full rounded-full;
  background: linear-gradient(to right, #f59e0b, #10b981);
  animation: meterFill 2s ease-out;
}

@keyframes meterFill {
  from { width: 0; }
}

/* Glass Analytics Section */
.glass-analytics-section {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-8 p-8 pt-0;
}

.analytics-left {
  @apply lg:col-span-2;
}

.chart-glass-card {
  @apply p-6 rounded-2xl h-full;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.chart-glass-header {
  @apply flex items-center justify-between mb-6;
}

.chart-glass-header h5 {
  @apply text-lg font-semibold text-gray-800;
}

.chart-period {
  @apply flex space-x-1 p-1 rounded-lg;
  background: rgba(255, 255, 255, 0.1);
}

.period-btn {
  @apply px-3 py-1 rounded-md text-sm cursor-pointer transition-all;
  color: #6b7280;
}

.period-btn:hover {
  background: rgba(139, 92, 246, 0.1);
  color: #703a95;
}

.period-btn.active {
  background: rgba(139, 92, 246, 0.2);
  color: #703a95;
  font-weight: 600;
}

/* Performance Chart */
.performance-chart {
  @apply relative h-80;
}

.chart-grid {
  @apply absolute inset-0 flex flex-col justify-between;
}

.grid-line {
  @apply w-full h-px;
  background: rgba(139, 92, 246, 0.1);
}

.dept-bars {
  @apply flex items-end justify-around h-full pt-4;
}

.dept-bar-group {
  @apply flex flex-col items-center;
}

.dept-bar {
  @apply w-12 rounded-t-lg relative cursor-pointer transition-all duration-500;
  min-height: 20px;
  animation: barSlideUp 1.5s ease-out;
  transition: height 0.6s cubic-bezier(0.4, 0, 0.2, 1), transform 0.3s ease;
}

.dept-bar:hover {
  transform: scale(1.1);
}

.dept-bar.sales {
  background: linear-gradient(to top, #10b981, #34d399);
}
.dept-bar.engineering {
  background: linear-gradient(to top, #3b82f6, #60a5fa);
}
.dept-bar.marketing {
  background: linear-gradient(to top, #f59e0b, #fbbf24);
}
.dept-bar.finance {
  background: linear-gradient(to top, #703a95, #703a95);
}

@keyframes barSlideUp {
  from { height: 0; opacity: 0; }
  to { opacity: 1; }
}

.bar-tooltip {
  @apply absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded text-xs whitespace-nowrap opacity-0 transition-opacity;
  background: rgba(0, 0, 0, 0.8);
  color: white;
}

.dept-bar:hover .bar-tooltip {
  opacity: 1;
}

.bar-label {
  @apply text-xs text-gray-600 mt-2;
}

/* AI Glass Card */
.ai-glass-card {
  @apply p-6 rounded-2xl h-fit;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.15);
}

.ai-glass-header {
  @apply flex items-center justify-between mb-6;
}

.ai-title-section {
  @apply flex items-center space-x-3;
}

.ai-icon-badge {
  @apply w-10 h-10 rounded-xl flex items-center justify-center text-white;
  background: linear-gradient(135deg, #703a95, #703a95);
}

.ai-glass-header h5 {
  @apply text-lg font-semibold text-gray-800;
}

.ai-status {
  @apply flex items-center space-x-2;
}

.status-dot {
  @apply w-2 h-2 rounded-full;
}

.status-dot.active {
  background: #10b981;
  animation: pulse 2s infinite;
}

.ai-status span:last-child {
  @apply text-xs text-gray-600;
}

/* AI Insights List */
.ai-insights-list {
  @apply space-y-4;
}

.ai-insight-item {
  @apply flex items-center space-x-4 p-4 rounded-xl transition-all duration-300 cursor-pointer;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.ai-insight-item:hover {
  background: rgba(255, 255, 255, 0.1);
  transform: translateX(4px);
}

.insight-indicator {
  @apply w-10 h-10 rounded-full flex items-center justify-center text-sm;
}

.insight-indicator.high {
  background: rgba(239, 68, 68, 0.15);
  color: #ef4444;
}

.insight-indicator.medium {
  background: rgba(245, 158, 11, 0.15);
  color: #f59e0b;
}

.insight-indicator.low {
  background: rgba(16, 185, 129, 0.15);
  color: #10b981;
}

.insight-details {
  @apply flex-1;
}

.insight-message {
  @apply text-sm font-medium text-gray-800 mb-1;
}

.insight-meta {
  @apply text-xs text-gray-500;
}

.insight-action {
  @apply w-8 h-8 rounded-full flex items-center justify-center transition-colors;
  background: rgba(139, 92, 246, 0.1);
  color: #703a95;
}

.insight-action:hover {
  background: rgba(139, 92, 246, 0.2);
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .features-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }

  .glass-stats-grid {
    @apply grid-cols-2;
  }

  .glass-analytics-section {
    @apply grid-cols-1;
  }

  .dashboard-glass-card {
    box-shadow: 
      0 30px 80px rgba(0, 0, 0, 0.12),
      0 15px 40px rgba(0, 0, 0, 0.08),
      0 8px 20px rgba(139, 92, 246, 0.08),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }
}

@media (max-width: 768px) {
  .features-grid {
    @apply grid-cols-1;
  }

  .feature-card {
    @apply p-6;
  }

  .glass-stats-grid {
    @apply grid-cols-1 gap-4;
  }

  .glass-header {
    @apply flex-col items-start space-y-4 p-6;
  }

  .header-right {
    @apply w-full justify-between;
  }

  .glass-btn {
    @apply flex-1 justify-center;
  }

  .dashboard-title {
    @apply text-3xl;
  }

  .dashboard-subtitle {
    @apply text-lg;
  }

  .chart-glass-header {
    @apply flex-col items-start space-y-4;
  }

  .chart-period {
    @apply w-full justify-center;
  }

  .dashboard-glass-card {
    box-shadow: 
      0 25px 60px rgba(0, 0, 0, 0.1),
      0 12px 30px rgba(0, 0, 0, 0.06),
      0 6px 15px rgba(139, 92, 246, 0.06),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }
}

@media (max-width: 480px) {
  .dashboard-glass-card {
    border-radius: 24px;
    box-shadow: 
      0 20px 40px rgba(0, 0, 0, 0.08),
      0 8px 20px rgba(0, 0, 0, 0.04),
      0 4px 10px rgba(139, 92, 246, 0.04),
      inset 0 1px 0 rgba(255, 255, 255, 0.2);
  }

  .glass-header {
    @apply p-4;
  }

  .glass-stats-grid {
    @apply p-4;
  }

  .glass-analytics-section {
    @apply p-4 pt-0;
  }

  .dashboard-badge {
    @apply text-sm px-4 py-2;
  }
}
</style>
