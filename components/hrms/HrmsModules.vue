<template>
  <section class="page-section bg-gray-50">
    <div class="container mx-auto px-4 page-section-container">
      <div class="text-center section-header mb-16">
        <h2 class="text-primary text-lg font-semibold mb-2">Core Features</h2>
        <h1 class="text-4xl font-bold text-gray-900 mb-6">Essential HRMS Modules</h1>
        <p class="text-gray-600 max-w-3xl mx-auto">
          Modern HRMS platforms integrate multiple modules to create a comprehensive HR management ecosystem that handles every aspect of workforce management.
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div 
          v-for="(module, index) in hrmsModules" 
          :key="index"
          class="module-card"
          :style="{ animationDelay: `${index * 0.1}s` }"
        >
          <div class="module-icon" :class="module.iconClass">
            <font-awesome-icon :icon="module.icon" />
          </div>
          <h3 class="module-title">{{ module.title }}</h3>
          <p class="module-description">{{ module.description }}</p>
          <div class="module-features">
            <span 
              v-for="feature in module.features" 
              :key="feature" 
              class="feature-tag"
            >
              {{ feature }}
            </span>
          </div>
          <div class="module-stats" v-if="module.stats">
            <div class="stat-item">
              <span class="stat-number">{{ module.stats.value }}</span>
              <span class="stat-label">{{ module.stats.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Integration Benefits -->
      <div class="integration-benefits mt-16 pt-16 border-t border-gray-200">
        <div class="text-center mb-12">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Integrated Module Benefits</h3>
          <p class="text-gray-600 max-w-2xl mx-auto">
            When HRMS modules work together, they create powerful synergies that transform your HR operations.
          </p>
        </div>
        
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="benefit-item">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'sync-alt']" class="text-blue-500" />
            </div>
            <h4 class="benefit-title">Seamless Data Flow</h4>
            <p class="benefit-description">
              Employee information automatically flows between modules, eliminating duplicate data entry and ensuring consistency.
            </p>
          </div>
          
          <div class="benefit-item">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'bolt']" class="text-yellow-500" />
            </div>
            <h4 class="benefit-title">Automated Workflows</h4>
            <p class="benefit-description">
              Cross-module automation triggers actions across the system, like updating payroll when attendance is recorded.
            </p>
          </div>
          
          <div class="benefit-item">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'chart-pie']" class="text-green-500" />
            </div>
            <h4 class="benefit-title">Comprehensive Analytics</h4>
            <p class="benefit-description">
              Unified reporting combines data from all modules to provide complete workforce insights and strategic planning.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HrmsModules',
  data() {
    return {
      hrmsModules: [
        {
          title: 'Employee Information Management',
          description: 'Centralized employee database with personal information, job history, documents, and organizational structure.',
          icon: ['fas', 'users'],
          iconClass: 'employee-management',
          features: ['Employee Profiles', 'Document Storage', 'Organization Chart'],
          stats: { value: '100%', label: 'Data Accuracy' }
        },
        {
          title: 'Payroll Processing',
          description: 'Automated salary calculations, tax deductions, compliance management, and payment processing.',
          icon: ['fas', 'money-check-dollar'],
          iconClass: 'payroll-processing',
          features: ['Salary Calculation', 'Tax Management', 'Payment Integration'],
          stats: { value: '99.9%', label: 'Accuracy' }
        },
        {
          title: 'Time & Attendance',
          description: 'Time tracking, shift scheduling, overtime management, and attendance monitoring with biometric integration.',
          icon: ['fas', 'clock'],
          iconClass: 'time-attendance',
          features: ['Time Tracking', 'Shift Management', 'Biometric Integration'],
          stats: { value: '24/7', label: 'Monitoring' }
        },
        {
          title: 'Performance Management',
          description: 'Goal setting, performance reviews, appraisals, feedback systems, and career development planning.',
          icon: ['fas', 'chart-line'],
          iconClass: 'performance-management',
          features: ['Goal Setting', 'Performance Reviews', '360° Feedback'],
          stats: { value: '95%', label: 'Employee Engagement' }
        },
        {
          title: 'Recruitment & Onboarding',
          description: 'Job posting, candidate tracking, interview management, and streamlined onboarding processes.',
          icon: ['fas', 'user-plus'],
          iconClass: 'recruitment-onboarding',
          features: ['Job Posting', 'Candidate Tracking', 'Onboarding Workflow'],
          stats: { value: '50%', label: 'Faster Hiring' }
        },
        {
          title: 'Training & Development',
          description: 'Learning management, skill tracking, certification management, and career development programs.',
          icon: ['fas', 'graduation-cap'],
          iconClass: 'training-development',
          features: ['Learning Paths', 'Skill Tracking', 'Certifications'],
          stats: { value: '80%', label: 'Skill Improvement' }
        },
        {
          title: 'Leave Management',
          description: 'Leave applications, approval workflows, balance tracking, and holiday management.',
          icon: ['fas', 'calendar-alt'],
          iconClass: 'leave-management',
          features: ['Leave Requests', 'Approval Workflow', 'Balance Tracking'],
          stats: { value: '90%', label: 'Approval Speed' }
        },
        {
          title: 'Compliance & Reporting',
          description: 'Regulatory compliance, audit trails, custom reports, and analytics dashboards.',
          icon: ['fas', 'file-contract'],
          iconClass: 'compliance-reporting',
          features: ['Compliance Tracking', 'Custom Reports', 'Analytics Dashboard'],
          stats: { value: '100%', label: 'Compliance' }
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
.module-card {
  @apply bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1;
  animation: fadeInUp 0.6s ease-out both;
}

.module-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-2xl text-white mb-4 mx-auto;
}

.employee-management { 
  background: linear-gradient(135deg, #3b82f6, #1d4ed8); 
}

.payroll-processing { 
  background: linear-gradient(135deg, #10b981, #059669); 
}

.time-attendance { 
  background: linear-gradient(135deg, #f59e0b, #d97706); 
}

.performance-management { 
  background: linear-gradient(135deg, #8b5cf6, #7c3aed); 
}

.recruitment-onboarding { 
  background: linear-gradient(135deg, #ef4444, #dc2626); 
}

.training-development { 
  background: linear-gradient(135deg, #06b6d4, #0891b2); 
}

.leave-management { 
  background: linear-gradient(135deg, #84cc16, #65a30d); 
}

.compliance-reporting { 
  background: linear-gradient(135deg, #6366f1, #4f46e5); 
}

.module-title {
  @apply text-lg font-semibold text-gray-900 mb-3 text-center;
}

.module-description {
  @apply text-gray-600 text-sm mb-4 text-center leading-relaxed;
}

.module-features {
  @apply flex flex-wrap justify-center gap-2 mb-4;
}

.feature-tag {
  @apply bg-gray-100 text-gray-700 px-2 py-1 rounded-full text-xs font-medium;
}

.module-stats {
  @apply pt-4 border-t border-gray-100;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply text-xl font-bold text-primary block;
}

.stat-label {
  @apply text-xs text-gray-600;
}

.integration-benefits {
  animation: fadeIn 0.8s ease-out 0.5s both;
}

.benefit-item {
  @apply text-center;
}

.benefit-icon {
  @apply w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-2xl mx-auto mb-4;
}

.benefit-title {
  @apply text-lg font-semibold text-gray-900 mb-3;
}

.benefit-description {
  @apply text-gray-600 text-sm leading-relaxed;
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

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .module-card {
    @apply p-4;
  }
  
  .module-icon {
    @apply w-12 h-12 text-xl mb-3;
  }
  
  .benefit-icon {
    @apply w-12 h-12 text-xl mb-3;
  }
}
</style>