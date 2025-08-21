<template>
  <div class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Key Findings 2024</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Our comprehensive analysis reveals critical insights into gender inclusivity across modern workplaces
        </p>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Statistic 1 -->
        <div class="stat-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
          <div class="stat-icon-wrapper mb-6">
            <div class="stat-icon-large"
                 style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;">
              <font-awesome-icon :icon="['fas', 'chart-line']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="stat-content">
            <div class="stat-number-large text-5xl font-bold text-gray-900 mb-2">73%</div>
            <div class="stat-label-large text-lg font-semibold text-gray-700 mb-3">Gender Pay Gap Reduced</div>
            <div class="stat-description text-sm text-gray-600">
              Organizations implementing comprehensive inclusivity programs saw significant improvements
            </div>
            <div class="progress-bar-container mt-4">
              <div class="progress-bar-background">
                <div class="progress-bar-fill" style="width: 73%; background: linear-gradient(90deg, #10b981 0%, #059669 100%) !important;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistic 2 -->
        <div class="stat-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
          <div class="stat-icon-wrapper mb-6">
            <div class="stat-icon-large"
                 style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;">
              <font-awesome-icon :icon="['fas', 'users']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="stat-content">
            <div class="stat-number-large text-5xl font-bold text-gray-900 mb-2">42%</div>
            <div class="stat-label-large text-lg font-semibold text-gray-700 mb-3">Leadership Diversity</div>
            <div class="stat-description text-sm text-gray-600">
              Women in senior leadership positions across surveyed organizations
            </div>
            <div class="progress-bar-container mt-4">
              <div class="progress-bar-background">
                <div class="progress-bar-fill" style="width: 42%; background: linear-gradient(90deg, #8b5cf6 0%, #7c3aed 100%) !important;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistic 3 -->
        <div class="stat-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
          <div class="stat-icon-wrapper mb-6">
            <div class="stat-icon-large"
                 style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;">
              <font-awesome-icon :icon="['fas', 'scale-balanced']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="stat-content">
            <div class="stat-number-large text-5xl font-bold text-gray-900 mb-2">89%</div>
            <div class="stat-label-large text-lg font-semibold text-gray-700 mb-3">Policy Implementation</div>
            <div class="stat-description text-sm text-gray-600">
              Companies with formal gender inclusivity policies in place
            </div>
            <div class="progress-bar-container mt-4">
              <div class="progress-bar-background">
                <div class="progress-bar-fill" style="width: 89%; background: linear-gradient(90deg, #f59e0b 0%, #d97706 100%) !important;"></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Statistic 4 -->
        <div class="stat-card group bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-xl transition-all duration-300">
          <div class="stat-icon-wrapper mb-6">
            <div class="stat-icon-large"
                 style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;">
              <font-awesome-icon :icon="['fas', 'trophy']" class="text-white text-2xl" />
            </div>
          </div>
          <div class="stat-content">
            <div class="stat-number-large text-5xl font-bold text-gray-900 mb-2">156%</div>
            <div class="stat-label-large text-lg font-semibold text-gray-700 mb-3">Performance Improvement</div>
            <div class="stat-description text-sm text-gray-600">
              Average productivity increase in inclusive workplace environments
            </div>
            <div class="progress-bar-container mt-4">
              <div class="progress-bar-background">
                <div class="progress-bar-fill" style="width: 100%; background: linear-gradient(90deg, #ef4444 0%, #dc2626 100%) !important;"></div>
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
  name: 'GenderReportKeyStatistics',
})
</script>

<style lang="postcss" scoped>
/* Stat Cards */
.stat-card {
  @apply transition-all duration-300;
}

.stat-card:hover {
  transform: translateY(-8px);
}

.stat-icon-wrapper {
  @apply text-center;
}

.stat-icon-large {
  @apply w-20 h-20 rounded-2xl flex items-center justify-center mx-auto;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
}

.stat-number-large {
  @apply transition-all duration-300;
}

.stat-card:hover .stat-number-large {
  transform: scale(1.1);
}

.progress-bar-container {
  @apply mt-4;
}

.progress-bar-background {
  @apply w-full h-2 bg-gray-200 rounded-full overflow-hidden;
}

.progress-bar-fill {
  @apply h-full rounded-full transition-all duration-1000 ease-out;
  animation: progressGrow 2s ease-out forwards;
  width: 0;
}

@keyframes progressGrow {
  to {
    width: var(--progress-width, 0%);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .stat-card {
    text-align: center;
  }
}
</style>