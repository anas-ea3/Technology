<template>
  <div class="success-metrics">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="text-center mb-16">
        <h2 class="text-lg font-medium text-purple-600 mb-2">Success Metrics</h2>
        <h1 class="text-4xl font-medium text-gray-800 mb-4">
          Measurable Results Across All Our Clients
        </h1>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Our success is measured by the tangible improvements our clients achieve. These metrics represent real outcomes from real implementations.
        </p>
      </div>

      <!-- Main Metrics Grid -->
      <div class="metrics-grid">
        <div
          v-for="(metric, index) in mainMetrics"
          :key="metric.id"
          class="metric-card"
          :class="'metric-' + (index + 1)"
        >
          <div class="metric-icon" :class="metric.iconClass">
            <font-awesome-icon :icon="metric.icon" />
          </div>
          <div class="metric-content">
            <div class="metric-value" :data-target="metric.numericValue">
              {{ metric.value }}
            </div>
            <div class="metric-label">{{ metric.label }}</div>
            <div class="metric-description">{{ metric.description }}</div>
          </div>
          <div class="metric-trend" :class="metric.trendClass">
            <font-awesome-icon :icon="metric.trendIcon" class="mr-1" />
            {{ metric.trend }}
          </div>
        </div>
      </div>

      <!-- Detailed Breakdown -->
      <div class="breakdown-section">
        <h3 class="breakdown-title">Detailed Impact Analysis</h3>
        <div class="breakdown-grid">
          <!-- Time Savings Breakdown -->
          <div class="breakdown-card time-savings">
            <h4>Time Savings Breakdown</h4>
            <div class="breakdown-bars">
              <div class="breakdown-bar">
                <span class="bar-label">Payroll Processing</span>
                <div class="bar-container">
                  <div class="bar-fill" style="width: 80%"></div>
                </div>
                <span class="bar-value">80% faster</span>
              </div>
              <div class="breakdown-bar">
                <span class="bar-label">Employee Onboarding</span>
                <div class="bar-container">
                  <div class="bar-fill" style="width: 65%"></div>
                </div>
                <span class="bar-value">65% faster</span>
              </div>
              <div class="breakdown-bar">
                <span class="bar-label">Leave Management</span>
                <div class="bar-container">
                  <div class="bar-fill" style="width: 70%"></div>
                </div>
                <span class="bar-value">70% faster</span>
              </div>
              <div class="breakdown-bar">
                <span class="bar-label">Report Generation</span>
                <div class="bar-container">
                  <div class="bar-fill" style="width: 90%"></div>
                </div>
                <span class="bar-value">90% faster</span>
              </div>
            </div>
          </div>

          <!-- Cost Reduction Breakdown -->
          <div class="breakdown-card cost-savings">
            <h4>Cost Reduction Areas</h4>
            <div class="cost-items">
              <div class="cost-item">
                <font-awesome-icon :icon="['fas', 'user-tie']" class="cost-icon admin" />
                <div class="cost-details">
                  <span class="cost-label">Administrative Costs</span>
                  <span class="cost-value">-35%</span>
                </div>
              </div>
              <div class="cost-item">
                <font-awesome-icon :icon="['fas', 'file-alt']" class="cost-icon paper" />
                <div class="cost-details">
                  <span class="cost-label">Paper & Manual Processes</span>
                  <span class="cost-value">-85%</span>
                </div>
              </div>
              <div class="cost-item">
                <font-awesome-icon :icon="['fas', 'exclamation-triangle']" class="cost-icon error" />
                <div class="cost-details">
                  <span class="cost-label">Error-Related Costs</span>
                  <span class="cost-value">-95%</span>
                </div>
              </div>
              <div class="cost-item">
                <font-awesome-icon :icon="['fas', 'balance-scale']" class="cost-icon compliance" />
                <div class="cost-details">
                  <span class="cost-label">Compliance Risks</span>
                  <span class="cost-value">-100%</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Employee Satisfaction -->
          <div class="breakdown-card satisfaction">
            <h4>Employee Satisfaction Impact</h4>
            <div class="satisfaction-chart">
              <div class="satisfaction-ring">
                <div class="ring-progress" style="--progress: 95%">
                  <div class="ring-content">
                    <span class="ring-value">95%</span>
                    <span class="ring-label">Satisfaction</span>
                  </div>
                </div>
              </div>
              <div class="satisfaction-factors">
                <div class="factor">
                  <span class="factor-name">Self-Service Access</span>
                  <span class="factor-score">9.2/10</span>
                </div>
                <div class="factor">
                  <span class="factor-name">Process Transparency</span>
                  <span class="factor-score">9.1/10</span>
                </div>
                <div class="factor">
                  <span class="factor-name">Response Time</span>
                  <span class="factor-score">9.4/10</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Industry Comparison -->
          <div class="breakdown-card industry-comparison">
            <h4>vs Industry Average</h4>
            <div class="comparison-items">
              <div class="comparison-item">
                <span class="comparison-label">Implementation Speed</span>
                <div class="comparison-bars">
                  <div class="comparison-bar industry">
                    <span class="bar-label">Industry Avg</span>
                    <div class="bar" style="width: 30%"></div>
                    <span class="bar-text">6 months</span>
                  </div>
                  <div class="comparison-bar radixhr">
                    <span class="bar-label">RadixHR</span>
                    <div class="bar" style="width: 90%"></div>
                    <span class="bar-text">2 weeks</span>
                  </div>
                </div>
              </div>
              <div class="comparison-item">
                <span class="comparison-label">ROI Achievement</span>
                <div class="comparison-bars">
                  <div class="comparison-bar industry">
                    <span class="bar-label">Industry Avg</span>
                    <div class="bar" style="width: 40%"></div>
                    <span class="bar-text">18 months</span>
                  </div>
                  <div class="comparison-bar radixhr">
                    <span class="bar-label">RadixHR</span>
                    <div class="bar" style="width: 100%"></div>
                    <span class="bar-text">3 months</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="metrics-cta">
        <div class="cta-content">
          <h3>Ready to Achieve Similar Results?</h3>
          <p>Join 50+ successful companies that have transformed their HR operations with RadixHR</p>
          <div class="cta-buttons">
            <NuxtLink to="/contact" class="cta-primary">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Start Your Transformation
            </NuxtLink>
            <NuxtLink to="/contact" class="cta-secondary">
              <font-awesome-icon :icon="['fas', 'calculator']" class="mr-2" />
              Calculate Your ROI
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CaseStudiesMetrics',
  data() {
    return {
      mainMetrics: [
        {
          id: 1,
          value: '98%',
          numericValue: 98,
          label: 'Compliance Improvement',
          description: 'Average compliance score increase across all clients',
          icon: ['fas', 'shield-alt'],
          iconClass: 'compliance-icon',
          trend: '+15% vs last year',
          trendClass: 'positive',
          trendIcon: ['fas', 'arrow-up'],
        },
        {
          id: 2,
          value: '60%',
          numericValue: 60,
          label: 'Time Savings',
          description: 'Average reduction in HR administrative time',
          icon: ['fas', 'clock'],
          iconClass: 'time-icon',
          trend: '+8% improvement',
          trendClass: 'positive',
          trendIcon: ['fas', 'arrow-up'],
        },
        {
          id: 3,
          value: '40%',
          numericValue: 40,
          label: 'Cost Reduction',
          description: 'Average operational cost savings achieved',
          icon: ['fas', 'dollar-sign'],
          iconClass: 'cost-icon',
          trend: '+12% savings',
          trendClass: 'positive',
          trendIcon: ['fas', 'arrow-up'],
        },
        {
          id: 4,
          value: '95%',
          numericValue: 95,
          label: 'Employee Satisfaction',
          description: 'Employee satisfaction with new HR processes',
          icon: ['fas', 'heart'],
          iconClass: 'satisfaction-icon',
          trend: '+20% increase',
          trendClass: 'positive',
          trendIcon: ['fas', 'arrow-up'],
        },
        {
          id: 5,
          value: '3x',
          numericValue: 3,
          label: 'Faster ROI',
          description: 'Compared to industry average implementation',
          icon: ['fas', 'chart-line'],
          iconClass: 'roi-icon',
          trend: 'Best in class',
          trendClass: 'excellent',
          trendIcon: ['fas', 'star'],
        },
        {
          id: 6,
          value: '24/7',
          numericValue: 247,
          label: 'System Availability',
          description: 'Uptime across all client implementations',
          icon: ['fas', 'server'],
          iconClass: 'uptime-icon',
          trend: '99.9% uptime',
          trendClass: 'excellent',
          trendIcon: ['fas', 'check-circle'],
        },
      ],
    }
  },
  mounted() {
    setTimeout(() => {
      this.animateMetrics()
      this.animateBars()
    }, 1000)
  },
  methods: {
    animateMetrics() {
      const metrics = document.querySelectorAll('.metric-value')
      metrics.forEach((metric: any) => {
        const target = parseInt(metric.getAttribute('data-target') || '0')
        let current = 0
        const increment = target / 60
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            if (metric.textContent.includes('%')) {
              metric.textContent = target + '%'
            } else if (metric.textContent.includes('x')) {
              metric.textContent = target + 'x'
            } else if (metric.textContent.includes('/')) {
              metric.textContent = '24/7'
            } else {
              metric.textContent = target
            }
            clearInterval(timer)
          } else {
            if (metric.textContent.includes('%')) {
              metric.textContent = Math.floor(current) + '%'
            } else if (metric.textContent.includes('x')) {
              metric.textContent = Math.floor(current) + 'x'
            } else {
              metric.textContent = Math.floor(current)
            }
          }
        }, 16)
      })
    },
    animateBars() {
      const bars = document.querySelectorAll('.bar-fill, .bar')
      bars.forEach((bar: any) => {
        const width = bar.style.width
        bar.style.width = '0%'
        setTimeout(() => {
          bar.style.width = width
        }, 500)
      })

      // Animate ring progress
      const ring = document.querySelector('.ring-progress') as any
      if (ring) {
        ring.style.setProperty('--progress', '0%')
        setTimeout(() => {
          ring.style.setProperty('--progress', '95%')
        }, 800)
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
.success-metrics {
  background: white;
  padding: 100px 0;
}

.success-metrics h2 {
  color: #703a95;
  font-weight: 500;
}

.success-metrics h1 {
  font-weight: 500;
  max-width: 600px;
  margin: 0 auto;
}

/* Main Metrics Grid */
.metrics-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20;
  align-items: stretch;
}

.metric-card {
  @apply bg-white rounded-2xl p-8 text-center shadow-lg border border-gray-100 transition-all duration-300 relative overflow-hidden;
  @apply flex flex-col;
  min-height: 350px;
  justify-content: space-between;
}

.metric-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
}

.metric-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.metric-icon {
  @apply w-20 h-20 rounded-full flex items-center justify-center text-3xl text-white mx-auto mb-6;
}

.compliance-icon {
  background: linear-gradient(135deg, #703a95, #5b2d75) !important;
}

.time-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.cost-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.satisfaction-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
}

.roi-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.uptime-icon {
  background: linear-gradient(135deg, #6366f1, #4f46e5) !important;
}

.metric-card .metric-value {
  @apply text-5xl font-bold mb-4;
  color: #703a95 !important;
  background: none !important;
  background-image: none !important;
  -webkit-background-clip: initial !important;
  background-clip: initial !important;
  -webkit-text-fill-color: #703a95 !important;
  text-shadow: none !important;
}

/* Additional specificity for metric values */
.metric-value {
  color: #703a95 !important;
  background: transparent !important;
  background-image: none !important;
  -webkit-text-fill-color: #703a95 !important;
}

.main-metrics .metric-card .metric-value {
  color: #703a95 !important;
  background: transparent !important;
  background-image: none !important;
  -webkit-text-fill-color: #703a95 !important;
}

.metric-content {
  @apply flex-1 flex flex-col justify-center;
}

.metric-label {
  @apply text-xl font-semibold text-gray-800 mb-3;
}

.metric-description {
  @apply text-gray-600 mb-4;
}

.metric-trend {
  @apply px-4 py-2 rounded-full text-sm font-medium mx-auto inline-block mt-auto;
}

.metric-trend.positive {
  background: rgba(112, 58, 149, 0.1);
  color: #703a95;
}

.metric-trend.excellent {
  @apply bg-purple-100 text-purple-700;
}

/* Animation for metrics */
.metric-1 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.1s;
  opacity: 0;
  transform: translateY(30px);
}

.metric-2 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.2s;
  opacity: 0;
  transform: translateY(30px);
}

.metric-3 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.3s;
  opacity: 0;
  transform: translateY(30px);
}

.metric-4 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.4s;
  opacity: 0;
  transform: translateY(30px);
}

.metric-5 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.5s;
  opacity: 0;
  transform: translateY(30px);
}

.metric-6 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.6s;
  opacity: 0;
  transform: translateY(30px);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Breakdown Section */
.breakdown-section {
  @apply mb-20;
}

.breakdown-title {
  @apply text-3xl font-semibold text-center text-gray-800 mb-12;
}

.breakdown-grid {
  @apply grid grid-cols-1 lg:grid-cols-2 gap-8;
}

.breakdown-card {
  @apply bg-gray-50 rounded-2xl p-8;
}

.breakdown-card h4 {
  @apply text-xl font-semibold text-gray-800 mb-6;
}

/* Time Savings Breakdown */
.breakdown-bars {
  @apply space-y-4;
}

.breakdown-bar {
  @apply flex items-center gap-4;
}

.bar-label {
  @apply text-sm font-medium text-gray-700 w-32 text-right;
}

.bar-container {
  @apply flex-1 h-6 bg-gray-200 rounded-full overflow-hidden;
}

.bar-fill {
  @apply h-full rounded-full;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
  transition: all 2s ease-out;
}

.bar-value {
  @apply text-sm font-semibold w-20;
  color: #703a95;
}

/* Cost Savings */
.cost-items {
  @apply space-y-4;
}

.cost-item {
  @apply flex items-center gap-4 p-4 bg-white rounded-lg;
}

.cost-icon {
  @apply w-10 h-10 rounded-full flex items-center justify-center text-white;
}

.cost-icon.admin {
  @apply bg-blue-500;
}

.cost-icon.paper {
  @apply bg-green-500;
}

.cost-icon.error {
  @apply bg-red-500;
}

.cost-icon.compliance {
  @apply bg-purple-500;
}

.cost-details {
  @apply flex-1 flex justify-between items-center;
}

.cost-label {
  @apply text-gray-700 font-medium;
}

.cost-value {
  @apply text-lg font-bold;
  color: #703a95;
}

/* Satisfaction Chart */
.satisfaction-chart {
  @apply flex items-center gap-8;
}

.satisfaction-ring {
  @apply flex-shrink-0;
}

.ring-progress {
  @apply relative w-32 h-32 rounded-full;
  background: conic-gradient(
    from 0deg,
    #703a95 0deg,
    #703a95 calc(var(--progress) * 3.6deg),
    #e5e7eb calc(var(--progress) * 3.6deg),
    #e5e7eb 360deg
  );
  transition: all 2s ease-out;
}

.ring-progress::before {
  content: '';
  @apply absolute inset-4 bg-gray-50 rounded-full;
}

.ring-content {
  @apply absolute inset-0 flex flex-col items-center justify-center;
}

.ring-value {
  @apply text-2xl font-bold;
  color: #703a95;
}

.ring-label {
  @apply text-xs text-gray-600;
}

.satisfaction-factors {
  @apply space-y-3;
}

.factor {
  @apply flex justify-between items-center;
}

.factor-name {
  @apply text-sm text-gray-700;
}

.factor-score {
  @apply text-sm font-semibold;
  color: #703a95;
}

/* Industry Comparison */
.comparison-items {
  @apply space-y-6;
}

.comparison-item {
  @apply space-y-3;
}

.comparison-label {
  @apply block text-sm font-semibold text-gray-800;
}

.comparison-bars {
  @apply space-y-2;
}

.comparison-bar {
  @apply flex items-center gap-3;
}

.comparison-bar .bar-label {
  @apply w-20 text-xs text-gray-600;
}

.comparison-bar .bar {
  @apply h-4 rounded-full;
  transition: all 2s ease-out;
}

.comparison-bar.industry .bar {
  @apply bg-gray-400;
}

.comparison-bar.radixhr .bar {
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
}

.comparison-bar .bar-text {
  @apply text-xs font-medium text-gray-700 w-16;
}

/* CTA Section */
.metrics-cta {
  @apply bg-gray-900 rounded-2xl p-12 text-center text-white;
  background: linear-gradient(135deg, #1f2937, #111827) !important;
}

.cta-content h3 {
  @apply text-3xl font-bold mb-4;
}

.cta-content p {
  @apply text-xl text-gray-300 mb-8 max-w-2xl mx-auto;
}

.cta-buttons {
  @apply flex flex-col sm:flex-row gap-4 justify-center;
}

.cta-primary {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
  color: white;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.4);
}

.cta-primary:hover {
  background: rgba(112, 58, 149, 0.8) !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.6);
}

.cta-secondary {
  @apply px-8 py-4 bg-white text-gray-800 rounded-full font-semibold text-lg transition-all duration-300 flex items-center justify-center;
}

.cta-secondary:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
}

/* Mobile Responsiveness */
/* Force number visibility with maximum specificity */
div[class*="metric-value"],
span[class*="metric-value"],
.success-metrics .metric-value,
.metrics-grid .metric-value {
  color: #703a95 !important;
  background: none !important;
  background-image: none !important;
  background-clip: initial !important;
  -webkit-background-clip: initial !important;
  -webkit-text-fill-color: #703a95 !important;
}

@media screen and (max-width: 768px) {
  .success-metrics {
    padding: 80px 0;
  }

  .success-metrics h1 {
    font-size: 2rem;
  }

  .metrics-grid {
    @apply grid-cols-1 gap-6;
  }

  .metric-card {
    @apply p-6;
    min-height: 300px;
  }

  .metric-icon {
    @apply w-16 h-16 text-2xl mb-4;
  }

  .metric-value {
    @apply text-4xl;
  }

  .metric-label {
    @apply text-lg;
  }

  .breakdown-grid {
    @apply grid-cols-1 gap-6;
  }

  .breakdown-card {
    @apply p-6;
  }

  .satisfaction-chart {
    @apply flex-col gap-4;
  }

  .breakdown-bar {
    @apply flex-col gap-2;
  }

  .bar-label {
    @apply w-full text-left;
  }

  .bar-value {
    @apply w-full text-left;
  }

  .metrics-cta {
    @apply p-8;
  }

  .cta-content h3 {
    @apply text-2xl;
  }

  .cta-content p {
    @apply text-lg;
  }

  .cta-buttons {
    @apply flex-col;
  }
}

@media screen and (max-width: 640px) {
  .metric-value {
    @apply text-3xl;
  }

  .breakdown-title {
    @apply text-2xl;
  }

  .ring-progress {
    @apply w-24 h-24;
  }

  .ring-value {
    @apply text-lg;
  }
}
</style>