<template>
  <section class="payroll-advantages py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'star']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold">Payroll Benefits</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Why Choose
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >Modern Payroll</span
          >
          Systems?
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover the transformative benefits of implementing a comprehensive
          payroll management system for your organization's HR operations and
          employee satisfaction.
        </p>
      </div>

      <!-- Benefits Grid -->
      <div
        class="benefits-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
      >
        <div class="benefit-card">
          <div class="benefit-icon accuracy-icon">
            <font-awesome-icon :icon="['fas', 'bullseye']" />
          </div>
          <h3 class="benefit-title">99.9% Accuracy</h3>
          <p class="benefit-description">
            Eliminate calculation errors with automated processing and built-in
            validation checks ensuring precise salary computations every time.
          </p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon time-icon">
            <font-awesome-icon :icon="['fas', 'clock']" />
          </div>
          <h3 class="benefit-title">Time Savings</h3>
          <p class="benefit-description">
            Reduce payroll processing time from days to minutes with automated
            workflows and streamlined approval processes.
          </p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon compliance-icon">
            <font-awesome-icon :icon="['fas', 'shield-halved']" />
          </div>
          <h3 class="benefit-title">Full Compliance</h3>
          <p class="benefit-description">
            Stay compliant with UAE labor laws, tax regulations, and statutory
            requirements with automatic updates and compliance monitoring.
          </p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon cost-icon">
            <font-awesome-icon :icon="['fas', 'piggy-bank']" />
          </div>
          <h3 class="benefit-title">Cost Reduction</h3>
          <p class="benefit-description">
            Significantly reduce payroll processing costs by eliminating manual
            work, reducing errors, and minimizing administrative overhead.
          </p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon security-icon">
            <font-awesome-icon :icon="['fas', 'lock']" />
          </div>
          <h3 class="benefit-title">Data Security</h3>
          <p class="benefit-description">
            Enterprise-grade security with data encryption, access controls, and
            regular security audits to protect sensitive payroll information.
          </p>
        </div>

        <div class="benefit-card">
          <div class="benefit-icon reporting-icon">
            <font-awesome-icon :icon="['fas', 'chart-bar']" />
          </div>
          <h3 class="benefit-title">Advanced Analytics</h3>
          <p class="benefit-description">
            Gain valuable insights with comprehensive reporting, cost analysis,
            and workforce analytics for better decision-making.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PayrollAdvantages',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe with Production Fallback */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6 !important;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  color: white !important;
}

/* Benefit Cards */
.benefit-card {
  @apply p-8 text-center bg-gradient-to-br from-gray-50 to-white rounded-2xl border transition-all duration-300;
  border-color: rgba(139, 92, 246, 0.1);
}

.benefit-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.1);
  border-color: rgba(139, 92, 246, 0.2);
}

.benefit-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-6;
}

.accuracy-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.time-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.compliance-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.cost-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.security-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.reporting-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.benefit-title {
  @apply text-2xl font-bold text-gray-800 mb-4;
  font-family: 'Rubik', sans-serif;
}

.benefit-description {
  @apply text-gray-600 leading-relaxed;
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .benefits-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media (max-width: 768px) {
  .benefits-grid {
    @apply grid-cols-1;
  }

  .benefit-card {
    @apply p-6;
  }
}
</style>
