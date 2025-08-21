<template>
  <div class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Data Insights</h2>
        <p class="text-xl text-gray-600">Visual representation of key gender inclusivity metrics</p>
      </div>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <!-- Infographic Section -->
        <div class="infographic-container">
          <div class="infographic-card">
            <h3 class="text-2xl font-bold text-gray-900 mb-8 text-center">Workplace Diversity Impact</h3>
            <div class="infographic-content">
              <div class="infographic-item">
                <div class="infographic-icon"
                     style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'trending-up']" class="text-white" />
                </div>
                <div class="infographic-data">
                  <div class="infographic-number">21%</div>
                  <div class="infographic-label">Higher Profitability</div>
                </div>
              </div>
              
              <div class="infographic-item">
                <div class="infographic-icon"
                     style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'lightbulb']" class="text-white" />
                </div>
                <div class="infographic-data">
                  <div class="infographic-number">35%</div>
                  <div class="infographic-label">More Innovation</div>
                </div>
              </div>
              
              <div class="infographic-item">
                <div class="infographic-icon"
                     style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;">
                  <font-awesome-icon :icon="['fas', 'heart']" class="text-white" />
                </div>
                <div class="infographic-data">
                  <div class="infographic-number">43%</div>
                  <div class="infographic-label">Better Engagement</div>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- Progress Indicators -->
        <div class="progress-indicators-container">
          <div class="progress-indicators-card">
            <h3 class="text-2xl font-bold text-gray-900 mb-8 text-center">Implementation Progress</h3>
            <div class="progress-indicators-content">
              <div class="progress-indicator-item">
                <div class="progress-indicator-header">
                  <span class="progress-indicator-label">Mentorship Programs</span>
                  <span class="progress-indicator-value">78%</span>
                </div>
                <div class="progress-indicator-bar">
                  <div class="progress-indicator-fill" style="width: 78%; background: linear-gradient(90deg, #10b981 0%, #059669 100%) !important;"></div>
                </div>
              </div>
              
              <div class="progress-indicator-item">
                <div class="progress-indicator-header">
                  <span class="progress-indicator-label">Flexible Work Policies</span>
                  <span class="progress-indicator-value">85%</span>
                </div>
                <div class="progress-indicator-bar">
                  <div class="progress-indicator-fill" style="width: 85%; background: linear-gradient(90deg, #8b5cf6 0%, #7c3aed 100%) !important;"></div>
                </div>
              </div>
              
              <div class="progress-indicator-item">
                <div class="progress-indicator-header">
                  <span class="progress-indicator-label">Bias Training</span>
                  <span class="progress-indicator-value">67%</span>
                </div>
                <div class="progress-indicator-bar">
                  <div class="progress-indicator-fill" style="width: 67%; background: linear-gradient(90deg, #f59e0b 0%, #d97706 100%) !important;"></div>
                </div>
              </div>
              
              <div class="progress-indicator-item">
                <div class="progress-indicator-header">
                  <span class="progress-indicator-label">Parental Leave Enhancement</span>
                  <span class="progress-indicator-value">52%</span>
                </div>
                <div class="progress-indicator-bar">
                  <div class="progress-indicator-fill" style="width: 52%; background: linear-gradient(90deg, #ef4444 0%, #dc2626 100%) !important;"></div>
                </div>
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
  name: 'GenderReportVisualData',
})
</script>

<style lang="postcss" scoped>
/* Infographic */
.infographic-container, .progress-indicators-container {
  @apply w-full;
}

.infographic-card, .progress-indicators-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200 shadow-lg h-full;
}

.infographic-content {
  @apply space-y-8;
}

.infographic-item {
  @apply flex items-center;
}

.infographic-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center mr-6;
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.15);
}

.infographic-data {
  @apply flex-1;
}

.infographic-number {
  @apply text-4xl font-bold text-gray-900;
}

.infographic-label {
  @apply text-lg text-gray-600;
}

/* Progress Indicators */
.progress-indicators-content {
  @apply space-y-6;
}

.progress-indicator-item {
  @apply space-y-2;
}

.progress-indicator-header {
  @apply flex justify-between items-center;
}

.progress-indicator-label {
  @apply font-medium text-gray-700;
}

.progress-indicator-value {
  @apply font-bold text-gray-900;
}

.progress-indicator-bar {
  @apply w-full h-3 bg-gray-200 rounded-full overflow-hidden;
}

.progress-indicator-fill {
  @apply h-full rounded-full transition-all duration-1000 ease-out;
  animation: progressIndicatorGrow 2s ease-out forwards;
  width: 0;
}

@keyframes progressIndicatorGrow {
  to {
    width: var(--progress-width, 0%);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .infographic-item {
    flex-direction: column;
    text-align: center;
  }

  .infographic-icon {
    margin-right: 0;
    margin-bottom: 1rem;
  }
}
</style>