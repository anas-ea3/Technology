<template>
  <div class="ai-comparison-section py-20 bg-white">
    <div class="container mx-auto px-4">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block px-6 py-3 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <span class="text-primary font-medium flex items-center">
            <font-awesome-icon :icon="['fas', 'scale-balanced']" class="mr-2" />
            AI vs Traditional HR
          </span>
        </div>
        <h2 class="text-4xl lg:text-6xl font-bold mb-6 text-gray-900">
          See the 
          <span class="bg-clip-text text-transparent" style="background: linear-gradient(135deg, #703a95 0%, #532b6e 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">Difference</span>
        </h2>
        <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          Compare traditional HR processes with AI-powered automation and see why thousands of organizations are making the switch
        </p>
      </div>

      <!-- Comparison Toggle -->
      <div class="comparison-toggle-wrapper mb-12">
        <div class="comparison-toggle">
          <button 
            class="toggle-btn" 
            :class="{ active: comparisonMode === 'traditional' }"
            @click="comparisonMode = 'traditional'"
          >
            <font-awesome-icon :icon="['fas', 'clipboard']" class="mr-2" />
            Traditional HR
          </button>
          <button 
            class="toggle-btn" 
            :class="{ active: comparisonMode === 'ai' }"
            @click="comparisonMode = 'ai'"
          >
            <font-awesome-icon :icon="['fas', 'robot']" class="mr-2" />
            AI Employee
          </button>
        </div>
      </div>

      <!-- Comparison Grid -->
      <div class="comparison-grid">
        <!-- Process Time Comparison -->
        <div class="comparison-card">
          <h3 class="comparison-title">Leave Request Processing</h3>
          
          <div class="comparison-content">
            <div class="traditional-process" :class="{ active: comparisonMode === 'traditional' }">
              <div class="process-header">
                <div class="process-icon traditional-icon">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <span class="process-title">Traditional Process</span>
                <span class="process-time">2-5 days</span>
              </div>
              <div class="process-steps">
                <div class="step">1. Employee submits form</div>
                <div class="step">2. Manager reviews manually</div>
                <div class="step">3. HR validates policy</div>
                <div class="step">4. Manual calendar check</div>
                <div class="step">5. Approval/rejection email</div>
              </div>
            </div>

            <div class="ai-process" :class="{ active: comparisonMode === 'ai' }">
              <div class="process-header">
                <div class="process-icon ai-icon">
                  <font-awesome-icon :icon="['fas', 'robot']" />
                </div>
                <span class="process-title">AI Employee Process</span>
                <span class="process-time">< 30 seconds</span>
              </div>
              <div class="process-steps">
                <div class="step">1. Employee submits request</div>
                <div class="step">2. AI instantly validates policy</div>
                <div class="step">3. Auto-checks team coverage</div>
                <div class="step">4. Intelligent approval routing</div>
                <div class="step">5. Automated notifications</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Accuracy Comparison -->
        <div class="comparison-card">
          <h3 class="comparison-title">Data Processing Accuracy</h3>
          
          <div class="accuracy-comparison">
            <div class="accuracy-item traditional" :class="{ highlighted: comparisonMode === 'traditional' }">
              <div class="accuracy-bar">
                <div class="accuracy-fill" style="width: 82%"></div>
              </div>
              <div class="accuracy-details">
                <span class="accuracy-percentage">82%</span>
                <span class="accuracy-label">Traditional HR</span>
                <div class="accuracy-issues">
                  <span class="issue">Human errors</span>
                  <span class="issue">Inconsistent processes</span>
                  <span class="issue">Missing validations</span>
                </div>
              </div>
            </div>

            <div class="accuracy-item ai" :class="{ highlighted: comparisonMode === 'ai' }">
              <div class="accuracy-bar">
                <div class="accuracy-fill ai-fill" style="width: 99.9%"></div>
              </div>
              <div class="accuracy-details">
                <span class="accuracy-percentage">99.9%</span>
                <span class="accuracy-label">AI Employee</span>
                <div class="accuracy-benefits">
                  <span class="benefit">Consistent processing</span>
                  <span class="benefit">Automated validations</span>
                  <span class="benefit">Error prevention</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Cost Analysis -->
        <div class="comparison-card cost-card">
          <h3 class="comparison-title">Monthly Cost Analysis</h3>
          
          <div class="cost-comparison">
            <div class="cost-item traditional" :class="{ highlighted: comparisonMode === 'traditional' }">
              <div class="cost-icon traditional-cost">
                <font-awesome-icon :icon="['fas', 'dollar-sign']" />
              </div>
              <div class="cost-details">
                <div class="cost-amount">$8,500</div>
                <div class="cost-label">Traditional HR</div>
                <div class="cost-breakdown">
                  <div class="cost-item-detail">Staff time: $6,000</div>
                  <div class="cost-item-detail">Errors & rework: $1,500</div>
                  <div class="cost-item-detail">Overhead: $1,000</div>
                </div>
              </div>
            </div>

            <div class="cost-item ai" :class="{ highlighted: comparisonMode === 'ai' }">
              <div class="cost-icon ai-cost">
                <font-awesome-icon :icon="['fas', 'piggy-bank']" />
              </div>
              <div class="cost-details">
                <div class="cost-amount">$2,500</div>
                <div class="cost-label">AI Employee</div>
                <div class="cost-breakdown">
                  <div class="cost-item-detail">AI subscription: $2,000</div>
                  <div class="cost-item-detail">Oversight time: $500</div>
                  <div class="cost-item-detail">Support: $0</div>
                </div>
                <div class="savings-badge">70% Savings</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Feature Matrix -->
        <div class="comparison-card feature-matrix">
          <h3 class="comparison-title">Feature Comparison</h3>
          
          <div class="feature-table">
            <div class="feature-header">
              <div class="feature-name">Capability</div>
              <div class="traditional-header">Traditional HR</div>
              <div class="ai-header">AI Employee</div>
            </div>
            
            <div class="feature-row" v-for="feature in featureComparison" :key="feature.name">
              <div class="feature-name">{{ feature.name }}</div>
              <div class="traditional-value">
                <font-awesome-icon 
                  :icon="feature.traditional ? ['fas', 'check'] : ['fas', 'times']"
                  :class="feature.traditional ? 'text-green-500' : 'text-red-500'"
                />
                <span v-if="feature.traditionalNote" class="feature-note">{{ feature.traditionalNote }}</span>
              </div>
              <div class="ai-value">
                <font-awesome-icon 
                  :icon="feature.ai ? ['fas', 'check'] : ['fas', 'times']"
                  :class="feature.ai ? 'text-green-500' : 'text-red-500'"
                />
                <span v-if="feature.aiNote" class="feature-note">{{ feature.aiNote }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ROI Calculator -->
      <div class="roi-calculator bg-gradient-to-br from-primary/5 to-primary-light/10 rounded-3xl p-8 lg:p-12 mt-16">
        <div class="text-center mb-8">
          <h3 class="text-3xl font-bold text-gray-900 mb-4">Calculate Your Potential ROI</h3>
          <p class="text-gray-600 max-w-2xl mx-auto">
            See how much your organization could save by switching to AI Employee
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div class="roi-inputs">
            <div class="input-group">
              <label class="input-label">Number of Employees</label>
              <input 
                type="number" 
                v-model="employeeCount" 
                class="roi-input"
                placeholder="100"
                @input="calculateROI"
              />
            </div>
            <div class="input-group">
              <label class="input-label">Average HR Staff Salary (Monthly)</label>
              <input 
                type="number" 
                v-model="avgSalary" 
                class="roi-input"
                placeholder="5000"
                @input="calculateROI"
              />
            </div>
            <div class="input-group">
              <label class="input-label">Current HR Processing Hours/Week</label>
              <input 
                type="number" 
                v-model="processingHours" 
                class="roi-input"
                placeholder="40"
                @input="calculateROI"
              />
            </div>
          </div>

          <div class="roi-results">
            <div class="roi-summary">
              <div class="current-cost">
                <span class="cost-label">Current Monthly Cost</span>
                <span class="cost-value">${{ formatNumber(currentCost) }}</span>
              </div>
              <div class="ai-cost">
                <span class="cost-label">With AI Employee</span>
                <span class="cost-value ai-price">${{ formatNumber(aiCost) }}</span>
              </div>
              <div class="savings">
                <span class="savings-label">Monthly Savings</span>
                <span class="savings-value">${{ formatNumber(monthlySavings) }}</span>
              </div>
              <div class="annual-roi">
                <span class="roi-label">Annual ROI</span>
                <span class="roi-percentage">{{ roiPercentage }}%</span>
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
  name: 'AiEmployeeComparison',
  data() {
    return {
      comparisonMode: 'traditional',
      employeeCount: 100,
      avgSalary: 5000,
      processingHours: 40,
      currentCost: 8500,
      aiCost: 2500,
      monthlySavings: 6000,
      roiPercentage: 300,
      featureComparison: [
        {
          name: '24/7 Availability',
          traditional: false,
          ai: true,
          traditionalNote: 'Business hours only',
          aiNote: 'Always available'
        },
        {
          name: 'Instant Processing',
          traditional: false,
          ai: true,
          traditionalNote: 'Manual review required',
          aiNote: 'Sub-second response'
        },
        {
          name: 'Error Prevention',
          traditional: false,
          ai: true,
          traditionalNote: 'Human error prone',
          aiNote: '99.9% accuracy'
        },
        {
          name: 'Scalability',
          traditional: false,
          ai: true,
          traditionalNote: 'Requires more staff',
          aiNote: 'Scales automatically'
        },
        {
          name: 'Predictive Analytics',
          traditional: false,
          ai: true,
          traditionalNote: 'Manual analysis',
          aiNote: 'AI-powered insights'
        },
        {
          name: 'Compliance Monitoring',
          traditional: true,
          ai: true,
          traditionalNote: 'Manual checks',
          aiNote: 'Automated compliance'
        },
        {
          name: 'Data Security',
          traditional: true,
          ai: true,
          traditionalNote: 'Standard protocols',
          aiNote: 'Enhanced AI security'
        }
      ]
    }
  },
  mounted() {
    this.calculateROI()
    this.startComparisonDemo()
  },
  methods: {
    calculateROI() {
      // Simple ROI calculation based on employee count and processing efficiency
      const baseProcessingCost = (this.avgSalary * (this.processingHours / 40)) 
      this.currentCost = Math.round(baseProcessingCost * 1.5) // Including overhead and error costs
      this.aiCost = Math.round(this.employeeCount * 25) // $25 per employee for AI
      this.monthlySavings = Math.max(0, this.currentCost - this.aiCost)
      this.roiPercentage = this.aiCost > 0 ? Math.round((this.monthlySavings * 12 / this.aiCost) * 100) : 0
    },
    formatNumber(num: number) {
      return num.toLocaleString()
    },
    startComparisonDemo() {
      // Auto-toggle between traditional and AI every 4 seconds
      setInterval(() => {
        this.comparisonMode = this.comparisonMode === 'traditional' ? 'ai' : 'traditional'
      }, 4000)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Comparison Toggle */
.comparison-toggle-wrapper {
  @apply flex justify-center;
}

.comparison-toggle {
  @apply flex bg-gray-100 rounded-2xl p-2;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.1);
}

.toggle-btn {
  @apply px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center;
}

.toggle-btn:not(.active) {
  @apply text-gray-600 hover:text-gray-800;
}

.toggle-btn.active {
  @apply bg-white text-primary shadow-lg;
}

/* Comparison Grid */
.comparison-grid {
  @apply grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16;
}

.comparison-card {
  @apply bg-white rounded-3xl p-8 border border-gray-100 shadow-lg transition-all duration-300;
}

.comparison-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.comparison-title {
  @apply text-2xl font-bold text-gray-900 mb-8 text-center;
}

/* Process Comparison */
.comparison-content {
  @apply space-y-8;
}

.traditional-process, .ai-process {
  @apply transition-all duration-500 opacity-60;
}

.traditional-process.active, .ai-process.active {
  @apply opacity-100;
}

.process-header {
  @apply flex items-center gap-4 mb-6 p-4 rounded-2xl;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
}

.process-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
}

.traditional-icon {
  background: linear-gradient(135deg, #64748b, #475569);
}

.ai-icon {
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
}

.process-title {
  @apply flex-1 font-semibold text-gray-800;
}

.process-time {
  @apply font-bold text-lg;
}

.traditional-process .process-time {
  @apply text-orange-600;
}

.ai-process .process-time {
  @apply text-green-600;
}

.process-steps {
  @apply space-y-3 pl-4;
}

.step {
  @apply flex items-center text-gray-700 text-sm;
  position: relative;
}

.step::before {
  content: '';
  @apply w-2 h-2 bg-gray-400 rounded-full mr-3 flex-shrink-0;
}

.ai-process .step::before {
  @apply bg-primary;
}

/* Accuracy Comparison */
.accuracy-comparison {
  @apply space-y-6;
}

.accuracy-item {
  @apply p-6 rounded-2xl transition-all duration-300 opacity-60;
}

.accuracy-item.highlighted {
  @apply opacity-100;
}

.accuracy-item.traditional {
  @apply bg-orange-50 border border-orange-200;
}

.accuracy-item.ai {
  @apply bg-green-50 border border-green-200;
}

.accuracy-bar {
  @apply w-full h-4 bg-gray-200 rounded-full overflow-hidden mb-4;
}

.accuracy-fill {
  @apply h-full bg-orange-500 transition-all duration-1000;
}

.accuracy-fill.ai-fill {
  @apply bg-green-500;
}

.accuracy-details {
  @apply flex items-center justify-between;
}

.accuracy-percentage {
  @apply text-3xl font-bold;
}

.accuracy-item.traditional .accuracy-percentage {
  @apply text-orange-600;
}

.accuracy-item.ai .accuracy-percentage {
  @apply text-green-600;
}

.accuracy-label {
  @apply font-semibold text-gray-800;
}

.accuracy-issues, .accuracy-benefits {
  @apply flex flex-col gap-1 text-right;
}

.issue {
  @apply text-xs text-orange-600 bg-orange-100 px-2 py-1 rounded;
}

.benefit {
  @apply text-xs text-green-600 bg-green-100 px-2 py-1 rounded;
}

/* Cost Comparison */
.cost-comparison {
  @apply grid grid-cols-1 md:grid-cols-2 gap-6;
}

.cost-item {
  @apply p-6 rounded-2xl transition-all duration-300 opacity-60;
}

.cost-item.highlighted {
  @apply opacity-100;
}

.cost-item.traditional {
  @apply bg-red-50 border border-red-200;
}

.cost-item.ai {
  @apply bg-green-50 border border-green-200;
}

.cost-icon {
  @apply w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-2xl;
}

.traditional-cost {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.ai-cost {
  background: linear-gradient(135deg, #10b981, #059669);
}

.cost-amount {
  @apply text-4xl font-bold mb-2;
}

.cost-item.traditional .cost-amount {
  @apply text-red-600;
}

.cost-item.ai .cost-amount {
  @apply text-green-600;
}

.cost-label {
  @apply font-semibold text-gray-800 mb-4 block text-center;
}

.cost-breakdown {
  @apply space-y-2;
}

.cost-item-detail {
  @apply text-sm text-gray-600 flex justify-between;
}

.savings-badge {
  @apply mt-4 bg-green-500 text-white px-3 py-1 rounded-full text-center font-bold;
}

/* Feature Matrix */
.feature-matrix {
  @apply col-span-full;
}

.feature-table {
  @apply overflow-hidden rounded-2xl border border-gray-200;
}

.feature-header {
  @apply grid grid-cols-3 gap-4 p-4 bg-gray-50 font-semibold text-gray-800;
}

.feature-row {
  @apply grid grid-cols-3 gap-4 p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors duration-200;
}

.feature-name {
  @apply font-medium text-gray-800;
}

.traditional-value, .ai-value {
  @apply flex items-center gap-2;
}

.feature-note {
  @apply text-xs text-gray-500;
}

/* ROI Calculator */
.roi-inputs {
  @apply space-y-6;
}

.input-group {
  @apply space-y-2;
}

.input-label {
  @apply block font-semibold text-gray-800;
}

.roi-input {
  @apply w-full p-4 rounded-xl border border-gray-300 focus:border-primary transition-colors duration-200;
  box-shadow: 0 0 0 0 rgba(112, 58, 149, 0.2);
}

.roi-input:focus {
  box-shadow: 0 0 0 2px rgba(112, 58, 149, 0.2);
}

.roi-results {
  @apply flex items-center justify-center;
}

.roi-summary {
  @apply bg-white rounded-2xl p-8 space-y-6 w-full;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.current-cost, .ai-cost, .savings, .annual-roi {
  @apply flex justify-between items-center py-3 border-b border-gray-200;
}

.annual-roi {
  @apply border-b-0 pt-6;
}

.cost-label, .savings-label, .roi-label {
  @apply font-semibold text-gray-700;
}

.cost-value {
  @apply text-2xl font-bold text-red-600;
}

.ai-price {
  @apply text-blue-600;
}

.savings-value {
  @apply text-2xl font-bold text-green-600;
}

.roi-percentage {
  @apply text-3xl font-bold text-primary;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .comparison-grid {
    @apply grid-cols-1;
  }
  
  .cost-comparison {
    @apply grid-cols-1;
  }
}

@media screen and (max-width: 768px) {
  .comparison-card {
    @apply p-4;
  }
  
  .comparison-title {
    @apply text-xl;
  }
  
  .process-header {
    @apply flex-col text-center gap-2;
  }
  
  .accuracy-details {
    @apply flex-col items-center gap-4;
  }
  
  .feature-header, .feature-row {
    @apply grid-cols-1 gap-2;
  }
  
  .roi-calculator {
    @apply p-4;
  }
  
  .grid.grid-cols-1.lg\\:grid-cols-2 {
    @apply gap-8;
  }
}
</style>