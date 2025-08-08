<template>
  <div class="hr-payroll-suite py-20 bg-white relative overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-5">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern id="hr-grid" width="10" height="10" patternUnits="userSpaceOnUse">
              <path d="M 10,0 L 0,0 0,10" fill="none" stroke="#8B5CF6" stroke-width="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hr-grid)" />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="badge bg-gradient-to-r from-purple-100 to-blue-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200">
          <div class="flex items-center justify-center">
            <font-awesome-icon :icon="['fas', 'building']" class="mr-2 text-purple-600" />
            <span class="font-semibold">Complete HR Suite</span>
          </div>
        </div>
        
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          All-in-One
          <span class="text-gradient bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            HR & Payroll
          </span>
          Platform
        </h2>
        
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Every HR function you need, enhanced with AI intelligence. From employee onboarding to payroll processing, 
          manage your entire workforce with unprecedented efficiency and accuracy.
        </p>
      </div>

      <!-- Main Features Grid -->
      <div class="features-grid mb-20">
        
        <!-- Payroll Management -->
        <div class="feature-card payroll-card" @mouseenter="setActiveFeature('payroll')" :class="{ active: activeFeature === 'payroll' }">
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
            AI-powered payroll processing with automatic tax calculations, compliance checks, and UAE labor law adherence.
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
        <div class="feature-card employee-card" @mouseenter="setActiveFeature('employee')" :class="{ active: activeFeature === 'employee' }">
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
            Complete employee management from onboarding to offboarding, with AI-driven insights and automated workflows.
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
        <div class="feature-card attendance-card" @mouseenter="setActiveFeature('attendance')" :class="{ active: activeFeature === 'attendance' }">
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
            AI-powered attendance tracking with automatic leave management, overtime calculations, and pattern recognition.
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
        <div class="feature-card performance-card" @mouseenter="setActiveFeature('performance')" :class="{ active: activeFeature === 'performance' }">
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
            AI-driven performance insights with predictive analytics, goal tracking, and personalized development plans.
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
        <div class="feature-card documents-card" @mouseenter="setActiveFeature('documents')" :class="{ active: activeFeature === 'documents' }">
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
            AI-powered document management with automatic processing, digital signatures, and intelligent organization.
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
        <div class="feature-card recruitment-card" @mouseenter="setActiveFeature('recruitment')" :class="{ active: activeFeature === 'recruitment' }">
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
            Intelligent candidate screening, AI-powered interviews, and automated recruitment workflows for faster hiring.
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

      <!-- Interactive Dashboard Preview -->
      <div class="dashboard-preview-section">
        <div class="section-header text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            See Everything in
            <span class="text-gradient bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              One Dashboard
            </span>
          </h3>
          <p class="text-lg text-gray-600">
            Get a complete view of your HR operations with real-time insights and AI-powered recommendations.
          </p>
        </div>

        <div class="dashboard-container">
          <div class="dashboard-mockup">
            <div class="dashboard-header">
              <div class="dashboard-title">
                <h4>HR Dashboard</h4>
                <div class="live-indicator">
                  <span class="live-dot"></span>
                  <span class="live-text">Live Data</span>
                </div>
              </div>
              <div class="dashboard-actions">
                <button class="action-btn">Export</button>
                <button class="action-btn primary">AI Insights</button>
              </div>
            </div>

            <div class="dashboard-content">
              <div class="dashboard-metrics">
                <div class="metric-card">
                  <div class="metric-icon">
                    <font-awesome-icon :icon="['fas', 'users']" />
                  </div>
                  <div class="metric-info">
                    <div class="metric-value">1,247</div>
                    <div class="metric-label">Total Employees</div>
                    <div class="metric-trend positive">+5.2%</div>
                  </div>
                </div>

                <div class="metric-card">
                  <div class="metric-icon">
                    <font-awesome-icon :icon="['fas', 'clock']" />
                  </div>
                  <div class="metric-info">
                    <div class="metric-value">96.8%</div>
                    <div class="metric-label">Attendance Rate</div>
                    <div class="metric-trend positive">+2.1%</div>
                  </div>
                </div>

                <div class="metric-card">
                  <div class="metric-icon">
                    <font-awesome-icon :icon="['fas', 'money-bill-wave']" />
                  </div>
                  <div class="metric-info">
                    <div class="metric-value">AED 2.4M</div>
                    <div class="metric-label">Monthly Payroll</div>
                    <div class="metric-trend positive">+8.5%</div>
                  </div>
                </div>

                <div class="metric-card">
                  <div class="metric-icon">
                    <font-awesome-icon :icon="['fas', 'chart-bar']" />
                  </div>
                  <div class="metric-info">
                    <div class="metric-value">87.5%</div>
                    <div class="metric-label">Satisfaction</div>
                    <div class="metric-trend positive">+3.2%</div>
                  </div>
                </div>
              </div>

              <div class="dashboard-charts">
                <div class="chart-container">
                  <div class="chart-header">
                    <h5>Department Performance</h5>
                    <div class="chart-legend">
                      <span class="legend-item">
                        <span class="legend-color sales"></span>
                        Sales
                      </span>
                      <span class="legend-item">
                        <span class="legend-color engineering"></span>
                        Engineering
                      </span>
                      <span class="legend-item">
                        <span class="legend-color marketing"></span>
                        Marketing
                      </span>
                    </div>
                  </div>
                  <div class="chart-bars">
                    <div class="bar-group">
                      <div class="bar sales" style="height: 85%"></div>
                      <div class="bar engineering" style="height: 92%"></div>
                      <div class="bar marketing" style="height: 78%"></div>
                    </div>
                    <div class="bar-labels">
                      <span>Q1</span>
                      <span>Q2</span>
                      <span>Q3</span>
                    </div>
                  </div>
                </div>

                <div class="ai-insights-panel">
                  <div class="ai-header">
                    <font-awesome-icon :icon="['fas', 'robot']" />
                    <h5>AI Insights</h5>
                  </div>
                  <div class="insights-list">
                    <div class="insight-item">
                      <div class="insight-icon success">
                        <font-awesome-icon :icon="['fas', 'arrow-up']" />
                      </div>
                      <div class="insight-content">
                        <p class="insight-text">Attendance improved by 5% this month</p>
                        <span class="insight-time">2 hours ago</span>
                      </div>
                    </div>
                    <div class="insight-item">
                      <div class="insight-icon warning">
                        <font-awesome-icon :icon="['fas', 'exclamation']" />
                      </div>
                      <div class="insight-content">
                        <p class="insight-text">3 employees may exceed overtime limit</p>
                        <span class="insight-time">4 hours ago</span>
                      </div>
                    </div>
                    <div class="insight-item">
                      <div class="insight-icon info">
                        <font-awesome-icon :icon="['fas', 'lightbulb']" />
                      </div>
                      <div class="insight-content">
                        <p class="insight-text">Recommend team building for Marketing dept</p>
                        <span class="insight-time">1 day ago</span>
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
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HRPayrollSuite',
  data() {
    return {
      activeFeature: 'payroll'
    }
  },
  mounted() {
    // Auto-cycle through features
    const features = ['payroll', 'employee', 'attendance', 'performance', 'documents', 'recruitment']
    let currentIndex = 0
    
    setInterval(() => {
      currentIndex = (currentIndex + 1) % features.length
      this.activeFeature = features[currentIndex]
    }, 5000)
  },
  methods: {
    setActiveFeature(feature: string) {
      this.activeFeature = feature
    }
  }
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
  background: linear-gradient(135deg, rgba(139, 92, 246, 0.05), rgba(59, 130, 246, 0.05));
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

.payroll-icon { background: linear-gradient(135deg, #10b981, #059669); }
.employee-icon { background: linear-gradient(135deg, #3b82f6, #1d4ed8); }
.attendance-icon { background: linear-gradient(135deg, #f59e0b, #d97706); }
.performance-icon { background: linear-gradient(135deg, #8b5cf6, #7c3aed); }
.documents-icon { background: linear-gradient(135deg, #06b6d4, #0891b2); }
.recruitment-icon { background: linear-gradient(135deg, #ef4444, #dc2626); }

.ai-badge {
  @apply flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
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
  @apply block text-2xl font-bold text-purple-600;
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

/* Dashboard Preview */
.dashboard-preview-section {
  @apply mt-20;
}

.dashboard-container {
  @apply max-w-6xl mx-auto;
}

.dashboard-mockup {
  @apply bg-white rounded-3xl border border-gray-200 overflow-hidden;
  box-shadow: 0 25px 60px rgba(0, 0, 0, 0.12);
}

.dashboard-header {
  @apply flex items-center justify-between p-6 border-b border-gray-200;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
}

.dashboard-title h4 {
  @apply text-xl font-bold text-gray-800;
}

.live-indicator {
  @apply flex items-center space-x-2 mt-1;
}

.live-dot {
  @apply w-2 h-2 rounded-full bg-green-400;
  animation: pulse 2s infinite;
}

.live-text {
  @apply text-sm text-gray-500;
}

.dashboard-actions {
  @apply flex items-center space-x-3;
}

.action-btn {
  @apply px-4 py-2 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors;
}

.action-btn.primary {
  @apply border-purple-600 bg-purple-600 text-white hover:bg-purple-700;
}

.dashboard-content {
  @apply p-6;
}

.dashboard-metrics {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8;
}

.metric-card {
  @apply flex items-center space-x-4 p-4 rounded-xl;
  background: linear-gradient(135deg, #fafbfc, #f3f4f6);
}

.metric-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.metric-value {
  @apply text-2xl font-bold text-gray-800;
}

.metric-label {
  @apply text-sm text-gray-600;
}

.metric-trend {
  @apply text-xs font-medium;
}

.metric-trend.positive {
  @apply text-green-600;
}

.dashboard-charts {
  @apply grid grid-cols-1 lg:grid-cols-2 gap-8;
}

.chart-container {
  @apply p-6 rounded-2xl;
  background: linear-gradient(135deg, #ffffff, #fafbfc);
  border: 1px solid rgba(139, 92, 246, 0.1);
}

.chart-header {
  @apply flex items-center justify-between mb-6;
}

.chart-header h5 {
  @apply text-lg font-semibold text-gray-800;
}

.chart-legend {
  @apply flex items-center space-x-4;
}

.legend-item {
  @apply flex items-center space-x-2 text-sm text-gray-600;
}

.legend-color {
  @apply w-3 h-3 rounded-full;
}

.legend-color.sales { background: #10b981; }
.legend-color.engineering { background: #3b82f6; }
.legend-color.marketing { background: #f59e0b; }

.chart-bars {
  @apply relative h-40;
}

.bar-group {
  @apply flex items-end justify-center space-x-8 h-full;
}

.bar {
  @apply w-8 rounded-t-lg;
  animation: barGrow 2s ease-out;
}

.bar.sales { background: linear-gradient(to top, #10b981, #34d399); }
.bar.engineering { background: linear-gradient(to top, #3b82f6, #60a5fa); }
.bar.marketing { background: linear-gradient(to top, #f59e0b, #fbbf24); }

@keyframes barGrow {
  from { height: 0; }
}

.bar-labels {
  @apply flex justify-center space-x-8 mt-4 text-sm text-gray-600;
}

.ai-insights-panel {
  @apply p-6 rounded-2xl;
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
}

.ai-header {
  @apply flex items-center space-x-3 mb-6;
}

.ai-header h5 {
  @apply text-lg font-semibold;
}

.insights-list {
  @apply space-y-4;
}

.insight-item {
  @apply flex items-start space-x-3;
}

.insight-icon {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-xs;
}

.insight-icon.success { background: rgba(16, 185, 129, 0.2); color: #10b981; }
.insight-icon.warning { background: rgba(245, 158, 11, 0.2); color: #f59e0b; }
.insight-icon.info { background: rgba(59, 130, 246, 0.2); color: #3b82f6; }

.insight-text {
  @apply text-sm leading-relaxed;
}

.insight-time {
  @apply text-xs opacity-75;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .features-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
  
  .dashboard-metrics {
    @apply grid-cols-2;
  }
  
  .dashboard-charts {
    @apply grid-cols-1;
  }
}

@media (max-width: 768px) {
  .features-grid {
    @apply grid-cols-1;
  }
  
  .feature-card {
    @apply p-6;
  }
  
  .dashboard-metrics {
    @apply grid-cols-1;
  }
  
  .dashboard-header {
    @apply flex-col items-start space-y-4;
  }
  
  .dashboard-actions {
    @apply w-full justify-between;
  }
}
</style>