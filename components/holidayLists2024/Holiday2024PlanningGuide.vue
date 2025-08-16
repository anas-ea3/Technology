<template>
  <section class="planning-guide-section py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-12">
          <div class="inline-block mb-4">
            <span class="bg-indigo-100 text-indigo-800 px-6 py-2 rounded-full text-sm font-semibold flex items-center">
              <font-awesome-icon :icon="['fas', 'clipboard-list']" class="mr-2" />
              Strategic Holiday Planning Guide
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Expert Holiday
            <span class="text-gradient-safe">Planning Strategies</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Master the art of holiday planning with our comprehensive guide. From workforce scheduling 
            to policy development, ensure smooth operations while respecting diverse cultural needs.
          </p>
        </div>

        <!-- Planning Timeline -->
        <div class="timeline-section mb-16">
          <div class="timeline-header">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">
              2024 Holiday Planning Timeline
            </h3>
            <p class="text-gray-600 mb-8">
              Start planning early for optimal workforce management and employee satisfaction.
            </p>
          </div>

          <div class="timeline-container">
            <div v-for="(phase, index) in planningPhases" :key="phase.id" class="timeline-item">
              <div class="timeline-marker">
                <div class="timeline-number">{{ index + 1 }}</div>
              </div>
              <div class="timeline-content">
                <div class="timeline-period">{{ phase.period }}</div>
                <h4 class="timeline-title">{{ phase.title }}</h4>
                <p class="timeline-description">{{ phase.description }}</p>
                <ul class="timeline-tasks">
                  <li v-for="task in phase.tasks" :key="task" class="timeline-task">
                    <font-awesome-icon :icon="['fas', 'check']" class="task-icon" />
                    {{ task }}
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Strategic Approaches -->
        <div class="strategies-section mb-16">
          <div class="strategies-header">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">
              Strategic Planning Approaches
            </h3>
          </div>

          <div class="strategies-grid">
            <div v-for="strategy in strategies" :key="strategy.id" class="strategy-card">
              <div class="strategy-icon">
                <font-awesome-icon :icon="strategy.icon" />
              </div>
              <div class="strategy-content">
                <h4 class="strategy-title">{{ strategy.title }}</h4>
                <p class="strategy-description">{{ strategy.description }}</p>
                
                <div class="strategy-details">
                  <div class="detail-section">
                    <h5 class="detail-title">Key Benefits:</h5>
                    <ul class="detail-list">
                      <li v-for="benefit in strategy.benefits" :key="benefit">{{ benefit }}</li>
                    </ul>
                  </div>
                  
                  <div class="detail-section">
                    <h5 class="detail-title">Implementation Steps:</h5>
                    <ul class="detail-list">
                      <li v-for="step in strategy.steps" :key="step">{{ step }}</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Best Practices Checklist -->
        <div class="checklist-section mb-16">
          <div class="checklist-card">
            <div class="checklist-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                Holiday Planning Best Practices Checklist
              </h3>
              <p class="text-gray-600 mb-6">
                Use this comprehensive checklist to ensure you haven't missed any critical planning elements.
              </p>
            </div>

            <div class="checklist-grid">
              <div v-for="category in checklistCategories" :key="category.id" class="checklist-category">
                <div class="category-header">
                  <div class="category-icon">
                    <font-awesome-icon :icon="category.icon" />
                  </div>
                  <h4 class="category-title">{{ category.title }}</h4>
                </div>
                
                <div class="category-items">
                  <label v-for="item in category.items" :key="item.id" class="checklist-item">
                    <input 
                      type="checkbox" 
                      v-model="item.completed"
                      class="checklist-checkbox"
                    />
                    <span class="checklist-text">{{ item.text }}</span>
                  </label>
                </div>
              </div>
            </div>

            <div class="checklist-progress">
              <div class="progress-header">
                <h4 class="progress-title">Planning Progress</h4>
                <div class="progress-stats">
                  {{ completedItems }}/{{ totalItems }} items completed ({{ completionPercentage }}%)
                </div>
              </div>
              <div class="progress-bar">
                <div 
                  class="progress-fill" 
                  :style="{ width: completionPercentage + '%' }"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Common Challenges & Solutions -->
        <div class="challenges-section mb-16">
          <div class="challenges-header">
            <h3 class="text-2xl font-bold text-gray-900 mb-6">
              Common Holiday Planning Challenges & Solutions
            </h3>
          </div>

          <div class="challenges-accordion">
            <div v-for="challenge in challenges" :key="challenge.id" class="challenge-item">
              <button 
                class="challenge-header-btn"
                @click="toggleChallenge(challenge.id)"
                :class="{ active: openChallenge === challenge.id }"
              >
                <div class="challenge-title-section">
                  <font-awesome-icon :icon="challenge.icon" class="challenge-icon" />
                  <h4 class="challenge-title">{{ challenge.title }}</h4>
                </div>
                <font-awesome-icon 
                  :icon="['fas', 'chevron-down']" 
                  class="challenge-chevron"
                  :class="{ rotated: openChallenge === challenge.id }"
                />
              </button>
              
              <div 
                v-if="openChallenge === challenge.id"
                class="challenge-content"
              >
                <div class="challenge-problem">
                  <h5 class="problem-title">The Challenge:</h5>
                  <p class="problem-description">{{ challenge.problem }}</p>
                </div>
                
                <div class="challenge-solution">
                  <h5 class="solution-title">Our Solution:</h5>
                  <p class="solution-description">{{ challenge.solution }}</p>
                  
                  <div class="solution-steps">
                    <h6 class="steps-title">Action Steps:</h6>
                    <ol class="steps-list">
                      <li v-for="step in challenge.actionSteps" :key="step">{{ step }}</li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Templates & Resources -->
        <div class="templates-section">
          <div class="templates-card">
            <div class="templates-header">
              <h3 class="text-2xl font-bold text-gray-900 mb-4">
                Free Planning Templates & Resources
              </h3>
              <p class="text-gray-600 mb-6">
                Download our professionally designed templates to streamline your holiday planning process.
              </p>
            </div>

            <div class="templates-grid">
              <div v-for="template in templates" :key="template.id" class="template-card">
                <div class="template-icon">
                  <font-awesome-icon :icon="template.icon" />
                </div>
                <div class="template-content">
                  <h4 class="template-title">{{ template.title }}</h4>
                  <p class="template-description">{{ template.description }}</p>
                  <div class="template-details">
                    <span class="template-format">{{ template.format }}</span>
                    <span class="template-size">{{ template.size }}</span>
                  </div>
                </div>
                <button class="template-download-btn" @click="downloadTemplate(template)">
                  <font-awesome-icon :icon="['fas', 'download']" />
                  Download
                </button>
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

interface PlanningPhase {
  id: string
  period: string
  title: string
  description: string
  tasks: string[]
}

interface Strategy {
  id: string
  title: string
  description: string
  icon: string[]
  benefits: string[]
  steps: string[]
}

interface ChecklistItem {
  id: string
  text: string
  completed: boolean
}

interface ChecklistCategory {
  id: string
  title: string
  icon: string[]
  items: ChecklistItem[]
}

interface Challenge {
  id: string
  title: string
  icon: string[]
  problem: string
  solution: string
  actionSteps: string[]
}

interface Template {
  id: string
  title: string
  description: string
  icon: string[]
  format: string
  size: string
}

export default Vue.extend({
  name: 'Holiday2024PlanningGuide',
  data() {
    return {
      openChallenge: null as string | null,
      planningPhases: [
        {
          id: 'phase-1',
          period: 'January - February',
          title: 'Initial Planning & Assessment',
          description: 'Establish the foundation for your holiday planning strategy.',
          tasks: [
            'Review previous year\'s holiday policies and outcomes',
            'Analyze employee feedback and satisfaction surveys',
            'Identify key stakeholders and planning team members',
            'Set budget parameters for holiday-related expenses',
            'Research compliance requirements for your jurisdictions'
          ]
        },
        {
          id: 'phase-2',
          period: 'March - April',
          title: 'Policy Development & Communication',
          description: 'Create comprehensive policies and communication strategies.',
          tasks: [
            'Draft or update holiday policies and procedures',
            'Develop flexible time-off and floating holiday options',
            'Create communication templates and schedules',
            'Plan cultural awareness and education initiatives',
            'Establish approval workflows for holiday requests'
          ]
        },
        {
          id: 'phase-3',
          period: 'May - June',
          title: 'Workforce Planning & Scheduling',
          description: 'Plan staffing and coverage for holiday periods.',
          tasks: [
            'Analyze historical staffing patterns and needs',
            'Identify critical business functions requiring coverage',
            'Develop contingency plans for understaffing',
            'Create holiday scheduling guidelines and procedures',
            'Plan recruitment for seasonal or temporary staff'
          ]
        },
        {
          id: 'phase-4',
          period: 'July - December',
          title: 'Implementation & Monitoring',
          description: 'Execute plans and monitor effectiveness throughout the year.',
          tasks: [
            'Implement communication campaigns for upcoming holidays',
            'Monitor staffing levels and adjust as needed',
            'Conduct regular check-ins with department managers',
            'Gather ongoing feedback from employees',
            'Document lessons learned for next year\'s planning'
          ]
        }
      ] as PlanningPhase[],
      strategies: [
        {
          id: 'inclusive-approach',
          title: 'Inclusive Holiday Recognition',
          description: 'Create a comprehensive approach that acknowledges diverse cultural and religious observances.',
          icon: ['fas', 'users'],
          benefits: [
            'Increased employee satisfaction and engagement',
            'Better retention of diverse talent',
            'Enhanced company culture and inclusivity',
            'Reduced discrimination and legal risks'
          ],
          steps: [
            'Survey employees about their cultural observances',
            'Research holidays relevant to your workforce demographics',
            'Create a multicultural calendar',
            'Offer floating holidays for personal observances'
          ]
        },
        {
          id: 'flexible-policies',
          title: 'Flexible Time-Off Policies',
          description: 'Implement adaptable policies that accommodate varying cultural and personal needs.',
          icon: ['fas', 'calendar-alt'],
          benefits: [
            'Improved work-life balance',
            'Reduced absenteeism and burnout',
            'Enhanced employee autonomy',
            'Better coverage during peak periods'
          ],
          steps: [
            'Develop floating holiday allocations',
            'Create clear request and approval processes',
            'Establish minimum staffing requirements',
            'Train managers on flexible scheduling'
          ]
        },
        {
          id: 'proactive-communication',
          title: 'Proactive Communication Strategy',
          description: 'Establish clear, timely communication about holiday policies and expectations.',
          icon: ['fas', 'bullhorn'],
          benefits: [
            'Reduced confusion and conflicts',
            'Better employee planning and satisfaction',
            'Improved operational efficiency',
            'Enhanced transparency and trust'
          ],
          steps: [
            'Create annual holiday communication calendar',
            'Develop multi-channel communication approach',
            'Provide advance notice for policy changes',
            'Establish feedback mechanisms'
          ]
        }
      ] as Strategy[],
      checklistCategories: [
        {
          id: 'policy-legal',
          title: 'Policy & Legal Compliance',
          icon: ['fas', 'balance-scale'],
          items: [
            { id: 'review-laws', text: 'Review federal, state, and local holiday laws', completed: false },
            { id: 'update-policies', text: 'Update employee handbook with holiday policies', completed: false },
            { id: 'discrimination-review', text: 'Ensure policies prevent religious discrimination', completed: false },
            { id: 'union-agreements', text: 'Review union agreements for holiday provisions', completed: false },
            { id: 'legal-consultation', text: 'Consult with legal team on policy changes', completed: false }
          ]
        },
        {
          id: 'workforce-planning',
          title: 'Workforce Planning',
          icon: ['fas', 'users-cog'],
          items: [
            { id: 'staffing-analysis', text: 'Analyze historical staffing patterns', completed: false },
            { id: 'coverage-plans', text: 'Develop coverage plans for each holiday', completed: false },
            { id: 'cross-training', text: 'Implement cross-training for critical functions', completed: false },
            { id: 'overtime-budget', text: 'Budget for holiday overtime and premium pay', completed: false },
            { id: 'temp-staffing', text: 'Plan for temporary or seasonal staffing needs', completed: false }
          ]
        },
        {
          id: 'communication',
          title: 'Communication & Engagement',
          icon: ['fas', 'comments'],
          items: [
            { id: 'calendar-distribution', text: 'Distribute annual holiday calendar to all employees', completed: false },
            { id: 'manager-training', text: 'Train managers on holiday policies and procedures', completed: false },
            { id: 'cultural-education', text: 'Provide cultural awareness education', completed: false },
            { id: 'feedback-system', text: 'Establish system for employee feedback', completed: false },
            { id: 'celebration-planning', text: 'Plan inclusive holiday celebrations', completed: false }
          ]
        },
        {
          id: 'technology-systems',
          title: 'Technology & Systems',
          icon: ['fas', 'laptop'],
          items: [
            { id: 'hr-system-update', text: 'Update HR system with holiday calendar', completed: false },
            { id: 'scheduling-software', text: 'Configure scheduling software for holidays', completed: false },
            { id: 'payroll-setup', text: 'Set up payroll system for holiday pay', completed: false },
            { id: 'backup-systems', text: 'Test backup systems and procedures', completed: false },
            { id: 'mobile-access', text: 'Ensure mobile access to holiday information', completed: false }
          ]
        }
      ] as ChecklistCategory[],
      challenges: [
        {
          id: 'staffing-shortages',
          title: 'Managing Staffing Shortages During Holidays',
          icon: ['fas', 'user-times'],
          problem: 'Many employees request time off during popular holidays, leading to understaffing and operational challenges.',
          solution: 'Implement a strategic approach combining advance planning, incentives, and flexible scheduling.',
          actionSteps: [
            'Establish "blackout dates" for critical business periods',
            'Offer premium pay or bonuses for holiday work',
            'Create rotating holiday schedules for fairness',
            'Cross-train employees to cover multiple functions',
            'Consider hiring seasonal temporary staff'
          ]
        },
        {
          id: 'cultural-conflicts',
          title: 'Balancing Diverse Cultural and Religious Needs',
          icon: ['fas', 'handshake'],
          problem: 'Employees from different cultural backgrounds may have conflicting holiday needs and expectations.',
          solution: 'Develop an inclusive policy framework that accommodates diversity while maintaining operational needs.',
          actionSteps: [
            'Conduct cultural diversity assessment of workforce',
            'Create floating holiday policies for personal observances',
            'Establish clear guidelines for religious accommodations',
            'Provide cultural awareness training for managers',
            'Form a diversity committee to guide policy decisions'
          ]
        },
        {
          id: 'last-minute-requests',
          title: 'Handling Last-Minute Holiday Requests',
          icon: ['fas', 'clock'],
          problem: 'Employees submitting holiday requests with insufficient notice disrupts workforce planning and fairness.',
          solution: 'Establish clear policies with advance notice requirements and emergency procedures.',
          actionSteps: [
            'Set mandatory advance notice periods (e.g., 30-60 days)',
            'Create priority systems for conflicting requests',
            'Develop emergency leave procedures for urgent situations',
            'Communicate deadline expectations clearly and regularly',
            'Implement consequences for policy violations'
          ]
        },
        {
          id: 'budget-constraints',
          title: 'Managing Holiday-Related Costs and Budget Constraints',
          icon: ['fas', 'dollar-sign'],
          problem: 'Holiday periods often involve increased costs for overtime, temporary staff, and premium pay.',
          solution: 'Develop comprehensive budget planning and cost management strategies.',
          actionSteps: [
            'Create detailed holiday budget projections early in the year',
            'Negotiate rates with temporary staffing agencies in advance',
            'Explore cost-sharing options for holiday celebrations',
            'Consider staggered holiday schedules to reduce overtime',
            'Track and analyze holiday-related expenses for future planning'
          ]
        }
      ] as Challenge[],
      templates: [
        {
          id: 'holiday-policy-template',
          title: 'Holiday Policy Template',
          description: 'Comprehensive template for creating inclusive holiday policies.',
          icon: ['fas', 'file-alt'],
          format: 'Word Document',
          size: '2.1 MB'
        },
        {
          id: 'staffing-planner',
          title: 'Holiday Staffing Planner',
          description: 'Excel spreadsheet for planning holiday coverage and schedules.',
          icon: ['fas', 'table'],
          format: 'Excel Spreadsheet',
          size: '1.8 MB'
        },
        {
          id: 'communication-calendar',
          title: 'Holiday Communication Calendar',
          description: 'Template for planning holiday announcements and communications.',
          icon: ['fas', 'calendar-check'],
          format: 'PDF Template',
          size: '1.2 MB'
        },
        {
          id: 'budget-tracker',
          title: 'Holiday Budget Tracker',
          description: 'Financial planning tool for holiday-related expenses.',
          icon: ['fas', 'chart-line'],
          format: 'Excel Spreadsheet',
          size: '1.5 MB'
        }
      ] as Template[]
    }
  },
  computed: {
    totalItems(): number {
      return this.checklistCategories.reduce((total, category) => total + category.items.length, 0)
    },
    completedItems(): number {
      return this.checklistCategories.reduce((total, category) => 
        total + category.items.filter(item => item.completed).length, 0
      )
    },
    completionPercentage(): number {
      return this.totalItems > 0 ? Math.round((this.completedItems / this.totalItems) * 100) : 0
    }
  },
  methods: {
    toggleChallenge(challengeId: string) {
      this.openChallenge = this.openChallenge === challengeId ? null : challengeId
    },
    downloadTemplate(template: Template) {
      console.log('Downloading template:', template.title)
    }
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

/* Timeline Section */
.timeline-section {
  @apply relative;
}

.timeline-container {
  @apply relative space-y-8;
}

.timeline-container::before {
  content: '';
  @apply absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-indigo-400 to-purple-500;
}

.timeline-item {
  @apply relative flex items-start space-x-6;
}

.timeline-marker {
  @apply relative z-10 flex-shrink-0;
}

.timeline-number {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white font-bold;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
}

.timeline-content {
  @apply bg-white rounded-xl p-6 border border-gray-200 shadow-sm flex-1;
}

.timeline-period {
  @apply text-sm font-semibold text-indigo-600 mb-2;
}

.timeline-title {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.timeline-description {
  @apply text-gray-600 mb-4;
}

.timeline-tasks {
  @apply space-y-2;
}

.timeline-task {
  @apply flex items-center space-x-2 text-sm text-gray-700;
}

.task-icon {
  @apply text-green-500 flex-shrink-0;
}

/* Strategies Section */
.strategies-grid {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-8;
}

.strategy-card {
  @apply bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-6 border border-indigo-200;
}

.strategy-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white mb-4;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
}

.strategy-title {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.strategy-description {
  @apply text-gray-600 mb-4;
}

.strategy-details {
  @apply space-y-4;
}

.detail-section {
  @apply space-y-2;
}

.detail-title {
  @apply text-sm font-semibold text-gray-900;
}

.detail-list {
  @apply space-y-1;
}

.detail-list li {
  @apply text-sm text-gray-600 flex items-start space-x-2;
}

.detail-list li::before {
  content: '•';
  @apply text-indigo-500 font-bold flex-shrink-0;
}

/* Checklist Section */
.checklist-card {
  @apply bg-white rounded-2xl p-8 border border-gray-200 shadow-sm;
}

.checklist-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-6 mb-8;
}

.checklist-category {
  @apply bg-gray-50 rounded-xl p-6;
}

.category-header {
  @apply flex items-center space-x-3 mb-4;
}

.category-icon {
  @apply w-10 h-10 rounded-lg flex items-center justify-center text-white;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
}

.category-title {
  @apply text-lg font-bold text-gray-900;
}

.category-items {
  @apply space-y-3;
}

.checklist-item {
  @apply flex items-start space-x-3 cursor-pointer;
}

.checklist-checkbox {
  @apply w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 mt-0.5;
}

.checklist-text {
  @apply text-sm text-gray-700 leading-relaxed;
}

.checklist-progress {
  @apply bg-gray-50 rounded-xl p-6;
}

.progress-header {
  @apply flex justify-between items-center mb-4;
}

.progress-title {
  @apply text-lg font-bold text-gray-900;
}

.progress-stats {
  @apply text-sm font-semibold text-indigo-600;
}

.progress-bar {
  @apply w-full bg-gray-200 rounded-full h-3;
}

.progress-fill {
  @apply h-full rounded-full transition-all duration-500;
  background: linear-gradient(90deg, #6366f1, #8b5cf6) !important;
}

/* Challenges Section */
.challenges-accordion {
  @apply space-y-4;
}

.challenge-item {
  @apply bg-white rounded-xl border border-gray-200 overflow-hidden;
}

.challenge-header-btn {
  @apply w-full p-6 text-left flex items-center justify-between transition-all duration-300 hover:bg-gray-50 min-h-[44px];
}

.challenge-header-btn.active {
  @apply bg-indigo-50;
}

.challenge-title-section {
  @apply flex items-center space-x-3;
}

.challenge-icon {
  @apply text-indigo-600;
}

.challenge-title {
  @apply text-lg font-bold text-gray-900;
}

.challenge-chevron {
  @apply text-gray-400 transition-transform duration-300;
}

.challenge-chevron.rotated {
  @apply transform rotate-180;
}

.challenge-content {
  @apply px-6 pb-6 border-t border-gray-100;
}

.challenge-problem, .challenge-solution {
  @apply mb-6;
}

.problem-title, .solution-title {
  @apply text-sm font-semibold text-gray-900 mb-2;
}

.problem-description, .solution-description {
  @apply text-gray-600 mb-4;
}

.solution-steps {
  @apply bg-indigo-50 rounded-lg p-4;
}

.steps-title {
  @apply text-sm font-semibold text-indigo-900 mb-3;
}

.steps-list {
  @apply space-y-2 list-decimal list-inside;
}

.steps-list li {
  @apply text-sm text-indigo-800;
}

/* Templates Section */
.templates-card {
  @apply bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-8 border border-indigo-200;
}

.templates-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-6;
}

.template-card {
  @apply bg-white rounded-xl p-6 border border-gray-200 flex items-start space-x-4;
}

.template-icon {
  @apply w-12 h-12 rounded-lg flex items-center justify-center text-white flex-shrink-0;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
}

.template-content {
  @apply flex-1;
}

.template-title {
  @apply text-lg font-bold text-gray-900 mb-2;
}

.template-description {
  @apply text-gray-600 mb-3;
}

.template-details {
  @apply flex space-x-4 text-xs text-gray-500;
}

.template-format, .template-size {
  @apply bg-gray-100 px-2 py-1 rounded;
}

.template-download-btn {
  @apply px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 flex-shrink-0 min-h-[44px] flex items-center space-x-2;
  background: linear-gradient(135deg, #6366f1, #8b5cf6) !important;
  color: white !important;
}

.template-download-btn:hover {
  background: linear-gradient(135deg, #4f46e5, #6366f1) !important;
  transform: translateY(-1px);
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .strategies-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
  
  .timeline-container::before {
    @apply left-4;
  }
  
  .timeline-marker {
    @apply ml-2;
  }
  
  .timeline-number {
    @apply w-8 h-8 text-sm;
  }
}

@media screen and (max-width: 768px) {
  .strategies-grid {
    @apply grid-cols-1 gap-6;
  }
  
  .checklist-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .templates-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .template-card {
    @apply flex-col space-x-0 space-y-4 text-center;
  }
  
  .template-download-btn {
    @apply w-full justify-center;
  }
  
  .timeline-content {
    @apply p-4;
  }
  
  .strategy-card {
    @apply p-4;
  }
  
  .checklist-card {
    @apply p-6;
  }
  
  .templates-card {
    @apply p-6;
  }
  
  .progress-header {
    @apply flex-col items-start space-y-2;
  }
  
  .challenge-header-btn {
    @apply p-4;
  }
  
  .challenge-content {
    @apply px-4 pb-4;
  }
}

@media screen and (max-width: 640px) {
  .timeline-item {
    @apply space-x-3;
  }
  
  .timeline-number {
    @apply w-6 h-6 text-xs;
  }
  
  .category-header {
    @apply flex-col items-start space-x-0 space-y-2;
  }
  
  .category-icon {
    @apply w-8 h-8;
  }
  
  .challenge-title-section {
    @apply space-x-2;
  }
  
  .challenge-title {
    @apply text-base;
  }
}
</style>