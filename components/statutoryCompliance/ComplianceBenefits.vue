<template>
  <section class="compliance-benefits py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'trophy']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold">Compliance Benefits</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Benefits of
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >Statutory Compliance</span
          >
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover the significant advantages of maintaining full statutory
          compliance with UAE labor laws and regulations for your organization
          and employees.
        </p>
      </div>

      <!-- Benefits Grid -->
      <div
        class="benefits-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
      >
        <!-- Risk Mitigation -->
        <div class="benefit-card">
          <div class="benefit-icon risk-icon">
            <font-awesome-icon :icon="['fas', 'shield-check']" />
          </div>
          <h3 class="benefit-title">Risk Mitigation</h3>
          <p class="benefit-description">
            Eliminate legal risks and potential penalties by ensuring full
            compliance with UAE labor laws and regulations. Protect your
            business from costly disputes and government sanctions.
          </p>
          <div class="benefit-stats">
            <div class="stat">
              <span class="stat-number">0%</span>
              <span class="stat-label">Legal Risks</span>
            </div>
            <div class="stat">
              <span class="stat-number">100%</span>
              <span class="stat-label">Protection</span>
            </div>
          </div>
        </div>

        <!-- Cost Savings -->
        <div class="benefit-card">
          <div class="benefit-icon cost-icon">
            <font-awesome-icon :icon="['fas', 'piggy-bank']" />
          </div>
          <h3 class="benefit-title">Cost Savings</h3>
          <p class="benefit-description">
            Avoid expensive fines, penalties, and legal fees through proactive
            compliance management. Reduce administrative costs with automated
            reporting and monitoring.
          </p>
          <div class="benefit-stats">
            <div class="stat">
              <span class="stat-number">80%</span>
              <span class="stat-label">Cost Reduction</span>
            </div>
            <div class="stat">
              <span class="stat-number">24/7</span>
              <span class="stat-label">Monitoring</span>
            </div>
          </div>
        </div>

        <!-- Employee Trust -->
        <div class="benefit-card">
          <div class="benefit-icon trust-icon">
            <font-awesome-icon :icon="['fas', 'handshake']" />
          </div>
          <h3 class="benefit-title">Employee Trust</h3>
          <p class="benefit-description">
            Build stronger employee relationships and trust by ensuring all
            labor rights are protected and statutory benefits are provided
            according to UAE law.
          </p>
          <div class="benefit-stats">
            <div class="stat">
              <span class="stat-number">95%</span>
              <span class="stat-label">Employee Satisfaction</span>
            </div>
            <div class="stat">
              <span class="stat-number">Low</span>
              <span class="stat-label">Turnover</span>
            </div>
          </div>
        </div>

        <!-- Business Reputation -->
        <div class="benefit-card">
          <div class="benefit-icon reputation-icon">
            <font-awesome-icon :icon="['fas', 'star']" />
          </div>
          <h3 class="benefit-title">Business Reputation</h3>
          <p class="benefit-description">
            Maintain and enhance your company's reputation as a compliant and
            ethical employer, attracting top talent and business partnerships in
            the UAE market.
          </p>
          <div class="benefit-stats">
            <div class="stat">
              <span class="stat-number">Strong</span>
              <span class="stat-label">Reputation</span>
            </div>
            <div class="stat">
              <span class="stat-number">Top</span>
              <span class="stat-label">Talent Attraction</span>
            </div>
          </div>
        </div>

        <!-- Operational Efficiency -->
        <div class="benefit-card">
          <div class="benefit-icon efficiency-icon">
            <font-awesome-icon :icon="['fas', 'cogs']" />
          </div>
          <h3 class="benefit-title">Operational Efficiency</h3>
          <p class="benefit-description">
            Streamline HR processes with automated compliance monitoring,
            reporting, and document management, allowing your team to focus on
            strategic initiatives.
          </p>
          <div class="benefit-stats">
            <div class="stat">
              <span class="stat-number">60%</span>
              <span class="stat-label">Time Savings</span>
            </div>
            <div class="stat">
              <span class="stat-number">Auto</span>
              <span class="stat-label">Processes</span>
            </div>
          </div>
        </div>

        <!-- Audit Readiness -->
        <div class="benefit-card">
          <div class="benefit-icon audit-icon">
            <font-awesome-icon :icon="['fas', 'clipboard-check']" />
          </div>
          <h3 class="benefit-title">Audit Readiness</h3>
          <p class="benefit-description">
            Stay always prepared for government audits and inspections with
            complete documentation, audit trails, and compliance reports readily
            available.
          </p>
          <div class="benefit-stats">
            <div class="stat">
              <span class="stat-number">Always</span>
              <span class="stat-label">Audit Ready</span>
            </div>
            <div class="stat">
              <span class="stat-number">Complete</span>
              <span class="stat-label">Documentation</span>
            </div>
          </div>
        </div>
      </div>

      <!-- ROI Section -->
      <div
        class="roi-section bg-white rounded-3xl p-12 border border-purple-100"
      >
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            Return on Investment
          </h3>
          <p class="text-xl text-gray-600 max-w-2xl mx-auto">
            Calculate the financial impact of implementing comprehensive
            statutory compliance management
          </p>
        </div>

        <div class="roi-metrics grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="roi-metric">
            <div class="roi-icon">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <div class="roi-number">300%</div>
            <div class="roi-label">Average ROI</div>
          </div>
          <div class="roi-metric">
            <div class="roi-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <div class="roi-number">3 Months</div>
            <div class="roi-label">Payback Period</div>
          </div>
          <div class="roi-metric">
            <div class="roi-icon">
              <font-awesome-icon :icon="['fas', 'money-bill-wave']" />
            </div>
            <div class="roi-number">AED 50K+</div>
            <div class="roi-label">Annual Savings</div>
          </div>
          <div class="roi-metric">
            <div class="roi-icon">
              <font-awesome-icon :icon="['fas', 'shield-alt']" />
            </div>
            <div class="roi-number">Zero</div>
            <div class="roi-label">Compliance Risks</div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'ComplianceBenefits',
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
  @apply p-8 bg-white rounded-3xl border transition-all duration-300 hover:shadow-lg text-center;
  border-color: rgba(139, 92, 246, 0.1);
}

.benefit-card:hover {
  transform: translateY(-4px);
  border-color: rgba(139, 92, 246, 0.2);
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.1);
}

.benefit-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-6;
}

.risk-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.cost-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.trust-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.reputation-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.efficiency-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.audit-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.benefit-title {
  @apply text-2xl font-bold text-gray-800 mb-4;
  font-family: 'Rubik', sans-serif;
}

.benefit-description {
  @apply text-gray-600 leading-relaxed mb-6;
  font-family: 'Asap', sans-serif;
}

.benefit-stats {
  @apply flex justify-center space-x-6;
}

.stat {
  @apply text-center;
}

.stat-number {
  @apply block text-2xl font-bold text-gray-800;
  font-family: 'Rubik', sans-serif;
}

.stat-label {
  @apply text-sm text-gray-600;
  font-family: 'Asap', sans-serif;
}

/* ROI Section */
.roi-section {
  box-shadow: 0 10px 30px rgba(139, 92, 246, 0.1);
}

.roi-metric {
  @apply text-center;
}

.roi-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-xl mx-auto mb-4;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
}

.roi-number {
  @apply text-3xl font-bold text-gray-800 mb-2;
  font-family: 'Rubik', sans-serif;
}

.roi-label {
  @apply text-gray-600;
  font-family: 'Asap', sans-serif;
}

/* Typography matching home page */
h2,
h3 {
  font-family: 'Rubik', sans-serif;
}

p,
span {
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .benefits-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }

  .roi-metrics {
    @apply grid-cols-2 gap-6;
  }
}

@media (max-width: 768px) {
  .benefits-grid {
    @apply grid-cols-1;
  }

  .benefit-card {
    @apply p-6;
  }

  .roi-section {
    @apply p-8;
  }

  .roi-metrics {
    @apply grid-cols-1 gap-6;
  }

  .benefit-stats {
    @apply flex-col space-x-0 space-y-3;
  }
}
</style>
