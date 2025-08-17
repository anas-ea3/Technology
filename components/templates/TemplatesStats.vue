<template>
  <div class="stats-section py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="stats-container">
        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'file-alt']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.totalTemplates }}+</div>
            <div class="stat-label">Total Templates</div>
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'download']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.downloadsThisMonth }}+</div>
            <div class="stat-label">Downloads This Month</div>
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'building']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.companiesUsing }}+</div>
            <div class="stat-label">Companies Using</div>
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'thumbs-up']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.satisfaction }}%</div>
            <div class="stat-label">User Satisfaction</div>
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'clock']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.timeSaved }}%</div>
            <div class="stat-label">Time Saved</div>
          </div>
        </div>
      </div>

      <!-- Progress Visualization -->
      <div class="stats-visualization mt-12">
        <h3 class="visualization-title">Template Usage Analytics</h3>
        <div class="usage-chart">
          <div class="chart-bars">
            <div class="chart-bar recruitment" :style="{ height: usageData.recruitment + '%' }">
              <div class="bar-label">Recruitment</div>
              <div class="bar-value">{{ usageData.recruitment }}%</div>
            </div>
            <div class="chart-bar management" :style="{ height: usageData.management + '%' }">
              <div class="bar-label">Management</div>
              <div class="bar-value">{{ usageData.management }}%</div>
            </div>
            <div class="chart-bar payroll" :style="{ height: usageData.payroll + '%' }">
              <div class="bar-label">Payroll</div>
              <div class="bar-value">{{ usageData.payroll }}%</div>
            </div>
            <div class="chart-bar compliance" :style="{ height: usageData.compliance + '%' }">
              <div class="bar-label">Compliance</div>
              <div class="bar-value">{{ usageData.compliance }}%</div>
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
  name: 'TemplatesStats',
  data() {
    return {
      globalStats: {
        totalTemplates: 150,
        downloadsThisMonth: 8500,
        companiesUsing: 500,
        satisfaction: 96,
        timeSaved: 75
      },
      
      usageData: {
        recruitment: 85,
        management: 72,
        payroll: 68,
        compliance: 79
      }
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Stats Section */
.stats-container {
  @apply flex flex-wrap items-center justify-center gap-8 lg:gap-16;
}

.stat-item {
  @apply flex items-center space-x-4;
}

.stat-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
}

.stat-content {
  @apply text-center lg:text-left;
}

.stat-number {
  @apply text-3xl font-bold text-gray-800;
}

.stat-label {
  @apply text-sm text-gray-600;
}

/* Stats Visualization */
.stats-visualization {
  @apply bg-gray-50 rounded-2xl p-8;
}

.visualization-title {
  @apply text-2xl font-bold text-gray-800 mb-6 text-center;
}

.usage-chart {
  @apply max-w-2xl mx-auto;
}

.chart-bars {
  @apply flex items-end justify-center space-x-6 h-64;
}

.chart-bar {
  @apply w-16 rounded-t-lg transition-all duration-1000 relative;
  min-height: 20px;
}

.chart-bar.recruitment {
  background: linear-gradient(to top, #10b981, #34d399);
}

.chart-bar.management {
  background: linear-gradient(to top, #3b82f6, #60a5fa);
}

.chart-bar.payroll {
  background: linear-gradient(to top, #f59e0b, #fbbf24);
}

.chart-bar.compliance {
  background: linear-gradient(to top, #8b5cf6, #a78bfa);
}

.bar-label {
  @apply absolute -bottom-8 left-1/2 transform -translate-x-1/2;
  @apply text-sm text-gray-600 whitespace-nowrap;
}

.bar-value {
  @apply absolute -top-8 left-1/2 transform -translate-x-1/2;
  @apply text-sm font-bold text-gray-800;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .stats-container {
    @apply grid grid-cols-2 gap-4;
  }
  
  .chart-bars {
    @apply space-x-3;
  }
  
  .chart-bar {
    @apply w-12;
  }
}

@media screen and (max-width: 480px) {
  .stats-container {
    @apply grid-cols-1;
  }
}
</style>