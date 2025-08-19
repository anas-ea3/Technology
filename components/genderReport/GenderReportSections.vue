<template>
  <div class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Report Sections</h2>
        <p class="text-xl text-gray-600">Explore detailed findings across key areas of gender inclusivity</p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <a href="#demographics" class="section-nav-card group">
          <div class="section-nav-content">
            <div class="section-icon"
                 style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%) !important;">
              <font-awesome-icon :icon="['fas', 'chart-pie']" class="text-white text-xl" />
            </div>
            <h3 class="section-title">Demographics</h3>
            <p class="section-description">Workforce composition and representation analysis</p>
            <div class="section-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </a>
        
        <a href="#pay-equity" class="section-nav-card group">
          <div class="section-nav-content">
            <div class="section-icon"
                 style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;">
              <font-awesome-icon :icon="['fas', 'dollar-sign']" class="text-white text-xl" />
            </div>
            <h3 class="section-title">Pay Equity</h3>
            <p class="section-description">Compensation analysis and gap identification</p>
            <div class="section-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </a>
        
        <a href="#leadership" class="section-nav-card group">
          <div class="section-nav-content">
            <div class="section-icon"
                 style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;">
              <font-awesome-icon :icon="['fas', 'crown']" class="text-white text-xl" />
            </div>
            <h3 class="section-title">Leadership</h3>
            <p class="section-description">Executive diversity and advancement patterns</p>
            <div class="section-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </a>
        
        <a href="#practices" class="section-nav-card group">
          <div class="section-nav-content">
            <div class="section-icon"
                 style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;">
              <font-awesome-icon :icon="['fas', 'shield']" class="text-white text-xl" />
            </div>
            <h3 class="section-title">Practices</h3>
            <p class="section-description">Implementation strategies and best practices</p>
            <div class="section-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="group-hover:translate-x-1 transition-transform" />
            </div>
          </div>
        </a>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GenderReportSections',
})
</script>

<style lang="postcss" scoped>
/* Section Navigation Cards */
.section-nav-card {
  @apply block bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2;
  text-decoration: none;
}

.section-nav-content {
  @apply text-center;
}

.section-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.section-title {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.section-description {
  @apply text-gray-600 mb-4;
}

.section-arrow {
  @apply text-purple-600;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .section-nav-card {
    padding: 1rem;
  }
}
</style>