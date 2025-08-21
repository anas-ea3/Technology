<template>
  <div class="customers-logos-section py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="section-header text-center mb-12">
        <h2 class="section-title text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          Companies That Trust RadixHR
        </h2>
        <p class="section-description text-gray-600 max-w-2xl mx-auto text-lg">
          Join thousands of organizations worldwide who rely on RadixHR for their HR operations
        </p>
      </div>

      <!-- Client Logos Grid -->
      <div class="logos-grid">
        <!-- Row 1 -->
        <div class="logo-row">
          <div
            class="client-logo-item"
            v-for="(logo, index) in logoRow1"
            :key="`row1-${index}`"
            :style="{ animationDelay: index * 0.1 + 's' }"
          >
            <div class="logo-placeholder" :class="logo.class">
              <span class="logo-text">{{ logo.text }}</span>
            </div>
            <div class="company-name">{{ logo.name }}</div>
          </div>
        </div>

        <!-- Row 2 -->
        <div class="logo-row">
          <div
            class="client-logo-item"
            v-for="(logo, index) in logoRow2"
            :key="`row2-${index}`"
            :style="{ animationDelay: (index + 5) * 0.1 + 's' }"
          >
            <div class="logo-placeholder" :class="logo.class">
              <span class="logo-text">{{ logo.text }}</span>
            </div>
            <div class="company-name">{{ logo.name }}</div>
          </div>
        </div>

        <!-- Row 3 -->
        <div class="logo-row">
          <div
            class="client-logo-item"
            v-for="(logo, index) in logoRow3"
            :key="`row3-${index}`"
            :style="{ animationDelay: (index + 10) * 0.1 + 's' }"
          >
            <div class="logo-placeholder" :class="logo.class">
              <span class="logo-text">{{ logo.text }}</span>
            </div>
            <div class="company-name">{{ logo.name }}</div>
          </div>
        </div>

        <!-- Row 4 -->
        <div class="logo-row">
          <div
            class="client-logo-item"
            v-for="(logo, index) in logoRow4"
            :key="`row4-${index}`"
            :style="{ animationDelay: (index + 15) * 0.1 + 's' }"
          >
            <div class="logo-placeholder" :class="logo.class">
              <span class="logo-text">{{ logo.text }}</span>
            </div>
            <div class="company-name">{{ logo.name }}</div>
          </div>
        </div>

        <!-- Row 5 -->
        <div class="logo-row">
          <div
            class="client-logo-item"
            v-for="(logo, index) in logoRow5"
            :key="`row5-${index}`"
            :style="{ animationDelay: (index + 20) * 0.1 + 's' }"
          >
            <div class="logo-placeholder" :class="logo.class">
              <span class="logo-text">{{ logo.text }}</span>
            </div>
            <div class="company-name">{{ logo.name }}</div>
          </div>
        </div>

        <!-- Row 6 -->
        <div class="logo-row">
          <div
            class="client-logo-item"
            v-for="(logo, index) in logoRow6"
            :key="`row6-${index}`"
            :style="{ animationDelay: (index + 25) * 0.1 + 's' }"
          >
            <div class="logo-placeholder" :class="logo.class">
              <span class="logo-text">{{ logo.text }}</span>
            </div>
            <div class="company-name">{{ logo.name }}</div>
          </div>
        </div>
      </div>

      <!-- Logo Stats Summary -->
      <div class="logo-stats mt-16">
        <div class="stats-container grid grid-cols-1 md:grid-cols-4 gap-8 max-w-4xl mx-auto text-center">
          <div class="stat-item">
            <div class="stat-number">1000+</div>
            <div class="stat-label">Active Customers</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">50+</div>
            <div class="stat-label">Industries Served</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">25+</div>
            <div class="stat-label">Countries</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">99.9%</div>
            <div class="stat-label">Uptime</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CustomersLogos',
  data() {
    return {
      logoRow1: [
        { text: 'TechVision', name: 'TechVision Solutions', class: 'tech' },
        { text: 'EMC', name: 'Emirates Manufacturing', class: 'manufacturing' },
        { text: 'MHG', name: 'Medical Health Group', class: 'healthcare' },
        { text: 'EAU', name: 'Emirates American University', class: 'education' },
        { text: 'GRG', name: 'Gulf Retail Group', class: 'retail' },
      ],
      logoRow2: [
        { text: 'DIF', name: 'Dubai Investment Fund', class: 'finance' },
        { text: 'UBC', name: 'United Building Contractors', class: 'construction' },
        { text: 'ECF', name: 'Emirates Community Foundation', class: 'nonprofit' },
        { text: 'ISG', name: 'Innovation Software Group', class: 'tech' },
        { text: 'AMS', name: 'Advanced Manufacturing Solutions', class: 'manufacturing' },
      ],
      logoRow3: [
        { text: 'DHC', name: 'Dubai Healthcare Center', class: 'healthcare' },
        { text: 'MIU', name: 'Modern International University', class: 'education' },
        { text: 'URM', name: 'Urban Retail Markets', class: 'retail' },
        { text: 'GFC', name: 'Gulf Finance Corporation', class: 'finance' },
        { text: 'PBC', name: 'Premier Building Company', class: 'construction' },
      ],
      logoRow4: [
        { text: 'CHF', name: 'Community Help Foundation', class: 'nonprofit' },
        { text: 'DTS', name: 'Digital Tech Solutions', class: 'tech' },
        { text: 'IMC', name: 'Industrial Manufacturing Corp', class: 'manufacturing' },
        { text: 'NMC', name: 'National Medical Center', class: 'healthcare' },
        { text: 'AIU', name: 'American International University', class: 'education' },
      ],
      logoRow5: [
        { text: 'MRE', name: 'Metro Retail Enterprises', class: 'retail' },
        { text: 'EIB', name: 'Emirates Investment Bank', class: 'finance' },
        { text: 'SCC', name: 'Skyline Construction Company', class: 'construction' },
        { text: 'WCF', name: 'Welfare Community Foundation', class: 'nonprofit' },
        { text: 'CTS', name: 'Cloud Technology Systems', class: 'tech' },
      ],
      logoRow6: [
        { text: 'PMI', name: 'Precision Manufacturing Industries', class: 'manufacturing' },
        { text: 'FMC', name: 'Family Medical Clinic', class: 'healthcare' },
        { text: 'GUC', name: 'Global University Campus', class: 'education' },
        { text: 'LRG', name: 'Luxury Retail Group', class: 'retail' },
        { text: 'NBC', name: 'National Banking Corporation', class: 'finance' },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
/* Section Header */
.section-header {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

/* Logos Grid */
.logos-grid {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.2s;
}

.logo-row {
  @apply flex items-center justify-center flex-wrap gap-8 lg:gap-12 mb-8;
}

.client-logo-item {
  @apply flex flex-col items-center text-center;
  opacity: 0;
  transform: scale(0.8);
  animation: logoFadeIn 0.6s ease-out forwards;
  min-width: 120px;
}

.logo-placeholder {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-lg font-bold mb-3 transition-all duration-300;
  opacity: 0.8;
}

.logo-placeholder:hover {
  opacity: 1;
  transform: scale(1.1);
}

.logo-placeholder.tech {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.logo-placeholder.manufacturing {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.logo-placeholder.healthcare {
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
}

.logo-placeholder.education {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.logo-placeholder.retail {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.logo-placeholder.finance {
  background: linear-gradient(135deg, #06b6d4, #0891b2) !important;
}

.logo-placeholder.construction {
  background: linear-gradient(135deg, #f97316, #ea580c) !important;
}

.logo-placeholder.nonprofit {
  background: linear-gradient(135deg, #ec4899, #db2777) !important;
}

.logo-text {
  @apply text-sm font-bold;
}

.company-name {
  @apply text-sm text-gray-600 font-medium transition-colors duration-300;
}

.client-logo-item:hover .company-name {
  color: #703a95;
}

/* Logo Stats */
.logo-stats {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1s;
}

.stats-container {
  @apply bg-gray-50 rounded-2xl p-8;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply text-3xl font-bold mb-2;
  color: #703a95;
}

.stat-label {
  @apply text-sm font-medium text-gray-600;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes logoFadeIn {
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .logo-row {
    @apply gap-6 mb-6;
  }

  .client-logo-item {
    min-width: 100px;
  }

  .logo-placeholder {
    @apply w-12 h-12 text-sm;
  }

  .company-name {
    @apply text-xs;
  }

  .stats-container {
    @apply grid-cols-2 gap-6 p-6;
  }

  .stat-number {
    @apply text-2xl;
  }

  .section-title {
    @apply text-2xl lg:text-3xl;
  }
}

@media screen and (max-width: 480px) {
  .logo-row {
    @apply gap-4;
  }

  .client-logo-item {
    min-width: 80px;
  }

  .logo-placeholder {
    @apply w-10 h-10 text-xs;
  }

  .stats-container {
    @apply grid-cols-1 gap-4;
  }
}
</style>