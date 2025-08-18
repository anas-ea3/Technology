<template>
  <div class="customers-showcase-section py-16 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="section-header text-center mb-12">
        <h2 class="section-title text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Featured Client Success Stories
        </h2>
        <p class="section-description text-gray-600 max-w-2xl mx-auto text-lg">
          Discover how leading organizations have transformed their HR operations with RadixHR
        </p>
      </div>

      <!-- Featured Clients -->
      <div class="featured-clients grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        <!-- Client 1 -->
        <div class="client-spotlight-card">
          <div class="client-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Global Tech Solutions Office"
              class="client-image"
            />
          </div>
          <div class="client-content">
            <div class="client-logo-wrapper mb-4">
              <div class="client-logo-placeholder">
                <span class="text-2xl font-bold text-white">GTS</span>
              </div>
            </div>
            <h3 class="client-name text-xl font-semibold text-gray-800 mb-2">
              Global Tech Solutions
            </h3>
            <div class="client-meta text-sm text-gray-600 mb-4">
              <span class="industry-tag">Information Technology</span>
              <span class="separator">•</span>
              <span class="company-size">1,200+ Employees</span>
            </div>
            <p class="client-quote text-gray-700 mb-4">
              "RadixHR transformed our HR operations completely. We reduced processing time by 70% and achieved 100% compliance with UAE labor laws within just 3 months."
            </p>
            <div class="client-achievements">
              <div class="achievement-item">
                <span class="achievement-metric">70%</span>
                <span class="achievement-label">Time Reduction</span>
              </div>
              <div class="achievement-item">
                <span class="achievement-metric">100%</span>
                <span class="achievement-label">Compliance</span>
              </div>
            </div>
            <div class="client-representative">
              <span class="rep-name font-medium">Sarah Al-Mansouri</span>
              <span class="rep-title text-gray-600">HR Director</span>
            </div>
          </div>
        </div>

        <!-- Client 2 -->
        <div class="client-spotlight-card">
          <div class="client-image-wrapper">
            <img
              src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
              alt="Emirates Manufacturing Office"
              class="client-image"
            />
          </div>
          <div class="client-content">
            <div class="client-logo-wrapper mb-4">
              <div class="client-logo-placeholder manufacturing">
                <span class="text-2xl font-bold text-white">EMC</span>
              </div>
            </div>
            <h3 class="client-name text-xl font-semibold text-gray-800 mb-2">
              Emirates Manufacturing Co.
            </h3>
            <div class="client-meta text-sm text-gray-600 mb-4">
              <span class="industry-tag">Manufacturing</span>
              <span class="separator">•</span>
              <span class="company-size">800+ Employees</span>
            </div>
            <p class="client-quote text-gray-700 mb-4">
              "The automated payroll system saved us countless hours each month. Employee satisfaction increased by 45% after implementing the self-service portal."
            </p>
            <div class="client-achievements">
              <div class="achievement-item">
                <span class="achievement-metric">45%</span>
                <span class="achievement-label">Satisfaction Boost</span>
              </div>
              <div class="achievement-item">
                <span class="achievement-metric">60h</span>
                <span class="achievement-label">Monthly Savings</span>
              </div>
            </div>
            <div class="client-representative">
              <span class="rep-name font-medium">Ahmed Al-Rashid</span>
              <span class="rep-title text-gray-600">Operations Manager</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Quick Success Highlights -->
      <div class="success-highlights">
        <h3 class="highlights-title text-2xl font-bold text-center text-gray-800 mb-8">
          More Success Stories
        </h3>
        <div class="highlights-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <!-- Highlight 1 -->
          <div class="highlight-card">
            <div class="highlight-icon">
              <font-awesome-icon :icon="['fas', 'building']" class="text-blue-600" />
            </div>
            <h4 class="highlight-company">Dubai Financial Services</h4>
            <p class="highlight-industry">Financial Services • 500 employees</p>
            <p class="highlight-result">Streamlined onboarding for 200+ new hires</p>
          </div>

          <!-- Highlight 2 -->
          <div class="highlight-card">
            <div class="highlight-icon">
              <font-awesome-icon :icon="['fas', 'hospital']" class="text-green-600" />
            </div>
            <h4 class="highlight-company">HealthCare Plus</h4>
            <p class="highlight-industry">Healthcare • 300 employees</p>
            <p class="highlight-result">Achieved 99.9% attendance accuracy</p>
          </div>

          <!-- Highlight 3 -->
          <div class="highlight-card">
            <div class="highlight-icon">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" class="text-purple-600" />
            </div>
            <h4 class="highlight-company">Education Excellence</h4>
            <p class="highlight-industry">Education • 400 employees</p>
            <p class="highlight-result">Reduced admin workload by 80%</p>
          </div>

          <!-- Highlight 4 -->
          <div class="highlight-card">
            <div class="highlight-icon">
              <font-awesome-icon :icon="['fas', 'shopping-cart']" class="text-orange-600" />
            </div>
            <h4 class="highlight-company">Retail Dynamics</h4>
            <p class="highlight-industry">Retail • 600 employees</p>
            <p class="highlight-result">Improved performance tracking by 65%</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CustomersShowcase',
})
</script>

<style lang="postcss" scoped>
/* Section Header */
.section-header {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

/* Featured Clients */
.featured-clients {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.2s;
}

.client-spotlight-card {
  @apply bg-white rounded-2xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl;
  border: 1px solid #f3f4f6;
}

.client-spotlight-card:hover {
  transform: translateY(-5px);
}

.client-image-wrapper {
  @apply relative h-48 overflow-hidden;
}

.client-image {
  @apply w-full h-full object-cover transition-transform duration-300;
}

.client-spotlight-card:hover .client-image {
  transform: scale(1.05);
}

.client-content {
  @apply p-6;
}

.client-logo-wrapper {
  @apply flex items-center;
}

.client-logo-placeholder {
  @apply w-16 h-16 rounded-full flex items-center justify-center;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.client-logo-placeholder.manufacturing {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.client-meta {
  @apply flex items-center space-x-2;
}

.industry-tag {
  @apply bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-xs font-medium;
}

.separator {
  @apply text-gray-400;
}

.client-quote {
  @apply text-base leading-relaxed italic;
}

.client-achievements {
  @apply flex space-x-6 mb-4 py-4 border-t border-gray-100;
}

.achievement-item {
  @apply text-center;
}

.achievement-metric {
  @apply block text-2xl font-bold text-blue-600;
}

.achievement-label {
  @apply block text-sm text-gray-600 mt-1;
}

.client-representative {
  @apply flex flex-col;
}

.rep-name {
  @apply text-gray-800;
}

.rep-title {
  @apply text-sm;
}

/* Success Highlights */
.success-highlights {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.4s;
}

.highlights-title {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.6s;
}

.highlights-grid {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.8s;
}

.highlight-card {
  @apply bg-white p-6 rounded-xl shadow-md text-center transition-all duration-300 hover:shadow-lg;
  border: 1px solid #f3f4f6;
}

.highlight-card:hover {
  transform: translateY(-3px);
}

.highlight-icon {
  @apply w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full;
  background: rgba(59, 130, 246, 0.1);
}

.highlight-company {
  @apply font-semibold text-gray-800 mb-2;
}

.highlight-industry {
  @apply text-sm text-gray-600 mb-3;
}

.highlight-result {
  @apply text-sm font-medium;
  color: #703a95;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .client-spotlight-card {
    @apply mx-auto max-w-md;
  }

  .client-achievements {
    @apply flex-col space-x-0 space-y-4;
  }

  .achievement-item {
    @apply flex justify-between items-center text-left;
  }

  .achievement-metric {
    @apply text-xl;
  }

  .highlights-grid {
    @apply grid-cols-1 gap-4;
  }

  .section-title {
    @apply text-2xl lg:text-3xl;
  }
}
</style>