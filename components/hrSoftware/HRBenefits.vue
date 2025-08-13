<template>
  <div class="hr-benefits py-20 bg-white relative overflow-hidden">
    <!-- Background Pattern -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-3">
        <svg class="w-full h-full" viewBox="0 0 60 60">
          <defs>
            <pattern
              id="benefits-pattern"
              width="60"
              height="60"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="30" cy="30" r="1.5" fill="#8B5CF6" opacity="0.1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#benefits-pattern)" />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge text-green-600 px-6 py-3 rounded-full inline-block mb-6 border border-green-200"
          style="background: linear-gradient(90deg, #f0fdf4 0%, #ecfdf5 100%) !important;"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'trophy']"
              class="mr-2 text-green-600"
            />
            <span class="font-semibold">Key Benefits</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Transform Your
          <span class="text-gradient-safe bg-gradient-to-r from-green-600 to-blue-600">HR Operations</span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Experience the transformative power of modern HR software. Boost
          efficiency, ensure compliance, and automate routine tasks while
          focusing on strategic initiatives that drive business growth.
        </p>
      </div>

      <!-- Benefits Grid -->
      <div class="benefits-container mb-16">
        <!-- Primary Benefits -->
        <div
          class="primary-benefits grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12"
        >
          <!-- Efficiency Benefit -->
          <div class="benefit-card efficiency-card">
            <div class="benefit-visual">
              <div class="visual-icon">
                <font-awesome-icon :icon="['fas', 'rocket']" />
              </div>
              <div class="visual-chart">
                <div class="chart-bars">
                  <div
                    class="bar bar-1"
                    :style="{ height: efficiencyProgress + '%' }"
                  ></div>
                  <div
                    class="bar bar-2"
                    :style="{ height: efficiencyProgress * 0.8 + '%' }"
                  ></div>
                  <div
                    class="bar bar-3"
                    :style="{ height: efficiencyProgress * 0.9 + '%' }"
                  ></div>
                  <div
                    class="bar bar-4"
                    :style="{ height: efficiencyProgress + '%' }"
                  ></div>
                </div>
              </div>
            </div>

            <div class="benefit-content">
              <h3 class="benefit-title">80% Increased Efficiency</h3>
              <p class="benefit-description">
                Automate routine HR tasks and streamline processes to
                dramatically increase operational efficiency and reduce manual
                workload.
              </p>

              <div class="benefit-metrics">
                <div class="metric">
                  <span class="metric-value">80%</span>
                  <span class="metric-label">Time Saved</span>
                </div>
                <div class="metric">
                  <span class="metric-value">90%</span>
                  <span class="metric-label">Task Automation</span>
                </div>
              </div>

              <div class="benefit-features">
                <div class="feature-tag">Process Automation</div>
                <div class="feature-tag">Workflow Optimization</div>
                <div class="feature-tag">Resource Management</div>
              </div>
            </div>
          </div>

          <!-- Compliance Benefit -->
          <div class="benefit-card compliance-card">
            <div class="benefit-visual">
              <div class="visual-icon">
                <font-awesome-icon :icon="['fas', 'shield']" />
              </div>
              <div class="compliance-indicator">
                <div class="compliance-ring">
                  <div class="ring-progress" :style="complianceRingStyle"></div>
                  <div class="ring-center">
                    <span class="compliance-percent">100%</span>
                  </div>
                </div>
              </div>
            </div>

            <div class="benefit-content">
              <h3 class="benefit-title">100% Compliance Assurance</h3>
              <p class="benefit-description">
                Stay fully compliant with UAE labor laws, tax regulations, and
                international standards with built-in compliance management.
              </p>

              <div class="benefit-metrics">
                <div class="metric">
                  <span class="metric-value">0</span>
                  <span class="metric-label">Compliance Issues</span>
                </div>
                <div class="metric">
                  <span class="metric-value">24/7</span>
                  <span class="metric-label">Monitoring</span>
                </div>
              </div>

              <div class="benefit-features">
                <div class="feature-tag">UAE Labor Law</div>
                <div class="feature-tag">Tax Compliance</div>
                <div class="feature-tag">Audit Ready</div>
              </div>
            </div>
          </div>

          <!-- Automation Benefit -->
          <div class="benefit-card automation-card">
            <div class="benefit-visual">
              <div class="visual-icon">
                <font-awesome-icon :icon="['fas', 'arrow-right']" />
              </div>
              <div class="automation-flow">
                <div class="flow-nodes">
                  <div
                    class="flow-node node-1"
                    :class="{ active: activeNode >= 1 }"
                  ></div>
                  <div
                    class="flow-connector connector-1"
                    :class="{ active: activeNode >= 2 }"
                  ></div>
                  <div
                    class="flow-node node-2"
                    :class="{ active: activeNode >= 2 }"
                  ></div>
                  <div
                    class="flow-connector connector-2"
                    :class="{ active: activeNode >= 3 }"
                  ></div>
                  <div
                    class="flow-node node-3"
                    :class="{ active: activeNode >= 3 }"
                  ></div>
                </div>
              </div>
            </div>

            <div class="benefit-content">
              <h3 class="benefit-title">Complete Automation</h3>
              <p class="benefit-description">
                Eliminate manual processes with intelligent automation that
                handles payroll, attendance, leave management, and reporting
                automatically.
              </p>

              <div class="benefit-metrics">
                <div class="metric">
                  <span class="metric-value">95%</span>
                  <span class="metric-label">Processes Automated</span>
                </div>
                <div class="metric">
                  <span class="metric-value">24/7</span>
                  <span class="metric-label">Operation</span>
                </div>
              </div>

              <div class="benefit-features">
                <div class="feature-tag">Smart Workflows</div>
                <div class="feature-tag">Auto Calculations</div>
                <div class="feature-tag">Intelligent Alerts</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Secondary Benefits -->
        <div class="secondary-benefits">
          <div class="benefits-comparison">
            <div class="comparison-header text-center mb-12">
              <h3 class="text-3xl font-bold text-gray-800 mb-4">
                Before vs After RadixHR
              </h3>
              <p class="text-lg text-gray-600">
                See the dramatic improvement in HR operations
              </p>
            </div>

            <div class="comparison-grid grid grid-cols-1 lg:grid-cols-2 gap-12">
              <!-- Before Column -->
              <div class="before-column">
                <div class="column-header">
                  <div class="header-icon before-icon">
                    <font-awesome-icon :icon="['fas', 'check']" />
                  </div>
                  <h4 class="text-2xl font-bold text-red-600 mb-6">
                    Without RadixHR
                  </h4>
                </div>

                <div class="comparison-items space-y-4">
                  <div class="comparison-item negative">
                    <font-awesome-icon
                      :icon="['fas', 'exclamation-triangle']"
                      class="item-icon"
                    />
                    <div class="item-content">
                      <h5 class="item-title">Manual Processes</h5>
                      <p class="item-desc">
                        Time-consuming manual data entry and calculations
                      </p>
                    </div>
                  </div>

                  <div class="comparison-item negative">
                    <font-awesome-icon
                      :icon="['fas', 'bug']"
                      class="item-icon"
                    />
                    <div class="item-content">
                      <h5 class="item-title">Human Errors</h5>
                      <p class="item-desc">
                        Frequent mistakes in payroll and compliance
                      </p>
                    </div>
                  </div>

                  <div class="comparison-item negative">
                    <font-awesome-icon
                      :icon="['fas', 'clock']"
                      class="item-icon"
                    />
                    <div class="item-content">
                      <h5 class="item-title">Delayed Reporting</h5>
                      <p class="item-desc">
                        Late insights due to manual report generation
                      </p>
                    </div>
                  </div>

                  <div class="comparison-item negative">
                    <font-awesome-icon
                      :icon="['fas', 'file-excel']"
                      class="item-icon"
                    />
                    <div class="item-content">
                      <h5 class="item-title">Scattered Data</h5>
                      <p class="item-desc">
                        Information stored in multiple spreadsheets
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <!-- After Column -->
              <div class="after-column">
                <div class="column-header">
                  <div class="header-icon after-icon">
                    <font-awesome-icon :icon="['fas', 'check-double']" />
                  </div>
                  <h4 class="text-2xl font-bold text-green-600 mb-6">
                    With RadixHR
                  </h4>
                </div>

                <div class="comparison-items space-y-4">
                  <div class="comparison-item positive">
                    <font-awesome-icon
                      :icon="['fas', 'magic-wand-sparkles']"
                      class="item-icon"
                    />
                    <div class="item-content">
                      <h5 class="item-title">Full Automation</h5>
                      <p class="item-desc">
                        Intelligent automation handles all routine tasks
                      </p>
                    </div>
                  </div>

                  <div class="comparison-item positive">
                    <font-awesome-icon
                      :icon="['fas', 'shield-check']"
                      class="item-icon"
                    />
                    <div class="item-content">
                      <h5 class="item-title">100% Accuracy</h5>
                      <p class="item-desc">
                        Eliminate errors with automated calculations
                      </p>
                    </div>
                  </div>

                  <div class="comparison-item positive">
                    <font-awesome-icon
                      :icon="['fas', 'tachometer-alt']"
                      class="item-icon"
                    />
                    <div class="item-content">
                      <h5 class="item-title">Real-time Insights</h5>
                      <p class="item-desc">
                        Instant reports and analytics at your fingertips
                      </p>
                    </div>
                  </div>

                  <div class="comparison-item positive">
                    <font-awesome-icon
                      :icon="['fas', 'database']"
                      class="item-icon"
                    />
                    <div class="item-content">
                      <h5 class="item-title">Centralized System</h5>
                      <p class="item-desc">
                        All HR data in one secure, integrated platform
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ROI Section -->
      <div class="roi-section text-center mt-8">
        <div class="roi-visual mb-12">
          <div class="roi-calculator">
            <h3 class="text-2xl font-bold text-gray-800 mb-6">
              Return on Investment
            </h3>
            <div class="roi-metrics grid grid-cols-1 md:grid-cols-3 gap-8">
              <div class="roi-metric">
                <div class="metric-icon cost-icon">
                  <font-awesome-icon :icon="['fas', 'dollar-sign']" />
                </div>
                <div class="metric-value">75%</div>
                <div class="metric-label">Cost Reduction</div>
                <div class="metric-desc">Lower operational costs</div>
              </div>

              <div class="roi-metric">
                <div class="metric-icon time-icon">
                  <font-awesome-icon :icon="['fas', 'hourglass-half']" />
                </div>
                <div class="metric-value">80%</div>
                <div class="metric-label">Time Savings</div>
                <div class="metric-desc">More strategic focus</div>
              </div>

              <div class="roi-metric">
                <div class="metric-icon growth-icon">
                  <font-awesome-icon :icon="['fas', 'chart-line']" />
                </div>
                <div class="metric-value">3 Months</div>
                <div class="metric-label">Payback Period</div>
                <div class="metric-desc">Quick return on investment</div>
              </div>
            </div>
          </div>
        </div>

        <h3 class="text-3xl font-bold text-gray-800 mb-4">
          Experience These Benefits Today
        </h3>
        <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Join hundreds of companies that have transformed their HR operations
          with RadixHR and achieved measurable business results.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/contact" class="btn-primary">
            <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
            Get Started Now
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
          </NuxtLink>
          <NuxtLink to="/why-radixhr" class="btn-secondary">
            <font-awesome-icon :icon="['fas', 'calculator']" class="mr-2" />
            Calculate ROI
          </NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface Data {
  efficiencyProgress: number
  complianceProgress: number
  activeNode: number
}

export default Vue.extend({
  name: 'HRBenefits',
  data(): Data {
    return {
      efficiencyProgress: 0,
      complianceProgress: 0,
      activeNode: 1,
    }
  },
  computed: {
    complianceRingStyle() {
      const circumference = 2 * Math.PI * 45
      const offset =
        circumference - ((this as any).complianceProgress / 100) * circumference
      return {
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset: offset,
      }
    },
  },
  mounted() {
    // Animate efficiency progress
    setTimeout(() => {
      this.animateValue('efficiencyProgress', 0, 85, 2000)
    }, 500)

    // Animate compliance progress
    setTimeout(() => {
      this.animateValue('complianceProgress', 0, 100, 2500)
    }, 1000)

    // Animate automation flow
    this.startAutomationFlow()
  },
  methods: {
    animateValue(
      property: string,
      start: number,
      end: number,
      duration: number
    ) {
      const startTime = Date.now()
      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        const easeOut = 1 - Math.pow(1 - progress, 3)
        ;(this as any)[property] = Math.round(start + (end - start) * easeOut)

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      animate()
    },
    startAutomationFlow() {
      setInterval(() => {
        this.activeNode = this.activeNode >= 3 ? 1 : this.activeNode + 1
      }, 1500)
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #059669, #2563eb);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #059669; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #059669 !important;
    background: none !important;
  }
}
/* Base Styles */
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(34, 197, 94, 0.15);
}

/* Benefits Container */
.benefits-container {
  max-width: 1400px;
  margin: 0 auto;
}

/* Primary Benefits */
.benefit-card {
  @apply p-8 rounded-3xl border transition-all duration-500 cursor-pointer relative overflow-hidden;
  background: linear-gradient(135deg, #ffffff 0%, #fafbfc 100%);
  border-color: rgba(34, 197, 94, 0.1);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.08);
  min-height: 500px;
}

.benefit-card::before {
  content: '';
  @apply absolute inset-0 opacity-0 transition-opacity duration-500;
  background: linear-gradient(
    135deg,
    rgba(34, 197, 94, 0.05),
    rgba(59, 130, 246, 0.05)
  );
}

.benefit-card:hover::before {
  opacity: 1;
}

.benefit-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 60px rgba(34, 197, 94, 0.15);
  border-color: rgba(34, 197, 94, 0.3);
}

/* Benefit Visual */
.benefit-visual {
  @apply relative mb-8 h-32 flex items-center justify-center;
}

.visual-icon {
  @apply absolute w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl z-10;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  box-shadow: 0 8px 25px rgba(34, 197, 94, 0.3);
}

/* Efficiency Card */
.efficiency-card .visual-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.visual-chart {
  @apply absolute bottom-0 left-1/2 transform -translate-x-1/2;
  width: 120px;
  height: 60px;
}

.chart-bars {
  @apply flex items-end justify-center gap-2 h-full;
}

.bar {
  @apply w-4 rounded-t-full transition-all duration-1000;
  background: linear-gradient(to top, #3b82f6, #60a5fa);
  transform-origin: bottom;
  height: 0;
}

/* Compliance Card */
.compliance-card .visual-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.compliance-indicator {
  @apply absolute inset-0 flex items-center justify-center;
}

.compliance-ring {
  @apply relative w-24 h-24;
}

.ring-progress {
  @apply absolute inset-0;
  width: 96px;
  height: 96px;
  border-radius: 50%;
  stroke: #10b981;
  stroke-width: 4;
  fill: transparent;
  transform: rotate(-90deg);
  transition: stroke-dashoffset 2s ease-in-out;
}

.ring-center {
  @apply absolute inset-0 flex items-center justify-center;
}

.compliance-percent {
  @apply text-sm font-bold text-green-600;
}

/* Automation Card */
.automation-card .visual-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.automation-flow {
  @apply absolute inset-0 flex items-center justify-center;
}

.flow-nodes {
  @apply flex items-center gap-4;
}

.flow-node {
  @apply w-4 h-4 rounded-full;
  background: #d1d5db;
  transition: all 0.5s ease;
}

.flow-node.active {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  transform: scale(1.2);
  box-shadow: 0 4px 12px rgba(139, 92, 246, 0.4);
}

.flow-connector {
  width: 32px;
  height: 2px;
  background: #d1d5db;
  transition: all 0.5s ease;
}

.flow-connector.active {
  background: linear-gradient(90deg, #8b5cf6, #7c3aed);
  animation: flowPulse 1s ease-in-out;
}

@keyframes flowPulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* Benefit Content */
.benefit-title {
  @apply text-2xl font-bold text-gray-800 mb-4;
}

.benefit-description {
  @apply text-gray-600 leading-relaxed mb-6;
}

.benefit-metrics {
  @apply flex items-center justify-around mb-6 p-4 rounded-xl;
  background: rgba(34, 197, 94, 0.05);
}

.metric {
  @apply text-center;
}

.metric-value {
  @apply block text-xl font-bold;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.metric-label {
  @apply text-xs text-gray-500 mt-1;
}

.benefit-features {
  @apply flex flex-wrap gap-2;
}

.feature-tag {
  @apply px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm;
}

/* Comparison Section */
.comparison-grid {
  max-width: 1000px;
  margin: 0 auto;
}

.column-header {
  @apply flex flex-col items-center mb-8;
}

.header-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-4;
}

.before-icon {
  @apply bg-red-100 text-red-600;
}

.after-icon {
  @apply bg-green-100 text-green-600;
}

.comparison-item {
  @apply flex items-start gap-4 p-4 rounded-xl transition-all duration-300;
}

.comparison-item.negative {
  @apply bg-red-50 border border-red-100;
}

.comparison-item.positive {
  @apply bg-green-50 border border-green-100;
}

.comparison-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.item-icon {
  @apply w-8 h-8 p-2 rounded-full flex items-center justify-center flex-shrink-0 mt-1;
}

.negative .item-icon {
  @apply bg-red-200 text-red-600;
}

.positive .item-icon {
  @apply bg-green-200 text-green-600;
}

.item-title {
  @apply font-semibold text-gray-800 mb-1;
}

.item-desc {
  @apply text-sm text-gray-600;
}

/* ROI Section */
.roi-calculator {
  @apply max-w-4xl mx-auto p-8 rounded-3xl;
  background: linear-gradient(
    135deg,
    rgba(34, 197, 94, 0.05),
    rgba(59, 130, 246, 0.05)
  );
  border: 1px solid rgba(34, 197, 94, 0.1);
}

.roi-metrics {
  max-width: 800px;
  margin: 0 auto;
}

.roi-metric {
  @apply text-center;
}

.metric-icon {
  @apply w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-2xl;
}

.cost-icon {
  background: linear-gradient(135deg, #22c55e, #16a34a);
}

.time-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.growth-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.metric-value {
  @apply text-3xl font-bold mb-2;
  background: linear-gradient(135deg, #22c55e, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.metric-label {
  @apply text-lg font-semibold text-gray-800 mb-2;
}

.metric-desc {
  @apply text-sm text-gray-600;
}

/* Buttons */
.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #22c55e, #16a34a);
  box-shadow: 0 8px 25px rgba(34, 197, 94, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(34, 197, 94, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(34, 197, 94, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(34, 197, 94, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .primary-benefits {
    @apply grid-cols-1 md:grid-cols-2;
  }

  .comparison-grid {
    @apply grid-cols-1;
  }

  .roi-metrics {
    @apply grid-cols-1;
  }
}

@media (max-width: 768px) {
  .primary-benefits {
    @apply grid-cols-1;
  }

  .benefit-card {
    @apply p-6;
    min-height: auto;
  }

  .roi-calculator {
    @apply p-6;
  }

  .benefit-metrics {
    @apply flex-col gap-4;
  }
}
</style>
