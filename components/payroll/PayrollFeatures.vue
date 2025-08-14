<template>
  <div class="payroll-features py-20 bg-white relative overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-5">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="payroll-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10,0 L 0,0 0,10"
                fill="none"
                stroke="#10b981"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#payroll-grid)" />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-green-600 to-blue-600 px-6 py-3 rounded-full inline-block mb-6 border border-green-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'money-check-dollar']"
              class="mr-2 text-green-600"
            />
            <span class="font-semibold" style="color: #fff"
              >Payroll Features</span
            >
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Complete
          <span
            class="text-gradient-safe bg-gradient-to-r from-green-600 to-blue-600"
            >Payroll Management</span
          >
          Suite
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Automate your entire payroll process with our comprehensive suite.
          From calculations to compliance, handle everything in minutes with
          just one click.
        </p>
      </div>

      <!-- Features Grid -->
      <div class="features-grid mb-20">
        <!-- Automated Payrolls -->
        <div
          class="feature-card automated-card"
          @mouseenter="setActiveFeature('automated')"
          :class="{ active: activeFeature === 'automated' }"
        >
          <div class="feature-header">
            <div class="feature-icon automated-icon">
              <font-awesome-icon :icon="['fas', 'robot']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'magic-wand-sparkles']" />
              <span>Automated</span>
            </div>
          </div>

          <h3 class="feature-title">Automated Payrolls</h3>
          <p class="feature-description">
            Each month's payroll can be calculated automatically as well as
            edited or deleted. You can see all the payroll related data for your
            organization at a glance using our intuitive interface.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">100%</span>
              <span class="stat-label">Automated</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">&lt; 5min</span>
              <span class="stat-label">Processing</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Monthly auto-calculation</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Edit or delete flexibility</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Intuitive dashboard view</span>
            </div>
          </div>
        </div>

        <!-- Payroll Groups -->
        <div
          class="feature-card groups-card"
          @mouseenter="setActiveFeature('groups')"
          :class="{ active: activeFeature === 'groups' }"
        >
          <div class="feature-header">
            <div class="feature-icon groups-icon">
              <font-awesome-icon :icon="['fas', 'users-gear']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'layer-group']" />
              <span>Flexible</span>
            </div>
          </div>

          <h3 class="feature-title">Payroll Groups</h3>
          <p class="feature-description">
            Create custom payroll groups to customize your employee's salary
            calculation. Payroll groups provide a range of customizable payroll
            options that can meet the majority of your payroll needs.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">Custom</span>
              <span class="stat-label">Groups</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">Flexible</span>
              <span class="stat-label">Options</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Custom salary calculations</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Customizable options</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Multiple group support</span>
            </div>
          </div>
        </div>

        <!-- Digital Payslips -->
        <div
          class="feature-card payslips-card"
          @mouseenter="setActiveFeature('payslips')"
          :class="{ active: activeFeature === 'payslips' }"
        >
          <div class="feature-header">
            <div class="feature-icon payslips-icon">
              <font-awesome-icon :icon="['fas', 'file-invoice-dollar']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'paper-plane']" />
              <span>Digital</span>
            </div>
          </div>

          <h3 class="feature-title">Digital Payslips</h3>
          <p class="feature-description">
            Payslips can be automatically generated and sent to employees via
            email, web portal, or mobile application. With our Flows engine,
            payslips can even be sent via communication apps like WhatsApp,
            Messenger, Microsoft Teams, Slack, etc.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">Multi-channel</span>
              <span class="stat-label">Delivery</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">Instant</span>
              <span class="stat-label">Generation</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Auto-generated payslips</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Multiple delivery channels</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Flows engine integration</span>
            </div>
          </div>
        </div>

        <!-- Employee Loans -->
        <div
          class="feature-card loans-card"
          @mouseenter="setActiveFeature('loans')"
          :class="{ active: activeFeature === 'loans' }"
        >
          <div class="feature-header">
            <div class="feature-icon loans-icon">
              <font-awesome-icon :icon="['fas', 'hand-holding-dollar']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
              <span>Tracking</span>
            </div>
          </div>

          <h3 class="feature-title">Employee Loans</h3>
          <p class="feature-description">
            RadixHR offers employee loans and repayment schedules and history
            management. With our payroll portal, employee loans can be easily
            managed and various reporting options are available.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">Complete</span>
              <span class="stat-label">Management</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">Auto</span>
              <span class="stat-label">Deduction</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Loan management system</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Repayment schedules</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Comprehensive reporting</span>
            </div>
          </div>
        </div>

        <!-- Compliance & Tax -->
        <div
          class="feature-card compliance-card"
          @mouseenter="setActiveFeature('compliance')"
          :class="{ active: activeFeature === 'compliance' }"
        >
          <div class="feature-header">
            <div class="feature-icon compliance-icon">
              <font-awesome-icon :icon="['fas', 'shield-check']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'gavel']" />
              <span>Compliant</span>
            </div>
          </div>

          <h3 class="feature-title">UAE Labor Law Compliance</h3>
          <p class="feature-description">
            Ensure full compliance with UAE labor laws and regulations.
            Automatic tax calculations, gratuity management, and end-of-service
            benefit calculations according to UAE standards.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">100%</span>
              <span class="stat-label">UAE Compliant</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">Auto</span>
              <span class="stat-label">Tax Calc</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>UAE labor law compliance</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Automatic tax calculations</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Gratuity management</span>
            </div>
          </div>
        </div>

        <!-- Reporting & Analytics -->
        <div
          class="feature-card reporting-card"
          @mouseenter="setActiveFeature('reporting')"
          :class="{ active: activeFeature === 'reporting' }"
        >
          <div class="feature-header">
            <div class="feature-icon reporting-icon">
              <font-awesome-icon :icon="['fas', 'chart-bar']" />
            </div>
            <div class="ai-badge">
              <font-awesome-icon :icon="['fas', 'lightbulb']" />
              <span>Insights</span>
            </div>
          </div>

          <h3 class="feature-title">Payroll Analytics</h3>
          <p class="feature-description">
            Comprehensive payroll reporting and analytics with real-time
            dashboards, cost analysis, and trend insights. Export detailed
            reports for accounting and compliance purposes.
          </p>

          <div class="feature-stats">
            <div class="stat-item">
              <span class="stat-number">Real-time</span>
              <span class="stat-label">Reports</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">20+</span>
              <span class="stat-label">Report Types</span>
            </div>
          </div>

          <div class="feature-details">
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Real-time dashboards</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Cost analysis reports</span>
            </div>
            <div class="detail-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Export capabilities</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="text-center">
        <h3 class="text-3xl font-bold text-gray-800 mb-4">
          Ready to Automate Your Payroll?
        </h3>
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Process payroll in minutes, not hours. Experience the power of
          automated payroll management with RadixHR.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/contact" class="btn-primary">
            <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
            Start Free Trial
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </NuxtLink>
          <NuxtLink to="/why-radixhr" class="btn-secondary">
            <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-2" />
            Schedule Demo
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PayrollFeatures',
  data() {
    return {
      activeFeature: 'automated',
    }
  },
  mounted() {
    // Auto-cycle through features
    const features = [
      'automated',
      'groups',
      'payslips',
      'loans',
      'compliance',
      'reporting',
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
  background: linear-gradient(135deg, #10b981, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #10b981; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #10b981 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #10b981 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #10b981 !important;
  background: linear-gradient(135deg, #10b981, #3b82f6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.15);
  background: linear-gradient(135deg, #10b981, #3b82f6) !important;
  color: white !important;
}

/* Features Grid */
.features-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.feature-card {
  @apply p-8 rounded-3xl border transition-all duration-500 cursor-pointer relative overflow-hidden;
  background: linear-gradient(135deg, #ffffff 0%, #fafbfc 100%);
  border-color: rgba(16, 185, 129, 0.1);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.feature-card::before {
  content: '';
  @apply absolute inset-0 opacity-0 transition-opacity duration-500;
  background: linear-gradient(
    135deg,
    rgba(16, 185, 129, 0.05),
    rgba(59, 130, 246, 0.05)
  );
}

.feature-card:hover,
.feature-card.active {
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(16, 185, 129, 0.15);
  border-color: rgba(16, 185, 129, 0.3);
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

.automated-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}
.groups-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}
.payslips-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}
.loans-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}
.compliance-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}
.reporting-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.ai-badge {
  @apply flex items-center space-x-2 px-3 py-1 rounded-full text-xs font-medium;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  color: white;
  box-shadow: 0 4px 15px rgba(16, 185, 129, 0.3);
}

.feature-title {
  @apply text-2xl font-bold text-gray-800 mb-4;
}

.feature-description {
  @apply text-gray-600 leading-relaxed mb-6;
}

.feature-stats {
  @apply flex items-center justify-between mb-6 p-4 rounded-xl;
  background: rgba(16, 185, 129, 0.05);
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply block text-2xl font-bold text-green-600;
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
  background: linear-gradient(135deg, #10b981, #3b82f6);
  box-shadow: 0 8px 25px rgba(16, 185, 129, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(16, 185, 129, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(16, 185, 129, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(16, 185, 129, 0.4);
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
