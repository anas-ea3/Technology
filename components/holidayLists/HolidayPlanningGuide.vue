<template>
  <section class="holiday-planning-guide py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-12">
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Holiday Planning
            <span class="text-gradient-planning">Guide for HR Teams</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto">
            Comprehensive strategies and best practices for effective holiday management 
            in your organization. From policy development to implementation.
          </p>
        </div>

        <!-- Planning Timeline -->
        <div class="planning-timeline mb-16">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">Annual Holiday Planning Timeline</h3>
          <div class="timeline-container">
            <div class="timeline-item" v-for="(phase, index) in planningPhases" :key="index">
              <div class="timeline-marker" :style="{ backgroundColor: phase.color }">
                <font-awesome-icon :icon="phase.icon" />
              </div>
              <div class="timeline-content">
                <h4 class="timeline-title">{{ phase.title }}</h4>
                <p class="timeline-period">{{ phase.period }}</p>
                <p class="timeline-description">{{ phase.description }}</p>
                <ul class="timeline-tasks">
                  <li v-for="task in phase.tasks" :key="task">{{ task }}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <!-- Best Practices Grid -->
        <div class="best-practices mb-16">
          <h3 class="text-3xl font-bold text-gray-900 mb-8 text-center">Holiday Management Best Practices</h3>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div class="practice-card policy-development">
              <div class="practice-icon">
                <font-awesome-icon :icon="['fas', 'file-contract']" />
              </div>
              <h4 class="practice-title">Policy Development</h4>
              <div class="practice-content">
                <p class="practice-description">Create comprehensive holiday policies that address all employee needs.</p>
                <ul class="practice-checklist">
                  <li>Define holiday eligibility criteria</li>
                  <li>Establish floating holiday policies</li>
                  <li>Set religious accommodation guidelines</li>
                  <li>Create backup coverage procedures</li>
                </ul>
              </div>
            </div>

            <div class="practice-card communication">
              <div class="practice-icon">
                <font-awesome-icon :icon="['fas', 'bullhorn']" />
              </div>
              <h4 class="practice-title">Communication Strategy</h4>
              <div class="practice-content">
                <p class="practice-description">Ensure all employees are informed about holiday schedules and policies.</p>
                <ul class="practice-checklist">
                  <li>Publish annual holiday calendar early</li>
                  <li>Send regular reminders</li>
                  <li>Use multiple communication channels</li>
                  <li>Provide multilingual resources</li>
                </ul>
              </div>
            </div>

            <div class="practice-card compliance">
              <div class="practice-icon">
                <font-awesome-icon :icon="['fas', 'scale-balanced']" />
              </div>
              <h4 class="practice-title">Legal Compliance</h4>
              <div class="practice-content">
                <p class="practice-description">Stay compliant with federal, state, and local holiday regulations.</p>
                <ul class="practice-checklist">
                  <li>Review federal holiday requirements</li>
                  <li>Check state-specific regulations</li>
                  <li>Understand overtime implications</li>
                  <li>Document accommodation processes</li>
                </ul>
              </div>
            </div>

            <div class="practice-card budget-planning">
              <div class="practice-icon">
                <font-awesome-icon :icon="['fas', 'calculator']" />
              </div>
              <h4 class="practice-title">Budget Planning</h4>
              <div class="practice-content">
                <p class="practice-description">Plan and allocate resources for holiday-related expenses.</p>
                <ul class="practice-checklist">
                  <li>Calculate holiday pay costs</li>
                  <li>Budget for temporary coverage</li>
                  <li>Plan for overtime expenses</li>
                  <li>Allocate celebration funds</li>
                </ul>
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
  name: 'HolidayPlanningGuide',
  data() {
    return {
      planningPhases: [
        {
          title: 'Annual Planning',
          period: 'October - November',
          description: 'Begin planning for the following year\'s holiday calendar and policies.',
          color: '#dc2626',
          icon: ['fas', 'calendar-plus'],
          tasks: [
            'Review current year performance',
            'Gather employee feedback',
            'Research holiday date changes',
            'Draft preliminary calendar'
          ]
        },
        {
          title: 'Policy Review',
          period: 'December - January',
          description: 'Finalize holiday policies and communicate changes to stakeholders.',
          color: '#f59e0b',
          icon: ['fas', 'edit'],
          tasks: [
            'Update policy documentation',
            'Legal compliance review',
            'Stakeholder approval process',
            'Final calendar publication'
          ]
        },
        {
          title: 'Implementation',
          period: 'February - March',
          description: 'Roll out holiday calendar and train managers on new procedures.',
          color: '#16a34a',
          icon: ['fas', 'shield'],
          tasks: [
            'Manager training sessions',
            'Employee communication',
            'System updates',
            'Process documentation'
          ]
        },
        {
          title: 'Monitoring',
          period: 'April - September',
          description: 'Monitor holiday usage and adjust policies as needed throughout the year.',
          color: '#3b82f6',
          icon: ['fas', 'chart-line'],
          tasks: [
            'Track holiday usage patterns',
            'Monitor compliance issues',
            'Gather ongoing feedback',
            'Make mid-year adjustments'
          ]
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.text-gradient-planning {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-planning {
    color: #703a95 !important;
    background: none !important;
  }
}

.timeline-container {
  @apply relative;
}

.timeline-container::before {
  content: '';
  @apply absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300;
}

.timeline-item {
  @apply relative flex items-start mb-12;
}

.timeline-marker {
  @apply relative z-10 w-16 h-16 rounded-full flex items-center justify-center text-white text-xl mr-8;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.timeline-content {
  @apply flex-1 bg-white p-6 rounded-2xl border border-gray-200;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.timeline-title {
  @apply text-xl font-bold text-gray-900 mb-2;
}

.timeline-period {
  @apply text-sm font-medium text-gray-600 mb-3;
}

.timeline-description {
  @apply text-gray-600 mb-4;
}

.timeline-tasks {
  @apply list-disc list-inside space-y-1 text-sm text-gray-600;
}

.practice-card {
  @apply bg-white p-6 rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-300;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
}

.practice-card:hover {
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  transform: translateY(-2px);
}

.practice-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4;
}

.policy-development .practice-icon {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.communication .practice-icon {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.compliance .practice-icon {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.budget-planning .practice-icon {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
}

.practice-title {
  @apply text-xl font-bold text-gray-900 mb-3;
}

.practice-description {
  @apply text-gray-600 mb-4;
}

.practice-checklist {
  @apply space-y-2;
}

.practice-checklist li {
  @apply flex items-start text-sm text-gray-600;
}

.practice-checklist li::before {
  content: '✓';
  @apply text-green-500 font-bold mr-2 mt-0.5;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .timeline-container::before {
    @apply left-4;
  }

  .timeline-marker {
    @apply w-8 h-8 text-sm mr-4;
  }

  .timeline-content {
    padding: 1.5rem;
  }

  .practice-card {
    padding: 1.5rem;
  }

  .practice-icon {
    @apply w-12 h-12 text-xl;
  }
}
</style>