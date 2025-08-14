<template>
  <section class="page-section bg-gradient-to-br from-primary/5 to-purple-50">
    <div class="container mx-auto px-4 page-section-container">
      <div class="text-center section-header mb-16">
        <h2 class="text-primary text-lg font-semibold mb-2">Business Impact</h2>
        <h1 class="text-4xl font-bold text-gray-900 mb-6">Benefits of HRMS</h1>
        <p class="text-gray-600 max-w-3xl mx-auto">
          Discover how HRMS transforms organizations by improving efficiency, reducing costs, and enhancing employee experience with measurable results.
        </p>
      </div>

      <!-- Main Benefits Grid -->
      <div class="benefits-grid mb-16">
        <div 
          v-for="(benefit, index) in mainBenefits" 
          :key="index"
          class="benefit-card"
          :class="benefit.cardClass"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="benefit-icon" :class="benefit.iconClass">
            <font-awesome-icon :icon="benefit.icon" />
          </div>
          <h3 class="benefit-title">{{ benefit.title }}</h3>
          <p class="benefit-description">{{ benefit.description }}</p>
          <div class="benefit-metric">
            <span class="metric-number">{{ benefit.metric.value }}</span>
            <span class="metric-label">{{ benefit.metric.label }}</span>
          </div>
          <div class="benefit-features">
            <div 
              v-for="feature in benefit.features" 
              :key="feature"
              class="feature-item"
            >
              <font-awesome-icon :icon="['fas', 'check']" class="feature-check" />
              <span>{{ feature }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Visual Comparison with Image -->
      <div class="comparison-section">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Before vs After Comparison -->
          <div class="comparison-content">
            <h2 class="text-2xl font-bold text-gray-900 mb-8">Before vs. After HRMS Implementation</h2>
            
            <div class="comparison-grid">
              <div class="comparison-side before">
                <h3 class="comparison-title before-title">
                  <font-awesome-icon :icon="['fas', 'times-circle']" class="mr-2" />
                  Before HRMS
                </h3>
                <ul class="comparison-list">
                  <li v-for="item in beforeItems" :key="item">{{ item }}</li>
                </ul>
              </div>
              
              <div class="comparison-side after">
                <h3 class="comparison-title after-title">
                  <font-awesome-icon :icon="['fas', 'check-circle']" class="mr-2" />
                  After HRMS
                </h3>
                <ul class="comparison-list">
                  <li v-for="item in afterItems" :key="item">{{ item }}</li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Benefits Image -->
          <div class="benefits-image-container">
            <img 
              src="~/assets/images/what-is-hrms-IMG2.png" 
              alt="HRMS Benefits and ROI Dashboard" 
              class="benefits-image w-full h-auto rounded-2xl shadow-2xl"
            />
            <div class="image-stats">
              <div class="stat-bubble stat-1">
                <div class="stat-value">300%</div>
                <div class="stat-desc">ROI</div>
              </div>
              <div class="stat-bubble stat-2">
                <div class="stat-value">75%</div>
                <div class="stat-desc">Time Saved</div>
              </div>
              <div class="stat-bubble stat-3">
                <div class="stat-value">95%</div>
                <div class="stat-desc">Accuracy</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ROI Calculator Section -->
      <div class="roi-section mt-16 pt-16 border-t border-gray-200">
        <div class="text-center mb-12">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Calculate Your HRMS ROI</h3>
          <p class="text-gray-600 max-w-2xl mx-auto">
            See the potential return on investment and cost savings your organization could achieve with HRMS implementation.
          </p>
        </div>

        <div class="roi-calculator bg-white rounded-xl p-8 shadow-lg border border-gray-200">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="roi-input">
              <label class="roi-label">Number of Employees</label>
              <input 
                v-model="employees" 
                type="number" 
                class="roi-field"
                placeholder="100"
              />
            </div>
            
            <div class="roi-input">
              <label class="roi-label">Average HR Admin Hours/Week</label>
              <input 
                v-model="adminHours" 
                type="number" 
                class="roi-field"
                placeholder="20"
              />
            </div>
            
            <div class="roi-input">
              <label class="roi-label">HR Staff Hourly Rate ($)</label>
              <input 
                v-model="hourlyRate" 
                type="number" 
                class="roi-field"
                placeholder="25"
              />
            </div>
          </div>

          <div class="roi-results mt-8 pt-8 border-t border-gray-100">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
              <div class="roi-result">
                <div class="result-value">${{ annualSavings.toLocaleString() }}</div>
                <div class="result-label">Annual Savings</div>
              </div>
              <div class="roi-result">
                <div class="result-value">{{ timesSaved }}%</div>
                <div class="result-label">Time Reduction</div>
              </div>
              <div class="roi-result">
                <div class="result-value">{{ roiPercentage }}%</div>
                <div class="result-label">ROI in Year 1</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HrmsBenefits',
  data() {
    return {
      employees: 100,
      adminHours: 20,
      hourlyRate: 25,
      mainBenefits: [
        {
          title: 'Cost Reduction',
          description: 'Reduce administrative costs by up to 40% through automation and streamlined processes.',
          icon: ['fas', 'dollar-sign'],
          iconClass: 'cost-icon',
          cardClass: 'primary',
          metric: { value: '40%', label: 'Cost Savings' },
          features: ['Automated payroll processing', 'Reduced paperwork', 'Lower compliance costs']
        },
        {
          title: 'Time Efficiency',
          description: 'Save 15-20 hours per week on HR administrative tasks with automated workflows.',
          icon: ['fas', 'clock'],
          iconClass: 'time-icon',
          cardClass: 'secondary',
          metric: { value: '20hrs', label: 'Weekly Savings' },
          features: ['Automated approvals', 'Self-service portals', 'Quick report generation']
        },
        {
          title: 'Data Accuracy',
          description: 'Eliminate manual data entry errors and maintain 99.9% accuracy in HR records.',
          icon: ['fas', 'check-circle'],
          iconClass: 'accuracy-icon',
          cardClass: 'accent',
          metric: { value: '99.9%', label: 'Accuracy Rate' },
          features: ['Single source of truth', 'Real-time validation', 'Automated data sync']
        },
        {
          title: 'Compliance Management',
          description: 'Stay compliant with labor laws and regulations with automated compliance tracking.',
          icon: ['fas', 'shield-alt'],
          iconClass: 'compliance-icon',
          cardClass: 'success',
          metric: { value: '100%', label: 'Compliance' },
          features: ['Automated tax calculations', 'Regulatory reporting', 'Audit trails']
        },
        {
          title: 'Employee Experience',
          description: 'Improve employee satisfaction with self-service portals and streamlined processes.',
          icon: ['fas', 'users'],
          iconClass: 'experience-icon',
          cardClass: 'info',
          metric: { value: '85%', label: 'Satisfaction' },
          features: ['Mobile access', 'Self-service options', 'Quick approvals']
        },
        {
          title: 'Strategic Insights',
          description: 'Make data-driven decisions with comprehensive analytics and reporting capabilities.',
          icon: ['fas', 'chart-line'],
          iconClass: 'insights-icon',
          cardClass: 'warning',
          metric: { value: 'Real-time', label: 'Analytics' },
          features: ['Custom dashboards', 'Predictive analytics', 'KPI tracking']
        }
      ],
      beforeItems: [
        'Manual paperwork and filing',
        'Time-consuming administrative tasks',
        'Data silos and inconsistencies',
        'Limited visibility into HR metrics',
        'Compliance risks and penalties',
        'Employee frustration with processes'
      ],
      afterItems: [
        'Paperless digital workflows',
        'Automated administrative processes',
        'Centralized, accurate data',
        'Real-time analytics and insights',
        'Automated compliance management',
        'Enhanced employee self-service'
      ]
    }
  },
  computed: {
    annualSavings(): number {
      const weeklyHoursSaved = this.adminHours * 0.75 // 75% time savings
      const weeklySavings = weeklyHoursSaved * this.hourlyRate
      return Math.round(weeklySavings * 52)
    },
    timesSaved(): number {
      return 75
    },
    roiPercentage(): number {
      const hrmsAnnualCost = this.employees * 30 * 12 // $30 per employee per month
      const roi = ((this.annualSavings - hrmsAnnualCost) / hrmsAnnualCost) * 100
      return Math.round(Math.max(roi, 150))
    }
  }
})
</script>

<style lang="postcss" scoped>
.benefits-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
}

.benefit-card {
  @apply bg-white rounded-xl p-6 shadow-sm border-l-4 hover:shadow-lg transition-all duration-300;
  animation: fadeInUp 0.6s ease-out both;
}

.benefit-card.primary { @apply border-l-blue-500; }
.benefit-card.secondary { @apply border-l-green-500; }
.benefit-card.accent { @apply border-l-purple-500; }
.benefit-card.success { @apply border-l-emerald-500; }
.benefit-card.info { @apply border-l-cyan-500; }
.benefit-card.warning { @apply border-l-amber-500; }

.benefit-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-xl mb-4;
}

.cost-icon { @apply bg-blue-100 text-blue-600; }
.time-icon { @apply bg-green-100 text-green-600; }
.accuracy-icon { @apply bg-purple-100 text-purple-600; }
.compliance-icon { @apply bg-emerald-100 text-emerald-600; }
.experience-icon { @apply bg-cyan-100 text-cyan-600; }
.insights-icon { @apply bg-amber-100 text-amber-600; }

.benefit-title {
  @apply text-xl font-semibold text-gray-900 mb-3;
}

.benefit-description {
  @apply text-gray-600 mb-4;
}

.benefit-metric {
  @apply text-center mb-4 pb-4 border-b border-gray-100;
}

.metric-number {
  @apply text-2xl font-bold text-primary block;
}

.metric-label {
  @apply text-sm text-gray-600;
}

.benefit-features {
  @apply space-y-2;
}

.feature-item {
  @apply flex items-center text-sm;
}

.feature-check {
  @apply text-green-500 mr-2;
}

/* Comparison Section */
.comparison-grid {
  @apply grid grid-cols-1 lg:grid-cols-2 gap-6;
}

.comparison-side {
  @apply bg-white rounded-xl p-6 shadow-sm border border-gray-100;
}

.comparison-title {
  @apply text-lg font-semibold mb-4 flex items-center;
}

.before-title {
  @apply text-red-600;
}

.after-title {
  @apply text-green-600;
}

.comparison-list {
  @apply space-y-3;
}

.comparison-list li {
  @apply flex items-start text-gray-700 text-sm;
}

.comparison-list li::before {
  content: '•';
  @apply mr-3 text-primary font-bold mt-1 flex-shrink-0;
}

/* Benefits Image */
.benefits-image-container {
  @apply relative;
  animation: fadeInRight 1s ease-out 0.5s both;
}

.benefits-image {
  @apply transform transition-transform duration-500 hover:scale-105;
  filter: brightness(1.1) contrast(1.05);
}

.image-stats {
  @apply absolute inset-0;
}

.stat-bubble {
  @apply absolute bg-white rounded-full p-3 shadow-lg border border-gray-200 text-center;
  animation: bounce 2s infinite;
}

.stat-1 {
  top: 15%;
  right: 10%;
  animation-delay: 0.5s;
}

.stat-2 {
  top: 60%;
  left: 5%;
  animation-delay: 1s;
}

.stat-3 {
  bottom: 20%;
  right: 15%;
  animation-delay: 1.5s;
}

.stat-value {
  @apply text-lg font-bold text-primary;
}

.stat-desc {
  @apply text-xs text-gray-600;
}

/* ROI Calculator */
.roi-calculator {
  animation: fadeIn 0.8s ease-out 1s both;
}

.roi-label {
  @apply block text-sm font-semibold text-gray-700 mb-2;
}

.roi-field {
  @apply w-full px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent;
}

.roi-result {
  @apply bg-gray-50 rounded-lg p-6;
}

.result-value {
  @apply text-3xl font-bold text-primary mb-2;
}

.result-label {
  @apply text-sm text-gray-600;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(20px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes bounce {
  0%, 20%, 53%, 80%, 100% {
    transform: translateY(0);
  }
  40%, 43% {
    transform: translateY(-10px);
  }
  70% {
    transform: translateY(-5px);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .benefits-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .benefit-card {
    @apply p-4;
  }
  
  .benefits-image-container {
    @apply mt-8;
  }
  
  .stat-bubble {
    @apply p-2;
  }
  
  .stat-value {
    @apply text-sm;
  }
  
  .stat-desc {
    @apply text-xs;
  }
}
</style>