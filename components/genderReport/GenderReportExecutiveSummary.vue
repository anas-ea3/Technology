<template>
  <div class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 class="text-4xl font-bold text-gray-900 mb-6">Executive Summary</h2>
          <p class="text-lg text-gray-700 mb-8 leading-relaxed">
            The 2024 Gender Inclusivity Report presents comprehensive findings from our analysis of 
            over 500 organizations across the Middle East and global markets, revealing significant 
            progress in workplace equality while highlighting critical areas for continued improvement.
          </p>
          
          <div class="space-y-4">
            <div class="summary-point flex items-start">
              <div class="summary-icon">
                <font-awesome-icon :icon="['fas', 'circle-check']" class="text-green-500 text-xl mt-1" />
              </div>
              <div class="ml-4">
                <h4 class="font-semibold text-gray-900 mb-2">Pay Equity Progress</h4>
                <p class="text-gray-600">Organizations implementing structured pay equity audits reduced gender pay gaps by an average of 34% over 24 months.</p>
              </div>
            </div>
            
            <div class="summary-point flex items-start">
              <div class="summary-icon">
                <font-awesome-icon :icon="['fas', 'circle-check']" class="text-green-500 text-xl mt-1" />
              </div>
              <div class="ml-4">
                <h4 class="font-semibold text-gray-900 mb-2">Leadership Representation</h4>
                <p class="text-gray-600">Companies with gender-diverse leadership teams showed 15% higher employee satisfaction and 21% improved retention rates.</p>
              </div>
            </div>
            
            <div class="summary-point flex items-start">
              <div class="summary-icon">
                <font-awesome-icon :icon="['fas', 'circle-check']" class="text-green-500 text-xl mt-1" />
              </div>
              <div class="ml-4">
                <h4 class="font-semibold text-gray-900 mb-2">Cultural Transformation</h4>
                <p class="text-gray-600">Inclusive workplace practices led to measurable improvements in innovation metrics and overall organizational performance.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div class="report-visual-container">
          <div class="report-image-wrapper">
            <div class="chart-placeholder"
                 style="background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%) !important;">
              <div class="chart-content">
                <div class="chart-title text-xl font-bold text-gray-700 mb-4">Gender Inclusivity Progress</div>
                <div class="chart-bars">
                  <div class="chart-bar">
                    <div class="bar-label">Pay Equity</div>
                    <div class="bar-container">
                      <div class="bar-fill" style="width: 73%; background: linear-gradient(90deg, #10b981 0%, #059669 100%) !important;"></div>
                    </div>
                    <div class="bar-value">73%</div>
                  </div>
                  <div class="chart-bar">
                    <div class="bar-label">Leadership</div>
                    <div class="bar-container">
                      <div class="bar-fill" style="width: 42%; background: linear-gradient(90deg, #8b5cf6 0%, #7c3aed 100%) !important;"></div>
                    </div>
                    <div class="bar-value">42%</div>
                  </div>
                  <div class="chart-bar">
                    <div class="bar-label">Policies</div>
                    <div class="bar-container">
                      <div class="bar-fill" style="width: 89%; background: linear-gradient(90deg, #f59e0b 0%, #d97706 100%) !important;"></div>
                    </div>
                    <div class="bar-value">89%</div>
                  </div>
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
  name: 'GenderReportExecutiveSummary',
})
</script>

<style lang="postcss" scoped>
/* Summary Points */
.summary-point {
  @apply transition-all duration-300;
}

.summary-point:hover {
  transform: translateX(8px);
}

/* Report Visual */
.report-visual-container {
  @apply relative;
}

.report-image-wrapper {
  @apply relative overflow-hidden rounded-2xl;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.chart-placeholder {
  @apply w-full h-96 rounded-2xl p-8 flex flex-col justify-center;
}

.chart-content {
  @apply text-center;
}

.chart-bars {
  @apply space-y-6 mt-8;
}

.chart-bar {
  @apply flex items-center justify-between;
}

.bar-label {
  @apply w-20 text-sm font-medium text-gray-600 text-left;
}

.bar-container {
  @apply flex-1 h-4 bg-gray-200 rounded-full mx-4 overflow-hidden;
}

.bar-fill {
  @apply h-full rounded-full transition-all duration-1000 ease-out;
  animation: barGrow 2s ease-out forwards;
  width: 0;
}

@keyframes barGrow {
  to {
    width: var(--bar-width, 0%);
  }
}

.bar-value {
  @apply w-12 text-sm font-bold text-gray-700 text-right;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .chart-bar {
    flex-direction: column;
    align-items: flex-start;
    space-y: 2;
  }

  .bar-container {
    width: 100%;
    margin: 0.5rem 0;
  }
}
</style>