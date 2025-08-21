<template>
  <section class="self-service-roi py-20 bg-gradient-to-b from-gray-50 to-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge badge-gradient-roi text-primary px-6 py-3 rounded-full inline-block mb-6 border border-gray-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'calculator']"
              class="mr-2 text-primary"
            />
            <span class="font-medium">ROI Calculator</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Calculate Your
          <span
            class="text-gradient-roi"
          >
            Cost Savings
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          See how RadixHR's Self-Service Portal can reduce costs, save time, and 
          improve efficiency in your organization. Get instant ROI projections.
        </p>
      </div>

      <!-- ROI Calculator Widget -->
      <div class="roi-calculator-widget max-w-6xl mx-auto">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Calculator Form -->
          <div class="calculator-form bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
            <h3 class="text-2xl font-bold text-gray-800 mb-6">Enter Your Details</h3>
            
            <div class="form-groups space-y-6">
              <!-- Number of Employees -->
              <div class="form-group">
                <label class="form-label">Number of Employees</label>
                <div class="input-container">
                  <input
                    v-model="formData.employees"
                    type="range"
                    min="10"
                    max="1000"
                    step="10"
                    class="range-slider"
                    @input="calculateROI"
                  />
                  <div class="range-value">{{ formData.employees }}</div>
                </div>
                <div class="range-labels flex justify-between text-xs text-gray-500 mt-2">
                  <span>10</span>
                  <span>1000</span>
                </div>
              </div>

              <!-- Average Salary -->
              <div class="form-group">
                <label class="form-label">Average Monthly Salary (AED)</label>
                <div class="input-container">
                  <input
                    v-model="formData.avgSalary"
                    type="range"
                    min="3000"
                    max="20000"
                    step="500"
                    class="range-slider"
                    @input="calculateROI"
                  />
                  <div class="range-value">{{ formData.avgSalary.toLocaleString() }}</div>
                </div>
                <div class="range-labels flex justify-between text-xs text-gray-500 mt-2">
                  <span>3,000</span>
                  <span>20,000</span>
                </div>
              </div>

              <!-- HR Staff Count -->
              <div class="form-group">
                <label class="form-label">HR Staff Members</label>
                <div class="input-container">
                  <input
                    v-model="formData.hrStaff"
                    type="range"
                    min="1"
                    max="20"
                    step="1"
                    class="range-slider"
                    @input="calculateROI"
                  />
                  <div class="range-value">{{ formData.hrStaff }}</div>
                </div>
                <div class="range-labels flex justify-between text-xs text-gray-500 mt-2">
                  <span>1</span>
                  <span>20+</span>
                </div>
              </div>

              <!-- Current HR System -->
              <div class="form-group">
                <label class="form-label">Current HR System</label>
                <div class="radio-group grid grid-cols-1 gap-3">
                  <label class="radio-option">
                    <input
                      v-model="formData.currentSystem"
                      type="radio"
                      value="manual"
                      @change="calculateROI"
                      class="radio-input"
                    />
                    <div class="radio-content">
                      <div class="radio-title">Manual/Excel</div>
                      <div class="radio-description">Paper forms and spreadsheets</div>
                    </div>
                  </label>
                  <label class="radio-option">
                    <input
                      v-model="formData.currentSystem"
                      type="radio"
                      value="basic"
                      @change="calculateROI"
                      class="radio-input"
                    />
                    <div class="radio-content">
                      <div class="radio-title">Basic HR Software</div>
                      <div class="radio-description">Limited self-service features</div>
                    </div>
                  </label>
                  <label class="radio-option">
                    <input
                      v-model="formData.currentSystem"
                      type="radio"
                      value="advanced"
                      @change="calculateROI"
                      class="radio-input"
                    />
                    <div class="radio-content">
                      <div class="radio-title">Advanced HR System</div>
                      <div class="radio-description">Full-featured but expensive</div>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <!-- ROI Results -->
          <div class="roi-results bg-gradient-to-br from-gray-50 to-purple-50 p-8 rounded-3xl border border-gray-200">
            <h3 class="text-2xl font-bold text-gray-800 mb-6">Your ROI Projection</h3>
            
            <!-- Main ROI Display -->
            <div class="main-roi-display mb-8">
              <div class="roi-circle relative">
                <svg class="roi-progress" viewBox="0 0 200 200">
                  <circle
                    cx="100"
                    cy="100"
                    r="85"
                    fill="none"
                    stroke="#e5e7eb"
                    stroke-width="12"
                  />
                  <circle
                    cx="100"
                    cy="100"
                    r="85"
                    fill="none"
                    stroke="url(#roi-gradient)"
                    stroke-width="12"
                    stroke-linecap="round"
                    :style="roiCircleStyle"
                    class="roi-progress-bar"
                  />
                  <defs>
                    <linearGradient id="roi-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" style="stop-color:#703a95" />
                      <stop offset="100%" style="stop-color:#9700ff" />
                    </linearGradient>
                  </defs>
                </svg>
                <div class="roi-center">
                  <div class="roi-percentage">{{ animatedROI.percentage }}%</div>
                  <div class="roi-label">Annual ROI</div>
                </div>
              </div>
            </div>

            <!-- ROI Metrics -->
            <div class="roi-metrics grid grid-cols-2 gap-4 mb-8">
              <div class="metric-card bg-white p-4 rounded-xl shadow-sm">
                <div class="metric-icon cost-savings">
                  <font-awesome-icon :icon="['fas', 'dollar-sign']" />
                </div>
                <div class="metric-value">AED {{ animatedROI.annualSavings.toLocaleString() }}</div>
                <div class="metric-label">Annual Savings</div>
              </div>

              <div class="metric-card bg-white p-4 rounded-xl shadow-sm">
                <div class="metric-icon time-savings">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <div class="metric-value">{{ animatedROI.timeSaved }}</div>
                <div class="metric-label">Hours Saved/Month</div>
              </div>

              <div class="metric-card bg-white p-4 rounded-xl shadow-sm">
                <div class="metric-icon payback">
                  <font-awesome-icon :icon="['fas', 'chart-line']" />
                </div>
                <div class="metric-value">{{ animatedROI.paybackPeriod }}</div>
                <div class="metric-label">Payback Period</div>
              </div>

              <div class="metric-card bg-white p-4 rounded-xl shadow-sm">
                <div class="metric-icon efficiency">
                  <font-awesome-icon :icon="['fas', 'rocket']" />
                </div>
                <div class="metric-value">{{ animatedROI.efficiencyGain }}%</div>
                <div class="metric-label">Efficiency Gain</div>
              </div>
            </div>

            <!-- Savings Breakdown -->
            <div class="savings-breakdown">
              <h4 class="text-lg font-semibold text-gray-800 mb-4">Savings Breakdown</h4>
              <div class="breakdown-list space-y-3">
                <div class="breakdown-item flex items-center justify-between">
                  <div class="item-label flex items-center">
                    <div class="w-3 h-3 bg-primary rounded-full mr-3"></div>
                    <span class="text-sm text-gray-600">Reduced HR Admin Time</span>
                  </div>
                  <div class="item-value text-sm font-medium text-gray-800">
                    AED {{ Math.round(calculatedROI.hrTimeSavings).toLocaleString() }}
                  </div>
                </div>

                <div class="breakdown-item flex items-center justify-between">
                  <div class="item-label flex items-center">
                    <div class="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                    <span class="text-sm text-gray-600">Faster Request Processing</span>
                  </div>
                  <div class="item-value text-sm font-medium text-gray-800">
                    AED {{ Math.round(calculatedROI.processingSpeedUp).toLocaleString() }}
                  </div>
                </div>

                <div class="breakdown-item flex items-center justify-between">
                  <div class="item-label flex items-center">
                    <div class="w-3 h-3 bg-purple-400 rounded-full mr-3"></div>
                    <span class="text-sm text-gray-600">Reduced Error Costs</span>
                  </div>
                  <div class="item-value text-sm font-medium text-gray-800">
                    AED {{ Math.round(calculatedROI.errorReduction).toLocaleString() }}
                  </div>
                </div>

                <div class="breakdown-item flex items-center justify-between">
                  <div class="item-label flex items-center">
                    <div class="w-3 h-3 bg-purple-300 rounded-full mr-3"></div>
                    <span class="text-sm text-gray-600">Paper & Storage Savings</span>
                  </div>
                  <div class="item-value text-sm font-medium text-gray-800">
                    AED {{ Math.round(calculatedROI.paperSavings).toLocaleString() }}
                  </div>
                </div>
              </div>
            </div>

            <!-- CTA Button -->
            <div class="roi-cta mt-8">
              <NuxtLink to="/contact" class="cta-button w-full">
                <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                Start Saving Today
                <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
              </NuxtLink>
            </div>
          </div>
        </div>
      </div>

      <!-- ROI Testimonials -->
      <div class="roi-testimonials mt-20">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">Real Results from Our Clients</h3>
          <p class="text-lg text-gray-600">See how other companies achieved significant ROI</p>
        </div>

        <div class="testimonials-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="testimonial-card bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div class="testimonial-header mb-4">
              <div class="company-info">
                <h4 class="text-lg font-semibold text-gray-800">Tech Solutions LLC</h4>
                <p class="text-sm text-gray-500">150 employees</p>
              </div>
            </div>
            <div class="roi-highlight text-center mb-4">
              <div class="roi-number text-3xl font-bold text-primary">387%</div>
              <div class="roi-period text-sm text-gray-600">First-year ROI</div>
            </div>
            <p class="testimonial-quote text-gray-600 text-sm italic">
              "Reduced HR workload by 60% and saved AED 180,000 annually through automation."
            </p>
          </div>

          <div class="testimonial-card bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div class="testimonial-header mb-4">
              <div class="company-info">
                <h4 class="text-lg font-semibold text-gray-800">Emirates Trading Co.</h4>
                <p class="text-sm text-gray-500">300 employees</p>
              </div>
            </div>
            <div class="roi-highlight text-center mb-4">
              <div class="roi-number text-3xl font-bold text-primary">2.8M</div>
              <div class="roi-period text-sm text-gray-600">AED saved in 2 years</div>
            </div>
            <p class="testimonial-quote text-gray-600 text-sm italic">
              "Employee satisfaction increased 40% with 24/7 self-service access."
            </p>
          </div>

          <div class="testimonial-card bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <div class="testimonial-header mb-4">
              <div class="company-info">
                <h4 class="text-lg font-semibold text-gray-800">Gulf Manufacturing</h4>
                <p class="text-sm text-gray-500">500 employees</p>
              </div>
            </div>
            <div class="roi-highlight text-center mb-4">
              <div class="roi-number text-3xl font-bold text-primary">3 Months</div>
              <div class="roi-period text-sm text-gray-600">Payback period</div>
            </div>
            <p class="testimonial-quote text-gray-600 text-sm italic">
              "Eliminated 85% of routine HR inquiries and reduced processing time by 70%."
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface FormData {
  employees: number
  avgSalary: number
  hrStaff: number
  currentSystem: string
}

interface CalculatedROI {
  annualSavings: number
  percentage: number
  timeSaved: number
  paybackPeriod: string
  efficiencyGain: number
  hrTimeSavings: number
  processingSpeedUp: number
  errorReduction: number
  paperSavings: number
}

interface AnimatedROI {
  annualSavings: number
  percentage: number
  timeSaved: number
  paybackPeriod: string
  efficiencyGain: number
}

export default Vue.extend({
  name: 'SelfServiceROI',
  data() {
    return {
      formData: {
        employees: 100,
        avgSalary: 8000,
        hrStaff: 3,
        currentSystem: 'manual'
      } as FormData,
      calculatedROI: {
        annualSavings: 0,
        percentage: 0,
        timeSaved: 0,
        paybackPeriod: '3 months',
        efficiencyGain: 0,
        hrTimeSavings: 0,
        processingSpeedUp: 0,
        errorReduction: 0,
        paperSavings: 0
      } as CalculatedROI,
      animatedROI: {
        annualSavings: 0,
        percentage: 0,
        timeSaved: 0,
        paybackPeriod: '3 months',
        efficiencyGain: 0
      } as AnimatedROI,
      isVisible: false
    }
  },
  computed: {
    roiCircleStyle(): { strokeDasharray: string; strokeDashoffset: number; transition: string } {
      const circumference = 2 * Math.PI * 85
      const offset = circumference - (this.animatedROI.percentage / 100) * circumference
      return {
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset: offset,
        transition: 'stroke-dashoffset 2s ease-out'
      }
    }
  },
  mounted() {
    this.calculateROI()
    this.observeVisibility()
  },
  methods: {
    observeVisibility() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible = true
            this.animateROIValues()
          }
        })
      }, { threshold: 0.3 })

      observer.observe(this.$el)
    },
    calculateROI() {
      const { employees, avgSalary, hrStaff, currentSystem } = this.formData
      
      // Base calculations
      const annualSalaryPerEmployee = avgSalary * 12
      const totalPayroll = employees * annualSalaryPerEmployee
      
      // System multipliers based on current setup
      const systemMultipliers = {
        manual: 1.0,
        basic: 0.7,
        advanced: 0.4
      }
      
      const baseMultiplier = systemMultipliers[currentSystem as keyof typeof systemMultipliers] || 1.0
      
      // Calculate savings
      const hrTimeSavings = (hrStaff * avgSalary * 12 * 0.4) * baseMultiplier // 40% time reduction
      const processingSpeedUp = (employees * 2 * 12) * baseMultiplier // AED 2 per request saved
      const errorReduction = (totalPayroll * 0.001) * baseMultiplier // 0.1% error cost reduction
      const paperSavings = (employees * 50) * baseMultiplier // AED 50 per employee annually
      
      const annualSavings = hrTimeSavings + processingSpeedUp + errorReduction + paperSavings
      const investmentCost = employees * 120 // AED 120 per employee annually
      const netSavings = annualSavings - investmentCost
      const percentage = Math.round((netSavings / investmentCost) * 100)
      
      // Calculate other metrics
      const timeSaved = Math.round(hrStaff * 40 * baseMultiplier) // Hours per month
      const efficiencyGain = Math.round(65 * baseMultiplier)
      const paybackPeriod = percentage > 200 ? '2 months' : percentage > 100 ? '3 months' : '6 months'
      
      this.calculatedROI = {
        annualSavings: Math.max(0, annualSavings),
        percentage: Math.max(0, percentage),
        timeSaved,
        paybackPeriod,
        efficiencyGain,
        hrTimeSavings,
        processingSpeedUp,
        errorReduction,
        paperSavings
      }
      
      if (this.isVisible) {
        this.animateROIValues()
      }
    },
    animateROIValues() {
      const duration = 2000
      const startTime = Date.now()
      const startValues = { ...this.animatedROI }
      const targetValues = { ...this.calculatedROI }
      
      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        const easeOut = 1 - Math.pow(1 - progress, 3)
        
        this.animatedROI.annualSavings = Math.round(
          startValues.annualSavings + (targetValues.annualSavings - startValues.annualSavings) * easeOut
        )
        this.animatedROI.percentage = Math.round(
          startValues.percentage + (targetValues.percentage - startValues.percentage) * easeOut
        )
        this.animatedROI.timeSaved = Math.round(
          startValues.timeSaved + (targetValues.timeSaved - startValues.timeSaved) * easeOut
        )
        this.animatedROI.efficiencyGain = Math.round(
          startValues.efficiencyGain + (targetValues.efficiencyGain - startValues.efficiencyGain) * easeOut
        )
        this.animatedROI.paybackPeriod = targetValues.paybackPeriod
        
        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }
      
      animate()
    }
  }
})
</script>

<style lang="postcss" scoped>
/* ROI Calculator Widget */
.roi-calculator-widget {
  animation: widget-appear 1s ease-out;
}

@keyframes widget-appear {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Form Styles */
.form-label {
  @apply block text-sm font-semibold text-gray-700 mb-3;
}

.input-container {
  @apply relative mb-2;
}

.range-slider {
  @apply w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer;
  background-image: linear-gradient(to right, #703a95, #9700ff);
  background-size: 0% 100%;
  background-repeat: no-repeat;
  transition: background-size 0.3s ease;
}

.range-slider::-webkit-slider-thumb {
  @apply appearance-none w-6 h-6 rounded-full bg-white border-4 cursor-pointer;
  border-color: #703a95;
  box-shadow: 0 2px 8px rgba(112, 58, 149, 0.3);
}

.range-slider::-moz-range-thumb {
  @apply w-6 h-6 rounded-full bg-white border-4 cursor-pointer;
  border-color: #703a95;
  box-shadow: 0 2px 8px rgba(112, 58, 149, 0.3);
}

.range-value {
  @apply absolute -top-10 left-1/2 transform -translate-x-1/2 bg-primary text-white px-3 py-1 rounded-lg text-sm font-semibold;
}

.range-value::after {
  content: '';
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  border: 4px solid transparent;
  border-top-color: #532b6e;
}

/* Radio Options */
.radio-group {
  @apply space-y-2;
}

.radio-option {
  @apply flex items-start p-4 border border-gray-200 rounded-xl cursor-pointer transition-all duration-300;
}

.radio-option:hover {
  @apply border-purple-300 bg-purple-50;
}

.radio-input {
  @apply mt-1 mr-3;
}

.radio-input:checked + .radio-content {
  @apply text-primary;
}

.radio-option:has(.radio-input:checked) {
  @apply border-primary bg-purple-50;
}

.radio-title {
  @apply font-semibold text-gray-800 mb-1;
}

.radio-description {
  @apply text-sm text-gray-600;
}

/* ROI Results */
.main-roi-display {
  @apply flex justify-center;
}

.roi-circle {
  position: relative;
  width: 200px;
  height: 200px;
}

.roi-progress {
  width: 100%;
  height: 100%;
  transform: rotate(-90deg);
}

.roi-progress-bar {
  transition: stroke-dashoffset 2s ease-out;
  transition-delay: 0.5s;
}

.roi-center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.roi-percentage {
  @apply text-4xl font-bold;
  background: linear-gradient(135deg, #703a95, #9700ff);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.roi-label {
  @apply text-sm text-gray-600 mt-1;
}

/* Metric Cards */
.metric-card {
  @apply text-center transition-all duration-300;
}

.metric-card:hover {
  @apply transform -translate-y-2 shadow-lg;
}

.metric-icon {
  @apply w-10 h-10 rounded-xl mx-auto mb-3 flex items-center justify-center text-white text-sm;
}

.cost-savings {
  @apply bg-primary;
}

.time-savings {
  @apply bg-blue-500;
}

.payback {
  @apply bg-purple-500;
}

.efficiency {
  @apply bg-orange-500;
}

.metric-value {
  @apply text-xl font-bold text-gray-800 mb-1;
}

.metric-label {
  @apply text-xs text-gray-600;
}

/* Savings Breakdown */
.breakdown-item {
  @apply transition-all duration-200;
}

.breakdown-item:hover {
  @apply transform translate-x-2;
}

/* CTA Button */
.cta-button {
  @apply flex items-center justify-center px-8 py-4 text-white rounded-xl font-semibold transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(135deg, #703a95, #9700ff);
  background: -webkit-linear-gradient(135deg, #703a95, #9700ff);
  background: -moz-linear-gradient(135deg, #703a95, #9700ff);
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.3);
}

.cta-button:hover {
  background: linear-gradient(135deg, #532b6e, #703a95);
  background: -webkit-linear-gradient(135deg, #532b6e, #703a95);
  background: -moz-linear-gradient(135deg, #532b6e, #703a95);
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.5);
}

/* Testimonial Cards */
.testimonial-card {
  @apply transition-all duration-300;
  opacity: 0;
  transform: translateY(30px);
  animation: testimonial-appear 0.8s ease-out forwards;
}

.testimonial-card:nth-child(1) { animation-delay: 0.2s; }
.testimonial-card:nth-child(2) { animation-delay: 0.4s; }
.testimonial-card:nth-child(3) { animation-delay: 0.6s; }

@keyframes testimonial-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.testimonial-card:hover {
  @apply transform -translate-y-2 shadow-xl;
}

.roi-number {
  transition: transform 0.3s ease;
}

.testimonial-card:hover .roi-number {
  transform: scale(1.1);
}

/* Production-Safe Gradients */
.badge-gradient-roi {
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.1), rgba(151, 0, 255, 0.1));
  background: -webkit-linear-gradient(135deg, rgba(112, 58, 149, 0.1), rgba(151, 0, 255, 0.1));
  background: -moz-linear-gradient(135deg, rgba(112, 58, 149, 0.1), rgba(151, 0, 255, 0.1));
}

.text-gradient-roi {
  background: linear-gradient(135deg, #703a95, #9700ff);
  background: -webkit-linear-gradient(135deg, #703a95, #9700ff);
  background: -moz-linear-gradient(135deg, #703a95, #9700ff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  /* Fallback color */
  color: #703a95;
}

/* Ensure gradient works in all browsers */
@supports not (-webkit-background-clip: text) {
  .text-gradient-roi {
    color: #703a95;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .roi-calculator-widget {
    @apply grid-cols-1 gap-6;
  }
  
  .roi-metrics {
    @apply grid-cols-2 gap-3;
  }
  
  .testimonials-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
}

@media screen and (max-width: 768px) {
  .calculator-form,
  .roi-results {
    @apply p-6;
  }
  
  .roi-circle {
    width: 150px;
    height: 150px;
  }
  
  .roi-percentage {
    @apply text-3xl;
  }
  
  .roi-metrics {
    @apply grid-cols-1 gap-4;
  }
  
  .testimonials-grid {
    @apply grid-cols-1;
  }
  
  .range-value {
    @apply text-xs px-2 py-1;
  }
}
</style>