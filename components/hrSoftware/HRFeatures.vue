<template>
  <div class="hr-features py-20 bg-white relative overflow-hidden">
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
                stroke="#8B5CF6"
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
          class="badge bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'shield']"
              class="mr-2 text-purple-600"
            />
            <span class="font-semibold" style="color:#fff">HR Software Features</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Comprehensive
          <span class="text-gradient-safe bg-gradient-to-r from-blue-600 to-purple-600">HR Features</span>
          Suite
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Everything you need to manage your workforce efficiently. Our
          comprehensive HR software features streamline every aspect of human
          resource management with advanced automation and intelligent insights.
        </p>
      </div>

      <!-- Features Grid -->
      <div class="features-grid mb-20">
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
              <font-awesome-icon :icon="['fas', 'hand-sparkles']" />
              <span>Smart</span>
            </div>
          </div>

          <h3 class="feature-title">Employee Management</h3>
          <p class="feature-description">
            Complete employee lifecycle management from onboarding to
            offboarding. Digital employee profiles, document management,
            organizational charts, and automated workflows for seamless HR
            operations.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">100%</span>
              <span class="stat-label">Digital</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">24/7</span>
              <span class="stat-label">Access</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Digital employee profiles</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Automated onboarding</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Organizational charts</span>
            </div>
          </div>
        </div>

        <!-- Payroll Processing -->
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
              <span>Automated</span>
            </div>
          </div>

          <h3 class="feature-title">Payroll Processing</h3>
          <p class="feature-description">
            Intelligent payroll processing with automatic tax calculations,
            compliance management, and UAE labor law adherence. Multi-currency
            support and seamless bank integrations for effortless payroll runs.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">99.9%</span>
              <span class="stat-label">Accuracy</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">&lt; 5min</span>
              <span class="stat-label">Processing</span>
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

        <!-- Time & Attendance -->
        <div
          class="feature-card attendance-card"
          @mouseenter="setActiveFeature('attendance')"
          :class="{ active: activeFeature === 'attendance' }"
        >
          <div class="feature-header">
            <div class="feature-icon attendance-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'eye']" />
              <span>Real-time</span>
            </div>
          </div>

          <h3 class="feature-title">Time & Attendance</h3>
          <p class="feature-description">
            Advanced time tracking with biometric integration, GPS location
            tracking, mobile check-in/out, and automated overtime calculations.
            Real-time monitoring and comprehensive attendance analytics.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">96.8%</span>
              <span class="stat-label">Attendance Rate</span>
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
              <span>GPS location tracking</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Mobile check-in/out</span>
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
              <font-awesome-icon :icon="['fas', 'brain']" />
              <span>AI-Driven</span>
            </div>
          </div>

          <h3 class="feature-title">Performance Management</h3>
          <p class="feature-description">
            Comprehensive performance tracking with 360-degree reviews, goal
            setting and tracking, continuous feedback loops, and AI-powered
            insights for employee development and career planning.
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
              <span>360-degree reviews</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Goal setting & tracking</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>AI-powered insights</span>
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
              <font-awesome-icon :icon="['fas', 'searchengin']" />
              <span>Smart Match</span>
            </div>
          </div>

          <h3 class="feature-title">Recruitment</h3>
          <p class="feature-description">
            End-to-end recruitment management with applicant tracking,
            AI-powered candidate screening, automated interview scheduling, and
            skills assessment tools for finding the perfect talent fit.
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
              <span>Applicant tracking system</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>AI candidate screening</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Skills assessment</span>
            </div>
          </div>
        </div>

        <!-- Analytics & Reports -->
        <div
          class="feature-card analytics-card"
          @mouseenter="setActiveFeature('analytics')"
          :class="{ active: activeFeature === 'analytics' }"
        >
          <div class="feature-header">
            <div class="feature-icon analytics-icon">
              <font-awesome-icon :icon="['fas', 'chart-bar']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'lightbulb']" />
              <span>Insights</span>
            </div>
          </div>

          <h3 class="feature-title">Analytics & Reports</h3>
          <p class="feature-description">
            Advanced HR analytics with real-time dashboards, customizable
            reports, predictive analytics, and data-driven insights to make
            informed decisions and optimize workforce management strategies.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">Real-time</span>
              <span class="stat-label">Data</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">50+</span>
              <span class="stat-label">Reports</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Real-time dashboards</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Customizable reports</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Predictive analytics</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center">
        <h3 class="text-3xl font-bold text-gray-800 mb-4">
          Ready to Transform Your HR Operations?
        </h3>
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Experience the power of comprehensive HR software with all features
          working seamlessly together to drive your business success.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/contact" class="btn-primary">
            <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
            Start Free Trial
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </NuxtLink>
          <NuxtLink to="/why-radixhr" class="btn-secondary">
            <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-2" />
            Watch Demo
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HRFeatures',
  data() {
    return {
      activeFeature: 'employee',
    }
  },
  mounted() {
    // Auto-cycle through features
    const features = [
      'employee',
      'payroll',
      'attendance',
      'performance',
      'recruitment',
      'analytics',
    ]
    let currentIndex = 0

    setInterval(() => {
      currentIndex = (currentIndex + 1) % features.length
      this.activeFeature = features[currentIndex]
    }, 5000)
  },
  methods: {
    setActiveFeature(feature: string) {
      this.activeFeature = feature
    },
  },
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #2563eb, #8b5cf6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #2563eb; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #2563eb !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #2563eb !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #2563eb !important;
  background: linear-gradient(135deg, #2563eb, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #2563eb, #8b5cf6) !important;
  color: white !important;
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

.employee-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}
.payroll-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}
.attendance-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}
.performance-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}
.recruitment-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}
.analytics-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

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

/* Buttons */
.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(139, 92, 246, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(139, 92, 246, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(139, 92, 246, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .features-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media (max-width: 768px) {
  .features-grid {
    @apply grid-cols-1;
  }

  .feature-card {
    @apply p-6;
  }
}
</style>
