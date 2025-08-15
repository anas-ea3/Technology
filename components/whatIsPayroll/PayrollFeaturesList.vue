<template>
  <section class="payroll-features py-20 bg-white relative overflow-hidden">
    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'cogs']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold">Core Payroll Features</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Essential
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >Payroll Features</span
          >
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover the comprehensive features that make modern payroll
          management efficient, accurate, and compliant with UAE regulations.
        </p>
      </div>

      <!-- Features Grid -->
      <div
        class="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <!-- Automated Salary Processing -->
        <div class="feature-card">
          <div class="feature-icon salary-processing-icon">
            <font-awesome-icon :icon="['fas', 'money-check-dollar']" />
          </div>
          <h3 class="feature-title">Automated Salary Processing</h3>
          <p class="feature-description">
            Streamline salary calculations with automated processing of basic
            pay, allowances, overtime, bonuses, and deductions with 99.9%
            accuracy.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>One-click salary processing</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Multi-currency support</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Bulk salary updates</span>
            </div>
          </div>
        </div>

        <!-- Tax & Compliance -->
        <div class="feature-card">
          <div class="feature-icon tax-icon">
            <font-awesome-icon :icon="['fas', 'shield-check']" />
          </div>
          <h3 class="feature-title">Tax & Compliance Management</h3>
          <p class="feature-description">
            Ensure full compliance with UAE labor laws, tax regulations, and
            statutory requirements with automated tax calculations and
            reporting.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>UAE labor law compliance</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Automatic tax calculations</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Statutory reporting</span>
            </div>
          </div>
        </div>

        <!-- Employee Self-Service -->
        <div class="feature-card">
          <div class="feature-icon selfservice-icon">
            <font-awesome-icon :icon="['fas', 'user-cog']" />
          </div>
          <h3 class="feature-title">Employee Self-Service</h3>
          <p class="feature-description">
            Empower employees with self-service access to payslips, tax
            documents, salary history, and personal payroll information anytime,
            anywhere.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Digital payslips access</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Tax document downloads</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Mobile accessibility</span>
            </div>
          </div>
        </div>

        <!-- Bank Integration -->
        <div class="feature-card">
          <div class="feature-icon bank-icon">
            <font-awesome-icon :icon="['fas', 'university']" />
          </div>
          <h3 class="feature-title">Bank Integration</h3>
          <p class="feature-description">
            Seamless integration with major UAE banks for direct salary
            transfers, automated bank file generation, and real-time transaction
            tracking.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Direct bank transfers</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Multiple bank support</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Transaction tracking</span>
            </div>
          </div>
        </div>

        <!-- Advanced Reporting -->
        <div class="feature-card">
          <div class="feature-icon reporting-icon">
            <font-awesome-icon :icon="['fas', 'chart-line']" />
          </div>
          <h3 class="feature-title">Advanced Reporting</h3>
          <p class="feature-description">
            Comprehensive payroll reports and analytics with customizable
            dashboards, cost analysis, and detailed payroll insights for better
            decision-making.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Custom report builder</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Real-time analytics</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Cost center analysis</span>
            </div>
          </div>
        </div>

        <!-- Leave & Attendance Integration -->
        <div class="feature-card">
          <div class="feature-icon integration-icon">
            <font-awesome-icon :icon="['fas', 'calendar-check']" />
          </div>
          <h3 class="feature-title">Leave & Attendance Integration</h3>
          <p class="feature-description">
            Seamless integration with attendance and leave management systems
            for accurate salary calculations based on actual working hours and
            leave data.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Auto leave deductions</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Overtime calculations</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon :icon="['fas', 'check']" class="check-icon" />
              <span>Holiday pay management</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PayrollFeaturesList',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe with Production Fallback */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #8b5cf6 !important;
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  color: white !important;
}

/* Feature Cards */
.feature-card {
  @apply p-8 bg-white rounded-3xl border transition-all duration-300 hover:shadow-lg;
  border-color: rgba(139, 92, 246, 0.1);
}

.feature-card:hover {
  transform: translateY(-4px);
  border-color: rgba(139, 92, 246, 0.2);
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.1);
}

.feature-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl mb-6;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.salary-processing-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.tax-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.selfservice-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.bank-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.reporting-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.integration-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.feature-title {
  @apply text-2xl font-bold text-gray-800 mb-4;
  font-family: 'Rubik', sans-serif;
}

.feature-description {
  @apply text-gray-600 leading-relaxed mb-6;
  font-family: 'Asap', sans-serif;
}

.feature-benefits {
  @apply space-y-3;
}

.benefit-item {
  @apply flex items-center text-gray-700 text-sm;
}

.check-icon {
  @apply text-green-500 mr-3 flex-shrink-0;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .features-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }

  .feature-card {
    @apply p-6;
  }
}

@media (max-width: 768px) {
  .features-grid {
    @apply grid-cols-1;
  }

  .feature-card {
    @apply p-6;
  }

  .feature-icon {
    @apply w-14 h-14 text-xl mb-4;
  }
}
</style>
