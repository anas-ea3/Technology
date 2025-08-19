<template>
  <div class="customers-industry-section py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="section-header text-center mb-12">
        <h2 class="section-title text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Trusted Across Industries
        </h2>
        <p class="section-description text-gray-600 max-w-2xl mx-auto text-lg">
          From startups to enterprises, RadixHR serves diverse industries with tailored HR solutions
        </p>
      </div>

      <!-- Industry Cards -->
      <div class="industry-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <!-- Information Technology -->
        <div class="industry-card">
          <div class="industry-icon tech">
            <font-awesome-icon :icon="['fas', 'laptop-code']" />
          </div>
          <h3 class="industry-name">Information Technology</h3>
          <div class="industry-stats">
            <div class="stat-item">
              <span class="stat-number">250+</span>
              <span class="stat-label">Companies</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">15K+</span>
              <span class="stat-label">Employees</span>
            </div>
          </div>
          <div class="industry-features">
            <ul>
              <li>Remote workforce management</li>
              <li>Scalable team solutions</li>
              <li>Tech talent retention</li>
            </ul>
          </div>
        </div>

        <!-- Manufacturing -->
        <div class="industry-card">
          <div class="industry-icon manufacturing">
            <font-awesome-icon :icon="['fas', 'industry']" />
          </div>
          <h3 class="industry-name">Manufacturing</h3>
          <div class="industry-stats">
            <div class="stat-item">
              <span class="stat-number">120+</span>
              <span class="stat-label">Companies</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">8K+</span>
              <span class="stat-label">Employees</span>
            </div>
          </div>
          <div class="industry-features">
            <ul>
              <li>Shift management</li>
              <li>Safety compliance</li>
              <li>Production tracking</li>
            </ul>
          </div>
        </div>

        <!-- Healthcare -->
        <div class="industry-card">
          <div class="industry-icon healthcare">
            <font-awesome-icon :icon="['fas', 'heart']" />
          </div>
          <h3 class="industry-name">Healthcare</h3>
          <div class="industry-stats">
            <div class="stat-item">
              <span class="stat-number">80+</span>
              <span class="stat-label">Companies</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">5K+</span>
              <span class="stat-label">Employees</span>
            </div>
          </div>
          <div class="industry-features">
            <ul>
              <li>Staff scheduling</li>
              <li>Certification tracking</li>
              <li>Regulatory compliance</li>
            </ul>
          </div>
        </div>

        <!-- Education -->
        <div class="industry-card">
          <div class="industry-icon education">
            <font-awesome-icon :icon="['fas', 'graduation-cap']" />
          </div>
          <h3 class="industry-name">Education</h3>
          <div class="industry-stats">
            <div class="stat-item">
              <span class="stat-number">65+</span>
              <span class="stat-label">Institutions</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">4K+</span>
              <span class="stat-label">Faculty</span>
            </div>
          </div>
          <div class="industry-features">
            <ul>
              <li>Faculty management</li>
              <li>Academic compliance</li>
              <li>Student worker programs</li>
            </ul>
          </div>
        </div>

        <!-- Retail & E-commerce -->
        <div class="industry-card">
          <div class="industry-icon retail">
            <font-awesome-icon :icon="['fas', 'cart-shopping']" />
          </div>
          <h3 class="industry-name">Retail & E-commerce</h3>
          <div class="industry-stats">
            <div class="stat-item">
              <span class="stat-number">90+</span>
              <span class="stat-label">Brands</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">6K+</span>
              <span class="stat-label">Employees</span>
            </div>
          </div>
          <div class="industry-features">
            <ul>
              <li>Multi-location management</li>
              <li>Seasonal workforce</li>
              <li>Performance incentives</li>
            </ul>
          </div>
        </div>

        <!-- Financial Services -->
        <div class="industry-card">
          <div class="industry-icon finance">
            <font-awesome-icon :icon="['fas', 'chart-line']" />
          </div>
          <h3 class="industry-name">Financial Services</h3>
          <div class="industry-stats">
            <div class="stat-item">
              <span class="stat-number">45+</span>
              <span class="stat-label">Firms</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">3K+</span>
              <span class="stat-label">Employees</span>
            </div>
          </div>
          <div class="industry-features">
            <ul>
              <li>Regulatory compliance</li>
              <li>Risk management</li>
              <li>Performance tracking</li>
            </ul>
          </div>
        </div>

        <!-- Construction -->
        <div class="industry-card">
          <div class="industry-icon construction">
            <font-awesome-icon :icon="['fas', 'helmet-safety']" />
          </div>
          <h3 class="industry-name">Construction</h3>
          <div class="industry-stats">
            <div class="stat-item">
              <span class="stat-number">75+</span>
              <span class="stat-label">Companies</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">7K+</span>
              <span class="stat-label">Workers</span>
            </div>
          </div>
          <div class="industry-features">
            <ul>
              <li>Project-based teams</li>
              <li>Safety protocols</li>
              <li>Equipment tracking</li>
            </ul>
          </div>
        </div>

        <!-- Non-Profit -->
        <div class="industry-card">
          <div class="industry-icon nonprofit">
            <font-awesome-icon :icon="['fas', 'heart']" />
          </div>
          <h3 class="industry-name">Non-Profit</h3>
          <div class="industry-stats">
            <div class="stat-item">
              <span class="stat-number">35+</span>
              <span class="stat-label">Organizations</span>
            </div>
            <div class="stat-item">
              <span class="stat-number">2K+</span>
              <span class="stat-label">Staff</span>
            </div>
          </div>
          <div class="industry-features">
            <ul>
              <li>Volunteer management</li>
              <li>Grant compliance</li>
              <li>Impact tracking</li>
            </ul>
          </div>
        </div>
      </div>

      <!-- Industry Summary -->
      <div class="industry-summary mt-16 text-center">
        <div class="summary-stats grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          <div class="summary-stat-item">
            <div class="summary-number">760+</div>
            <div class="summary-label">Total Companies</div>
            <div class="summary-description">Across all industries</div>
          </div>
          <div class="summary-stat-item">
            <div class="summary-number">50K+</div>
            <div class="summary-label">Employees Managed</div>
            <div class="summary-description">Daily active users</div>
          </div>
          <div class="summary-stat-item">
            <div class="summary-number">8</div>
            <div class="summary-label">Key Industries</div>
            <div class="summary-description">Specialized solutions</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CustomersIndustry',
})
</script>

<style lang="postcss" scoped>
/* Section Header */
.section-header {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

/* Industry Grid */
.industry-grid {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.2s;
}

.industry-card {
  @apply bg-white p-6 rounded-xl shadow-lg border border-gray-100 transition-all duration-300 hover:shadow-xl;
  opacity: 0;
  transform: translateY(20px);
  animation: slideInUp 0.6s ease-out forwards;
}

.industry-card:nth-child(1) { animation-delay: 0.1s; }
.industry-card:nth-child(2) { animation-delay: 0.2s; }
.industry-card:nth-child(3) { animation-delay: 0.3s; }
.industry-card:nth-child(4) { animation-delay: 0.4s; }
.industry-card:nth-child(5) { animation-delay: 0.5s; }
.industry-card:nth-child(6) { animation-delay: 0.6s; }
.industry-card:nth-child(7) { animation-delay: 0.7s; }
.industry-card:nth-child(8) { animation-delay: 0.8s; }

.industry-card:hover {
  transform: translateY(-5px);
}

.industry-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
}

.industry-icon.tech {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.industry-icon.manufacturing {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.industry-icon.healthcare {
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
}

.industry-icon.education {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.industry-icon.retail {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.industry-icon.finance {
  background: linear-gradient(135deg, #06b6d4, #0891b2) !important;
}

.industry-icon.construction {
  background: linear-gradient(135deg, #f97316, #ea580c) !important;
}

.industry-icon.nonprofit {
  background: linear-gradient(135deg, #ec4899, #db2777) !important;
}

.industry-name {
  @apply text-xl font-semibold text-gray-800 mb-4 text-center;
}

.industry-stats {
  @apply flex justify-between mb-4 py-3 border-t border-b border-gray-100;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply block text-lg font-bold;
  color: #703a95;
}

.stat-label {
  @apply block text-sm text-gray-600 mt-1;
}

.industry-features ul {
  @apply space-y-2;
}

.industry-features li {
  @apply text-sm text-gray-700 flex items-center;
}

.industry-features li::before {
  content: '✓';
  @apply text-green-500 font-bold mr-2;
}

/* Industry Summary */
.industry-summary {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1s;
}

.summary-stats {
  @apply bg-gray-50 rounded-2xl p-8;
}

.summary-stat-item {
  @apply text-center;
}

.summary-number {
  @apply text-4xl font-bold mb-2;
  color: #703a95;
}

.summary-label {
  @apply text-lg font-semibold text-gray-800 mb-1;
}

.summary-description {
  @apply text-sm text-gray-600;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .industry-grid {
    @apply grid-cols-1 gap-4;
  }

  .industry-card {
    @apply p-4;
  }

  .industry-icon {
    @apply w-12 h-12 text-xl;
  }

  .industry-name {
    @apply text-lg;
  }

  .industry-stats {
    @apply flex-col space-y-2;
  }

  .stat-item {
    @apply flex justify-between items-center;
  }

  .summary-stats {
    @apply grid-cols-1 gap-6 p-6;
  }

  .summary-number {
    @apply text-3xl;
  }

  .section-title {
    @apply text-2xl lg:text-3xl;
  }
}
</style>