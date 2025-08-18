<template>
  <section class="digital-management-section py-16 bg-gradient-to-br from-cyan-50 to-blue-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-block mb-4">
            <span class="bg-cyan-100 text-cyan-800 px-6 py-2 rounded-full text-sm font-semibold flex items-center">
              <font-awesome-icon :icon="['fas', 'laptop-code']" class="mr-2" />
              Digital Holiday Management Solutions
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Streamline with
            <span class="text-gradient-safe">Digital Solutions</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Transform your holiday management with cutting-edge digital tools and automation. 
            From AI-powered scheduling to seamless integrations, discover how technology can revolutionize your HR processes.
          </p>
        </div>

        <!-- Digital Solutions Overview -->
        <div class="solutions-overview mb-16">
          <div class="overview-grid">
            <div v-for="solution in digitalSolutions" :key="solution.id" class="solution-card">
              <div class="solution-header">
                <div class="solution-icon">
                  <font-awesome-icon :icon="solution.icon" />
                </div>
                <div class="solution-badge" :class="solution.category">
                  {{ solution.categoryName }}
                </div>
              </div>
              
              <div class="solution-content">
                <h3 class="solution-title">{{ solution.title }}</h3>
                <p class="solution-description">{{ solution.description }}</p>
                
                <div class="solution-features">
                  <h4 class="features-title">Key Features:</h4>
                  <ul class="features-list">
                    <li v-for="feature in solution.features" :key="feature">
                      <font-awesome-icon :icon="['fas', 'check']" class="feature-check" />
                      {{ feature }}
                    </li>
                  </ul>
                </div>
                
                <div class="solution-benefits">
                  <div class="benefit-item">
                    <span class="benefit-label">Time Saved:</span>
                    <span class="benefit-value">{{ solution.timeSaved }}</span>
                  </div>
                  <div class="benefit-item">
                    <span class="benefit-label">ROI:</span>
                    <span class="benefit-value">{{ solution.roi }}</span>
                  </div>
                </div>
              </div>
              
              <div class="solution-actions">
                <button class="solution-btn primary" @click="learnMore(solution)">
                  <font-awesome-icon :icon="['fas', 'info-circle']" class="mr-2" />
                  Learn More
                </button>
                <button class="solution-btn secondary" @click="requestDemo(solution)">
                  <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
                  View Demo
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Integration Ecosystem -->
        <div class="integration-section mb-16">
          <div class="integration-header">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">
              Seamless Integration Ecosystem
            </h3>
            <p class="text-gray-600 mb-8">
              Connect with your existing tools and systems for a unified holiday management experience.
            </p>
          </div>

          <div class="integration-grid">
            <div class="integration-category" v-for="category in integrationCategories" :key="category.id">
              <div class="category-header">
                <div class="category-icon">
                  <font-awesome-icon :icon="category.icon" />
                </div>
                <h4 class="category-title">{{ category.title }}</h4>
              </div>
              
              <div class="integration-tools">
                <div v-for="tool in category.tools" :key="tool.id" class="tool-item">
                  <div class="tool-logo">
                    <div class="tool-placeholder">{{ tool.name.charAt(0) }}</div>
                  </div>
                  <div class="tool-info">
                    <div class="tool-name">{{ tool.name }}</div>
                    <div class="tool-type">{{ tool.type }}</div>
                  </div>
                  <div class="tool-status" :class="tool.status">
                    {{ tool.statusText }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- AI-Powered Features -->
        <div class="ai-features-section mb-16">
          <div class="ai-features-card">
            <div class="ai-header">
              <div class="ai-icon">
                <font-awesome-icon :icon="['fas', 'robot']" />
              </div>
              <div class="ai-content">
                <h3 class="text-2xl font-bold text-gray-900 mb-2">
                  AI-Powered Holiday Intelligence
                </h3>
                <p class="text-gray-600">
                  Leverage artificial intelligence to optimize your holiday planning and management processes.
                </p>
              </div>
            </div>

            <div class="ai-features-grid">
              <div v-for="aiFeature in aiFeatures" :key="aiFeature.id" class="ai-feature-item">
                <div class="ai-feature-icon">
                  <font-awesome-icon :icon="aiFeature.icon" />
                </div>
                <div class="ai-feature-content">
                  <h4 class="ai-feature-title">{{ aiFeature.title }}</h4>
                  <p class="ai-feature-description">{{ aiFeature.description }}</p>
                  <div class="ai-feature-example">
                    <strong>Example:</strong> {{ aiFeature.example }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Mobile & Remote Work Solutions -->
        <div class="mobile-solutions-section mb-16">
          <div class="mobile-header">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">
              Mobile & Remote Work Solutions
            </h3>
            <p class="text-gray-600 mb-8">
              Enable seamless holiday management for distributed teams and mobile workforces.
            </p>
          </div>

          <div class="mobile-features-grid">
            <div class="mobile-feature" v-for="feature in mobileFeatures" :key="feature.id">
              <div class="mobile-feature-visual">
                <div class="mobile-mockup">
                  <div class="mobile-screen">
                    <div class="mobile-content">
                      <font-awesome-icon :icon="feature.icon" class="mobile-icon" />
                      <div class="mobile-title">{{ feature.title }}</div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="mobile-feature-info">
                <h4 class="mobile-feature-title">{{ feature.title }}</h4>
                <p class="mobile-feature-description">{{ feature.description }}</p>
                
                <div class="mobile-feature-benefits">
                  <div class="mobile-benefit" v-for="benefit in feature.benefits" :key="benefit">
                    <font-awesome-icon :icon="['fas', 'star']" class="benefit-star" />
                    {{ benefit }}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Implementation Roadmap -->
        <div class="implementation-section mb-16">
          <div class="implementation-card">
            <div class="implementation-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                Digital Transformation Roadmap
              </h3>
              <p class="text-gray-600 mb-8">
                A strategic approach to implementing digital holiday management solutions in your organization.
              </p>
            </div>

            <div class="roadmap-timeline">
              <div v-for="(phase, index) in implementationPhases" :key="phase.id" class="roadmap-phase">
                <div class="phase-marker">
                  <div class="phase-number">{{ index + 1 }}</div>
                  <div class="phase-connector" v-if="index < implementationPhases.length - 1"></div>
                </div>
                
                <div class="phase-content">
                  <div class="phase-header">
                    <h4 class="phase-title">{{ phase.title }}</h4>
                    <div class="phase-duration">{{ phase.duration }}</div>
                  </div>
                  
                  <p class="phase-description">{{ phase.description }}</p>
                  
                  <div class="phase-deliverables">
                    <h5 class="deliverables-title">Key Deliverables:</h5>
                    <ul class="deliverables-list">
                      <li v-for="deliverable in phase.deliverables" :key="deliverable">
                        {{ deliverable }}
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- ROI Calculator -->
        <div class="roi-calculator-section">
          <div class="roi-calculator-card">
            <div class="roi-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                Digital Solution ROI Calculator
              </h3>
              <p class="text-gray-600 mb-6">
                Calculate the potential return on investment for implementing digital holiday management solutions.
              </p>
            </div>

            <div class="roi-calculator">
              <div class="calculator-inputs">
                <div class="input-group">
                  <label class="input-label">Number of Employees:</label>
                  <input 
                    type="number" 
                    v-model.number="roiInputs.employees"
                    class="calculator-input"
                    placeholder="Enter number of employees"
                  />
                </div>
                
                <div class="input-group">
                  <label class="input-label">Average Hourly Rate ($):</label>
                  <input 
                    type="number" 
                    v-model.number="roiInputs.hourlyRate"
                    class="calculator-input"
                    placeholder="Enter average hourly rate"
                  />
                </div>
                
                <div class="input-group">
                  <label class="input-label">Hours Spent on Holiday Admin/Month:</label>
                  <input 
                    type="number" 
                    v-model.number="roiInputs.adminHours"
                    class="calculator-input"
                    placeholder="Enter admin hours per month"
                  />
                </div>
              </div>

              <div class="calculator-results" v-if="roiResults.annualSavings > 0">
                <div class="results-grid">
                  <div class="result-item">
                    <div class="result-value">${{ formatNumber(roiResults.annualSavings) }}</div>
                    <div class="result-label">Annual Time Savings</div>
                  </div>
                  
                  <div class="result-item">
                    <div class="result-value">{{ roiResults.paybackMonths }} months</div>
                    <div class="result-label">Payback Period</div>
                  </div>
                  
                  <div class="result-item">
                    <div class="result-value">{{ roiResults.roiPercentage }}%</div>
                    <div class="result-label">3-Year ROI</div>
                  </div>
                  
                  <div class="result-item">
                    <div class="result-value">{{ roiResults.hoursPerYear }}h</div>
                    <div class="result-label">Hours Saved Annually</div>
                  </div>
                </div>
              </div>

              <button class="calculate-btn" @click="calculateROI">
                <font-awesome-icon :icon="['fas', 'calculator']" class="mr-2" />
                Calculate ROI
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface DigitalSolution {
  id: string
  title: string
  description: string
  icon: string[]
  category: string
  categoryName: string
  features: string[]
  timeSaved: string
  roi: string
}

interface IntegrationCategory {
  id: string
  title: string
  icon: string[]
  tools: IntegrationTool[]
}

interface IntegrationTool {
  id: string
  name: string
  type: string
  status: string
  statusText: string
}

interface AIFeature {
  id: string
  title: string
  description: string
  icon: string[]
  example: string
}

interface MobileFeature {
  id: string
  title: string
  description: string
  icon: string[]
  benefits: string[]
}

interface ImplementationPhase {
  id: string
  title: string
  duration: string
  description: string
  deliverables: string[]
}

interface ROIInputs {
  employees: number
  hourlyRate: number
  adminHours: number
}

interface ROIResults {
  annualSavings: number
  paybackMonths: number
  roiPercentage: number
  hoursPerYear: number
}

export default Vue.extend({
  name: 'Digital2024HolidayManagement',
  data() {
    return {
      roiInputs: {
        employees: 100,
        hourlyRate: 25,
        adminHours: 10
      } as ROIInputs,
      roiResults: {
        annualSavings: 0,
        paybackMonths: 0,
        roiPercentage: 0,
        hoursPerYear: 0
      } as ROIResults,
      digitalSolutions: [
        {
          id: 'automated-scheduling',
          title: 'Automated Holiday Scheduling',
          description: 'AI-powered scheduling system that automatically manages holiday requests and workforce coverage.',
          icon: ['fas', 'calendar-alt'],
          category: 'automation',
          categoryName: 'Automation',
          features: [
            'Intelligent conflict resolution',
            'Automatic coverage planning',
            'Real-time availability tracking',
            'Predictive staffing analytics'
          ],
          timeSaved: '75%',
          roi: '340%'
        },
        {
          id: 'mobile-app',
          title: 'Mobile Holiday Management',
          description: 'Comprehensive mobile application for employees and managers to handle holiday requests on-the-go.',
          icon: ['fas', 'mobile-alt'],
          category: 'mobile',
          categoryName: 'Mobile',
          features: [
            'Push notifications for requests',
            'Offline request submission',
            'Team calendar integration',
            'Manager approval workflow'
          ],
          timeSaved: '60%',
          roi: '280%'
        },
        {
          id: 'analytics-dashboard',
          title: 'Holiday Analytics Dashboard',
          description: 'Advanced analytics and reporting tools to track holiday patterns and optimize planning.',
          icon: ['fas', 'chart-bar'],
          category: 'analytics',
          categoryName: 'Analytics',
          features: [
            'Predictive holiday analytics',
            'Custom reporting tools',
            'Trend analysis and forecasting',
            'Cost impact visualization'
          ],
          timeSaved: '50%',
          roi: '220%'
        },
        {
          id: 'integration-hub',
          title: 'HR System Integration Hub',
          description: 'Seamless integration with existing HR, payroll, and scheduling systems.',
          icon: ['fas', 'plug'],
          category: 'integration',
          categoryName: 'Integration',
          features: [
            'API-first architecture',
            'Real-time data synchronization',
            'Custom integration support',
            'Multi-system compatibility'
          ],
          timeSaved: '65%',
          roi: '300%'
        }
      ] as DigitalSolution[],
      integrationCategories: [
        {
          id: 'hr-systems',
          title: 'HR Management Systems',
          icon: ['fas', 'users-cog'],
          tools: [
            { id: 'workday', name: 'Workday', type: 'HRIS', status: 'available', statusText: 'Available' },
            { id: 'bamboo', name: 'BambooHR', type: 'HRIS', status: 'available', statusText: 'Available' },
            { id: 'adp', name: 'ADP', type: 'Payroll', status: 'available', statusText: 'Available' },
            { id: 'successfactors', name: 'SuccessFactors', type: 'HRIS', status: 'coming-soon', statusText: 'Coming Soon' }
          ]
        },
        {
          id: 'scheduling',
          title: 'Scheduling & Planning',
          icon: ['fas', 'clock'],
          tools: [
            { id: 'deputy', name: 'Deputy', type: 'Scheduling', status: 'available', statusText: 'Available' },
            { id: 'when-to-work', name: 'When I Work', type: 'Scheduling', status: 'available', statusText: 'Available' },
            { id: 'shiftboard', name: 'Shiftboard', type: 'Workforce', status: 'beta', statusText: 'Beta' },
            { id: 'kronos', name: 'Kronos', type: 'Workforce', status: 'available', statusText: 'Available' }
          ]
        },
        {
          id: 'communication',
          title: 'Communication Tools',
          icon: ['fas', 'comments'],
          tools: [
            { id: 'slack', name: 'Slack', type: 'Messaging', status: 'available', statusText: 'Available' },
            { id: 'teams', name: 'Microsoft Teams', type: 'Collaboration', status: 'available', statusText: 'Available' },
            { id: 'outlook', name: 'Outlook', type: 'Email', status: 'available', statusText: 'Available' },
            { id: 'google-workspace', name: 'Google Workspace', type: 'Productivity', status: 'available', statusText: 'Available' }
          ]
        }
      ] as IntegrationCategory[],
      aiFeatures: [
        {
          id: 'predictive-planning',
          title: 'Predictive Holiday Planning',
          description: 'AI analyzes historical data to predict holiday request patterns and recommend optimal staffing strategies.',
          icon: ['fas', 'crystal-ball'],
          example: 'System predicts 40% of staff will request Christmas week off and suggests early hiring of temporary workers.'
        },
        {
          id: 'smart-scheduling',
          title: 'Smart Conflict Resolution',
          description: 'Automatically resolves scheduling conflicts using fairness algorithms and business priority rules.',
          icon: ['fas', 'balance-scale'],
          example: 'When multiple employees request the same day off, AI suggests alternative dates or coverage solutions.'
        },
        {
          id: 'sentiment-analysis',
          title: 'Employee Sentiment Analysis',
          description: 'Monitors employee satisfaction with holiday policies through feedback analysis and sentiment tracking.',
          icon: ['fas', 'heart'],
          example: 'Identifies decreasing satisfaction with current policy and recommends adjustments before issues escalate.'
        },
        {
          id: 'cost-optimization',
          title: 'Cost Optimization Engine',
          description: 'Minimizes holiday-related costs while maintaining employee satisfaction and operational requirements.',
          icon: ['fas', 'dollar-sign'],
          example: 'Suggests optimal mix of full-time and temporary staff to reduce overtime costs during holiday periods.'
        }
      ] as AIFeature[],
      mobileFeatures: [
        {
          id: 'instant-requests',
          title: 'Instant Holiday Requests',
          description: 'Submit and track holiday requests instantly from any mobile device with real-time status updates.',
          icon: ['fas', 'paper-plane'],
          benefits: [
            'Submit requests in seconds',
            'Real-time approval notifications',
            'Attachment support for documentation',
            'Offline request queuing'
          ]
        },
        {
          id: 'team-calendar',
          title: 'Team Holiday Calendar',
          description: 'View team availability and holiday schedules in an intuitive mobile calendar interface.',
          icon: ['fas', 'calendar-check'],
          benefits: [
            'Visual team availability overview',
            'Drag-and-drop scheduling',
            'Conflict detection alerts',
            'Multi-team view support'
          ]
        },
        {
          id: 'manager-dashboard',
          title: 'Manager Mobile Dashboard',
          description: 'Comprehensive management tools for approving requests and monitoring team coverage.',
          icon: ['fas', 'tachometer-alt'],
          benefits: [
            'One-tap approval/rejection',
            'Coverage gap alerts',
            'Team analytics at a glance',
            'Emergency contact features'
          ]
        }
      ] as MobileFeature[],
      implementationPhases: [
        {
          id: 'phase-1',
          title: 'Assessment & Planning',
          duration: '2-4 weeks',
          description: 'Comprehensive analysis of current processes and system requirements.',
          deliverables: [
            'Current state assessment report',
            'Technical requirements specification',
            'Integration architecture plan',
            'Project timeline and milestones'
          ]
        },
        {
          id: 'phase-2',
          title: 'System Configuration',
          duration: '4-6 weeks',
          description: 'Setup and configuration of digital holiday management platform.',
          deliverables: [
            'Configured holiday management system',
            'User roles and permissions setup',
            'Holiday calendars and policies imported',
            'Initial testing and validation'
          ]
        },
        {
          id: 'phase-3',
          title: 'Integration & Testing',
          duration: '3-5 weeks',
          description: 'Integration with existing systems and comprehensive testing.',
          deliverables: [
            'Completed system integrations',
            'Data migration and validation',
            'User acceptance testing results',
            'Performance and security testing'
          ]
        },
        {
          id: 'phase-4',
          title: 'Training & Rollout',
          duration: '2-3 weeks',
          description: 'User training and phased system rollout to organization.',
          deliverables: [
            'User training materials and sessions',
            'Phased rollout plan execution',
            'Support documentation and guides',
            'Go-live support and monitoring'
          ]
        }
      ] as ImplementationPhase[]
    }
  },
  computed: {
    roiCalculated(): boolean {
      return this.roiResults.annualSavings > 0
    }
  },
  methods: {
    learnMore(solution: DigitalSolution) {
      console.log('Learning more about:', solution.title)
    },
    requestDemo(solution: DigitalSolution) {
      console.log('Requesting demo for:', solution.title)
    },
    calculateROI() {
      const { employees, hourlyRate, adminHours } = this.roiInputs
      
      if (employees > 0 && hourlyRate > 0 && adminHours > 0) {
        // Calculate annual time savings (assuming 75% reduction in admin time)
        const monthlyCost = employees * hourlyRate * adminHours
        const annualCost = monthlyCost * 12
        const timeSavingsPercent = 0.75
        const annualSavings = annualCost * timeSavingsPercent
        
        // Assuming implementation cost of $50 per employee
        const implementationCost = employees * 50
        const paybackMonths = Math.ceil(implementationCost / (annualSavings / 12))
        
        // 3-year ROI calculation
        const threeYearSavings = annualSavings * 3
        const roiPercentage = Math.round(((threeYearSavings - implementationCost) / implementationCost) * 100)
        
        // Hours saved per year
        const hoursPerYear = Math.round(employees * adminHours * 12 * timeSavingsPercent)
        
        this.roiResults = {
          annualSavings: Math.round(annualSavings),
          paybackMonths,
          roiPercentage,
          hoursPerYear
        }
      }
    },
    formatNumber(num: number): string {
      return num.toLocaleString()
    }
  },
  mounted() {
    this.calculateROI()
  }
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe - Production compatible */
.text-gradient-safe {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #703a95 !important;
    background: none !important;
  }
}

/* Solutions Overview */
.solutions-overview {
  @apply mb-16;
}

.overview-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-8;
}

.solution-card {
  @apply bg-white rounded-2xl p-6 border border-gray-200 shadow-sm transition-all duration-300 hover:shadow-lg;
  @apply flex flex-col;
  min-height: 400px;
}

.solution-card:hover {
  transform: translateY(-2px);
}

.solution-header {
  @apply flex items-center justify-between mb-4;
}

.solution-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
  background: linear-gradient(135deg, #06b6d4, #3b82f6) !important;
}

.solution-badge {
  @apply px-3 py-1 rounded-full text-xs font-semibold;
}

.solution-badge.automation {
  @apply bg-green-100 text-green-800;
}

.solution-badge.mobile {
  @apply bg-blue-100 text-blue-800;
}

.solution-badge.analytics {
  @apply bg-purple-100 text-purple-800;
}

.solution-badge.integration {
  @apply bg-orange-100 text-orange-800;
}

.solution-content {
  @apply flex-1 flex flex-col;
}

.solution-title {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.solution-description {
  @apply text-gray-600 mb-4;
}

.solution-features {
  @apply mb-4;
}

.features-title {
  @apply text-sm font-semibold text-gray-900 mb-2;
}

.features-list {
  @apply space-y-1;
}

.features-list li {
  @apply flex items-center space-x-2 text-sm text-gray-600;
}

.feature-check {
  @apply text-green-500 flex-shrink-0;
}

.solution-benefits {
  @apply flex space-x-4 mb-6 p-3 bg-gray-50 rounded-lg;
}

.benefit-item {
  @apply flex-1 text-center;
}

.benefit-label {
  @apply block text-xs text-gray-500 mb-1;
}

.benefit-value {
  @apply text-lg font-bold text-cyan-600;
}

.solution-actions {
  @apply flex space-x-3 mt-auto;
}

.solution-btn {
  @apply flex-1 py-2 px-4 rounded-lg font-medium text-sm transition-all duration-300 min-h-[44px] flex items-center justify-center;
}

.solution-btn.primary {
  background: linear-gradient(135deg, #06b6d4, #3b82f6) !important;
  color: white !important;
}

.solution-btn.primary:hover {
  background: linear-gradient(135deg, #0891b2, #2563eb) !important;
  transform: translateY(-1px);
}

.solution-btn.secondary {
  @apply bg-white border border-cyan-300 text-cyan-700 hover:bg-cyan-50;
}

/* Integration Section */
.integration-grid {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-8;
}

.integration-category {
  @apply bg-white rounded-2xl p-6 border border-gray-200;
}

.category-header {
  @apply flex items-center space-x-3 mb-6;
}

.category-icon {
  @apply w-10 h-10 rounded-lg flex items-center justify-center text-white;
  background: linear-gradient(135deg, #06b6d4, #3b82f6) !important;
}

.category-title {
  @apply text-lg font-bold text-gray-900;
}

.integration-tools {
  @apply space-y-4;
}

.tool-item {
  @apply flex items-center space-x-3 p-3 bg-gray-50 rounded-lg;
}

.tool-logo {
  @apply flex-shrink-0;
}

.tool-placeholder {
  @apply w-8 h-8 rounded bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-white text-sm font-bold;
}

.tool-info {
  @apply flex-1;
}

.tool-name {
  @apply font-semibold text-gray-900;
}

.tool-type {
  @apply text-xs text-gray-500;
}

.tool-status {
  @apply px-2 py-1 rounded text-xs font-semibold;
}

.tool-status.available {
  @apply bg-green-100 text-green-800;
}

.tool-status.beta {
  @apply bg-yellow-100 text-yellow-800;
}

.tool-status.coming-soon {
  @apply bg-gray-100 text-gray-600;
}

/* AI Features */
.ai-features-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200;
}

.ai-header {
  @apply flex items-center space-x-4 mb-8;
}

.ai-icon {
  @apply w-16 h-16 rounded-xl flex items-center justify-center text-white text-2xl;
  background: linear-gradient(135deg, #06b6d4, #3b82f6) !important;
}

.ai-features-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-6;
}

.ai-feature-item {
  @apply bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border border-cyan-200;
}

.ai-feature-icon {
  @apply w-10 h-10 rounded-lg flex items-center justify-center text-white mb-4;
  background: linear-gradient(135deg, #06b6d4, #3b82f6) !important;
}

.ai-feature-title {
  @apply text-lg font-bold text-gray-900 mb-2;
}

.ai-feature-description {
  @apply text-gray-600 mb-3;
}

.ai-feature-example {
  @apply text-sm text-cyan-700 bg-white p-3 rounded-lg;
}

/* Mobile Features */
.mobile-features-grid {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-8;
}

.mobile-feature {
  @apply bg-white rounded-2xl p-6 border border-gray-200;
}

.mobile-feature-visual {
  @apply flex justify-center mb-6;
}

.mobile-mockup {
  @apply relative;
}

.mobile-screen {
  @apply w-32 h-56 bg-gray-900 rounded-2xl p-2;
}

.mobile-content {
  @apply w-full h-full bg-white rounded-xl flex flex-col items-center justify-center;
}

.mobile-icon {
  @apply text-2xl text-cyan-600 mb-2;
}

.mobile-title {
  @apply text-xs font-semibold text-gray-900 text-center;
}

.mobile-feature-title {
  @apply text-lg font-bold text-gray-900 mb-3;
}

.mobile-feature-description {
  @apply text-gray-600 mb-4;
}

.mobile-feature-benefits {
  @apply space-y-2;
}

.mobile-benefit {
  @apply flex items-center space-x-2 text-sm text-gray-700;
}

.benefit-star {
  @apply text-yellow-500 flex-shrink-0;
}

/* Implementation Section */
.implementation-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200;
}

.roadmap-timeline {
  @apply space-y-8;
}

.roadmap-phase {
  @apply flex items-start space-x-6;
}

.phase-marker {
  @apply relative flex-shrink-0;
}

.phase-number {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white font-bold;
  background: linear-gradient(135deg, #06b6d4, #3b82f6) !important;
}

.phase-connector {
  @apply absolute top-12 left-1/2 w-0.5 h-16 bg-gradient-to-b from-cyan-400 to-blue-500 transform -translate-x-1/2;
}

.phase-content {
  @apply bg-gray-50 rounded-xl p-6 flex-1;
}

.phase-header {
  @apply flex justify-between items-start mb-3;
}

.phase-title {
  @apply text-lg font-bold text-gray-900;
}

.phase-duration {
  @apply text-sm font-semibold text-cyan-600;
}

.phase-description {
  @apply text-gray-600 mb-4;
}

.deliverables-title {
  @apply text-sm font-semibold text-gray-900 mb-2;
}

.deliverables-list {
  @apply space-y-1 list-disc list-inside;
}

.deliverables-list li {
  @apply text-sm text-gray-600;
}

/* ROI Calculator */
.roi-calculator-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200;
}

.roi-calculator {
  @apply space-y-6;
}

.calculator-inputs {
  @apply grid grid-cols-1 md:grid-cols-3 gap-6;
}

.input-group {
  @apply space-y-2;
}

.input-label {
  @apply text-sm font-semibold text-gray-700;
}

.calculator-input {
  @apply w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 min-h-[44px];
}

.calculator-results {
  @apply bg-gradient-to-br from-cyan-50 to-blue-50 rounded-xl p-6 border border-cyan-200;
}

.results-grid {
  @apply grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4;
}

.result-item {
  @apply text-center bg-white rounded-lg p-4;
}

.result-value {
  @apply text-2xl font-bold text-cyan-600 mb-1;
}

.result-label {
  @apply text-sm text-gray-600;
}

.calculate-btn {
  @apply px-6 py-3 rounded-lg font-semibold transition-all duration-300 min-h-[44px] flex items-center justify-center mx-auto;
  background: linear-gradient(135deg, #06b6d4, #3b82f6) !important;
  color: white !important;
}

.calculate-btn:hover {
  background: linear-gradient(135deg, #0891b2, #2563eb) !important;
  transform: translateY(-1px);
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .overview-grid {
    @apply grid-cols-1 gap-6;
  }
  
  .integration-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
  
  .mobile-features-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
  
  .ai-features-grid {
    @apply grid-cols-1 gap-4;
  }
}

@media screen and (max-width: 768px) {
  .solution-card {
    @apply p-4;
  }
  
  .solution-actions {
    @apply flex-col space-x-0 space-y-2;
  }
  
  .solution-btn {
    @apply w-full;
  }
  
  .integration-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .mobile-features-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .roadmap-phase {
    @apply space-x-3;
  }
  
  .phase-number {
    @apply w-8 h-8 text-sm;
  }
  
  .phase-content {
    @apply p-4;
  }
  
  .phase-header {
    @apply flex-col items-start space-y-1;
  }
  
  .calculator-inputs {
    @apply grid-cols-1 gap-4;
  }
  
  .results-grid {
    @apply grid-cols-1 sm:grid-cols-2 gap-4;
  }
  
  .ai-features-card {
    @apply p-6;
  }
  
  .ai-header {
    @apply flex-col text-center space-x-0 space-y-4;
  }
  
  .implementation-card {
    @apply p-6;
  }
  
  .roi-calculator-card {
    @apply p-6;
  }
}

@media screen and (max-width: 640px) {
  .solution-benefits {
    @apply flex-col space-x-0 space-y-2;
  }
  
  .results-grid {
    @apply grid-cols-1 gap-3;
  }
  
  .mobile-feature {
    @apply p-4;
  }
  
  .integration-category {
    @apply p-4;
  }
  
  .ai-feature-item {
    @apply p-4;
  }
}
</style>