<template>
  <div class="guide-attendance-features py-16 lg:py-24 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <h2 class="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
            Key Features of Modern <span class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600">Attendance Management</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Discover the essential capabilities that make modern attendance systems powerful tools for 
            workforce management and organizational efficiency.
          </p>
        </div>

        <!-- Features Grid -->
        <div class="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          <!-- Real-time Tracking -->
          <div class="feature-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="feature-icon bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <font-awesome-icon :icon="['fas', 'clock']" class="text-2xl text-blue-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Real-time Tracking</h3>
            <p class="text-gray-600 mb-4 leading-relaxed">
              Monitor employee attendance as it happens with instant clock-in/out notifications and live dashboard updates.
            </p>
            <ul class="feature-benefits space-y-2 text-sm text-gray-600">
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Live attendance dashboard
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Instant notifications
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Immediate absence alerts
              </li>
            </ul>
          </div>

          <!-- Payroll Integration -->
          <div class="feature-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="feature-icon bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <font-awesome-icon :icon="['fas', 'calculator']" class="text-2xl text-green-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Payroll Integration</h3>
            <p class="text-gray-600 mb-4 leading-relaxed">
              Seamlessly connect attendance data with payroll systems for accurate salary calculations and reduced processing time.
            </p>
            <ul class="feature-benefits space-y-2 text-sm text-gray-600">
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Automated salary calculations
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Overtime computation
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Direct payroll export
              </li>
            </ul>
          </div>

          <!-- Leave Management -->
          <div class="feature-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="feature-icon bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <font-awesome-icon :icon="['fas', 'calendar-alt']" class="text-2xl text-purple-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Leave Management</h3>
            <p class="text-gray-600 mb-4 leading-relaxed">
              Integrated leave tracking that automatically adjusts attendance records and maintains accurate balances.
            </p>
            <ul class="feature-benefits space-y-2 text-sm text-gray-600">
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Leave balance tracking
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Approval workflows
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Holiday calendars
              </li>
            </ul>
          </div>

          <!-- Compliance Reporting -->
          <div class="feature-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="feature-icon bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <font-awesome-icon :icon="['fas', 'file-alt']" class="text-2xl text-orange-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Compliance Reporting</h3>
            <p class="text-gray-600 mb-4 leading-relaxed">
              Generate comprehensive reports that meet labor law requirements and audit standards.
            </p>
            <ul class="feature-benefits space-y-2 text-sm text-gray-600">
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                UAE labor law compliance
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Automated report generation
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Audit-ready documentation
              </li>
            </ul>
          </div>

          <!-- Mobile Accessibility -->
          <div class="feature-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="feature-icon bg-pink-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <font-awesome-icon :icon="['fas', 'mobile-alt']" class="text-2xl text-pink-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Mobile Accessibility</h3>
            <p class="text-gray-600 mb-4 leading-relaxed">
              Enable employees to manage attendance from anywhere with intuitive mobile applications.
            </p>
            <ul class="feature-benefits space-y-2 text-sm text-gray-600">
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                iOS and Android apps
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Offline capability
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Push notifications
              </li>
            </ul>
          </div>

          <!-- Analytics & Insights -->
          <div class="feature-card bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <div class="feature-icon bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
              <font-awesome-icon :icon="['fas', 'chart-bar']" class="text-2xl text-indigo-600" />
            </div>
            <h3 class="text-xl font-semibold text-gray-900 mb-3">Analytics & Insights</h3>
            <p class="text-gray-600 mb-4 leading-relaxed">
              Gain valuable insights with comprehensive analytics and customizable reporting dashboards.
            </p>
            <ul class="feature-benefits space-y-2 text-sm text-gray-600">
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Attendance trends analysis
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Custom dashboards
              </li>
              <li class="flex items-center gap-2">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 text-xs" />
                Predictive insights
              </li>
            </ul>
          </div>
        </div>

        <!-- Advanced Features Section -->
        <div class="advanced-features bg-white rounded-3xl p-8 lg:p-12 shadow-lg">
          <div class="text-center mb-12">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Advanced Features for Enterprise Organizations
            </h3>
            <p class="text-gray-600 max-w-2xl mx-auto">
              Take your attendance management to the next level with these powerful enterprise features.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Multi-location Support -->
            <div class="advanced-feature flex gap-6">
              <div class="feature-icon-large bg-blue-100 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                <font-awesome-icon :icon="['fas', 'building']" class="text-2xl text-blue-600" />
              </div>
              <div>
                <h4 class="text-xl font-semibold text-gray-900 mb-3">Multi-location Support</h4>
                <p class="text-gray-600 mb-4">
                  Manage attendance across multiple offices, branches, or work sites with location-specific policies and reporting.
                </p>
                <div class="feature-tags flex flex-wrap gap-2">
                  <span class="tag bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Site Management</span>
                  <span class="tag bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Geo-restrictions</span>
                  <span class="tag bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">Branch Reports</span>
                </div>
              </div>
            </div>

            <!-- Shift Management -->
            <div class="advanced-feature flex gap-6">
              <div class="feature-icon-large bg-green-100 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                <font-awesome-icon :icon="['fas', 'user-clock']" class="text-2xl text-green-600" />
              </div>
              <div>
                <h4 class="text-xl font-semibold text-gray-900 mb-3">Advanced Shift Management</h4>
                <p class="text-gray-600 mb-4">
                  Handle complex shift patterns, rotating schedules, and flexible working arrangements with ease.
                </p>
                <div class="feature-tags flex flex-wrap gap-2">
                  <span class="tag bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Rotating Shifts</span>
                  <span class="tag bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Flexible Hours</span>
                  <span class="tag bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm">Break Tracking</span>
                </div>
              </div>
            </div>

            <!-- API Integration -->
            <div class="advanced-feature flex gap-6">
              <div class="feature-icon-large bg-purple-100 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                <font-awesome-icon :icon="['fas', 'plug']" class="text-2xl text-purple-600" />
              </div>
              <div>
                <h4 class="text-xl font-semibold text-gray-900 mb-3">API Integration</h4>
                <p class="text-gray-600 mb-4">
                  Connect with existing HR systems, accounting software, and third-party applications through robust APIs.
                </p>
                <div class="feature-tags flex flex-wrap gap-2">
                  <span class="tag bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">REST APIs</span>
                  <span class="tag bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">Webhooks</span>
                  <span class="tag bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm">Custom Integrations</span>
                </div>
              </div>
            </div>

            <!-- Workflow Automation -->
            <div class="advanced-feature flex gap-6">
              <div class="feature-icon-large bg-orange-100 w-16 h-16 rounded-xl flex items-center justify-center flex-shrink-0">
                <font-awesome-icon :icon="['fas', 'cogs']" class="text-2xl text-orange-600" />
              </div>
              <div>
                <h4 class="text-xl font-semibold text-gray-900 mb-3">Workflow Automation</h4>
                <p class="text-gray-600 mb-4">
                  Automate approval processes, notifications, and escalations with customizable workflow rules.
                </p>
                <div class="feature-tags flex flex-wrap gap-2">
                  <span class="tag bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">Auto Approvals</span>
                  <span class="tag bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">Escalations</span>
                  <span class="tag bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-sm">Custom Rules</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature Comparison -->
        <div class="feature-comparison mt-16">
          <div class="text-center mb-12">
            <h3 class="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              RadixHR vs Traditional Solutions
            </h3>
            <p class="text-gray-600">See how modern attendance management compares to legacy systems</p>
          </div>

          <div class="comparison-grid grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="traditional-column">
              <div class="column-header bg-red-50 p-4 rounded-t-2xl border-b-2 border-red-200">
                <h4 class="text-xl font-semibold text-red-800 text-center">Traditional Systems</h4>
              </div>
              <div class="column-content bg-white p-6 rounded-b-2xl shadow-lg">
                <ul class="space-y-4">
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'times-circle']" class="text-red-500 mt-1" />
                    <span class="text-gray-700">Manual data entry and processing</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'times-circle']" class="text-red-500 mt-1" />
                    <span class="text-gray-700">Prone to errors and time theft</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'times-circle']" class="text-red-500 mt-1" />
                    <span class="text-gray-700">Limited reporting capabilities</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'times-circle']" class="text-red-500 mt-1" />
                    <span class="text-gray-700">No remote work support</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'times-circle']" class="text-red-500 mt-1" />
                    <span class="text-gray-700">Difficult compliance tracking</span>
                  </li>
                </ul>
              </div>
            </div>

            <div class="modern-column">
              <div class="column-header bg-green-50 p-4 rounded-t-2xl border-b-2 border-green-200">
                <h4 class="text-xl font-semibold text-green-800 text-center">RadixHR Solution</h4>
              </div>
              <div class="column-content bg-white p-6 rounded-b-2xl shadow-lg">
                <ul class="space-y-4">
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mt-1" />
                    <span class="text-gray-700">Fully automated with real-time sync</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mt-1" />
                    <span class="text-gray-700">99.9% accuracy with biometric options</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mt-1" />
                    <span class="text-gray-700">Advanced analytics and insights</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mt-1" />
                    <span class="text-gray-700">Full remote and mobile support</span>
                  </li>
                  <li class="flex items-start gap-3">
                    <font-awesome-icon :icon="['fas', 'check-circle']" class="text-green-500 mt-1" />
                    <span class="text-gray-700">Built-in compliance and reporting</span>
                  </li>
                </ul>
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
  name: 'GuideAttendanceFeatures',
})
</script>

<style lang="postcss" scoped>
/* Production-safe gradient text fallbacks */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #9333ea !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #9333ea, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    background: none !important;
    color: #9333ea !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #9333ea !important;
  }
}

/* Feature Cards Animation */
.feature-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.feature-card:nth-child(1) { animation-delay: 0.1s; }
.feature-card:nth-child(2) { animation-delay: 0.2s; }
.feature-card:nth-child(3) { animation-delay: 0.3s; }
.feature-card:nth-child(4) { animation-delay: 0.4s; }
.feature-card:nth-child(5) { animation-delay: 0.5s; }
.feature-card:nth-child(6) { animation-delay: 0.6s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Advanced Features Animation */
.advanced-feature {
  opacity: 0;
  transform: translateX(-30px);
  animation: slideInLeft 0.6s ease-out forwards;
}

.advanced-feature:nth-child(1) { animation-delay: 0.2s; }
.advanced-feature:nth-child(2) { animation-delay: 0.3s; }
.advanced-feature:nth-child(3) { animation-delay: 0.4s; }
.advanced-feature:nth-child(4) { animation-delay: 0.5s; }

@keyframes slideInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Feature Icon Hover Effects */
.feature-icon {
  transition: all 0.3s ease;
}

.feature-card:hover .feature-icon {
  transform: scale(1.1);
}

/* Tag Styling */
.tag {
  font-weight: 500;
  transition: all 0.2s ease;
}

.tag:hover {
  transform: translateY(-1px);
}

/* Comparison Columns */
.comparison-grid .column-content {
  min-height: 300px;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }
  
  .advanced-feature {
    flex-direction: column;
    text-align: center;
  }
  
  .feature-icon-large {
    margin: 0 auto 1rem;
  }
}

@media screen and (max-width: 768px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .comparison-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
  
  .feature-tags {
    justify-content: center;
  }
  
  .advanced-features {
    padding: 1.5rem;
  }
}
</style>