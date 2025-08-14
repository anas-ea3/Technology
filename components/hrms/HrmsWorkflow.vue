<template>
  <section class="page-section bg-white">
    <div class="container mx-auto px-4 page-section-container">
      <div class="text-center section-header mb-16">
        <h2 class="text-primary text-lg font-semibold mb-2">Process Flow</h2>
        <h1 class="text-4xl font-bold text-gray-900 mb-6">How HRMS Works</h1>
        <p class="text-gray-600 max-w-3xl mx-auto">
          Understanding the workflow and processes that make HRMS an essential tool for modern organizations, from data collection to strategic insights.
        </p>
      </div>

      <!-- Workflow Steps -->
      <div class="workflow-container">
        <div 
          v-for="(step, index) in workflowSteps" 
          :key="index"
          class="workflow-step"
          :style="{ animationDelay: `${index * 0.2}s` }"
        >
          <div class="step-number">{{ index + 1 }}</div>
          <div class="step-icon" :class="step.iconClass">
            <font-awesome-icon :icon="step.icon" />
          </div>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-description">{{ step.description }}</p>
          <div class="step-features">
            <div 
              v-for="feature in step.features" 
              :key="feature"
              class="feature-point"
            >
              <font-awesome-icon :icon="['fas', 'check']" class="feature-check" />
              <span>{{ feature }}</span>
            </div>
          </div>
          <div class="step-connector" v-if="index < workflowSteps.length - 1"></div>
        </div>
      </div>

      <!-- System Integration Points -->
      <div class="integration-section mt-20">
        <div class="text-center mb-12">
          <h2 class="text-2xl font-bold text-gray-900 mb-4">System Integration Points</h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            HRMS seamlessly connects with your existing business systems to create a unified ecosystem.
          </p>
        </div>
        
        <div class="integration-grid">
          <div 
            v-for="(integration, index) in integrationPoints" 
            :key="index"
            class="integration-card"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="integration-icon" :class="integration.iconClass">
              <font-awesome-icon :icon="integration.icon" />
            </div>
            <h3 class="integration-title">{{ integration.title }}</h3>
            <p class="integration-desc">{{ integration.description }}</p>
            <div class="integration-examples">
              <span 
                v-for="example in integration.examples" 
                :key="example"
                class="example-tag"
              >
                {{ example }}
              </span>
            </div>
          </div>
        </div>
      </div>

      <!-- Data Flow Visualization -->
      <div class="data-flow-section mt-20 pt-16 border-t border-gray-100">
        <div class="text-center mb-12">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Real-Time Data Flow</h3>
          <p class="text-gray-600 max-w-2xl mx-auto">
            See how information flows seamlessly through the HRMS ecosystem in real-time.
          </p>
        </div>
        
        <div class="data-flow-diagram">
          <div class="flow-item input">
            <font-awesome-icon :icon="['fas', 'arrow-down']" class="flow-arrow" />
            <div class="flow-content">
              <h4 class="flow-title">Data Input</h4>
              <p class="flow-desc">Employee actions, time entries, requests</p>
            </div>
          </div>
          
          <div class="flow-item processing">
            <font-awesome-icon :icon="['fas', 'cogs']" class="flow-arrow rotating" />
            <div class="flow-content">
              <h4 class="flow-title">Processing</h4>
              <p class="flow-desc">Validation, calculation, workflow triggers</p>
            </div>
          </div>
          
          <div class="flow-item output">
            <font-awesome-icon :icon="['fas', 'arrow-up']" class="flow-arrow" />
            <div class="flow-content">
              <h4 class="flow-title">Output</h4>
              <p class="flow-desc">Reports, notifications, updates</p>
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
  name: 'HrmsWorkflow',
  data() {
    return {
      workflowSteps: [
        {
          title: 'Data Collection',
          description: 'Centralize employee information from multiple sources into a unified database.',
          icon: ['fas', 'database'],
          iconClass: 'data-collection',
          features: [
            'Employee onboarding forms',
            'Time tracking devices',
            'Performance review data',
            'Document uploads'
          ]
        },
        {
          title: 'Process Automation',
          description: 'Automate routine HR tasks like payroll, leave approvals, and performance reviews.',
          icon: ['fas', 'cogs'],
          iconClass: 'process-automation',
          features: [
            'Payroll calculations',
            'Leave approval workflows',
            'Performance evaluations',
            'Compliance checks'
          ]
        },
        {
          title: 'Real-time Processing',
          description: 'Process transactions and updates in real-time across all integrated modules.',
          icon: ['fas', 'bolt'],
          iconClass: 'real-time-processing',
          features: [
            'Instant notifications',
            'Live data synchronization',
            'Real-time dashboards',
            'Immediate approvals'
          ]
        },
        {
          title: 'Analytics & Reporting',
          description: 'Generate insights and reports for data-driven HR decision making.',
          icon: ['fas', 'chart-line'],
          iconClass: 'analytics-reporting',
          features: [
            'Custom report builder',
            'Predictive analytics',
            'KPI dashboards',
            'Trend analysis'
          ]
        },
        {
          title: 'User Interface',
          description: 'Provide intuitive dashboards and self-service portals for all stakeholders.',
          icon: ['fas', 'desktop'],
          iconClass: 'user-interface',
          features: [
            'Employee self-service',
            'Manager dashboards',
            'Mobile applications',
            'Role-based access'
          ]
        }
      ],
      integrationPoints: [
        {
          title: 'Financial Systems',
          description: 'Seamless integration with accounting and ERP systems for payroll and budgeting.',
          icon: ['fas', 'money-bill-wave'],
          iconClass: 'financial-integration',
          examples: ['QuickBooks', 'SAP', 'Oracle ERP', 'Xero']
        },
        {
          title: 'Time Systems',
          description: 'Connect with biometric devices and time tracking systems for accurate attendance.',
          icon: ['fas', 'clock'],
          iconClass: 'time-integration',
          examples: ['Biometric Scanners', 'RFID Cards', 'Mobile Apps', 'Web Clocks']
        },
        {
          title: 'Communication',
          description: 'Integrate with email, messaging, and collaboration platforms for notifications.',
          icon: ['fas', 'envelope'],
          iconClass: 'communication-integration',
          examples: ['Outlook', 'Gmail', 'Slack', 'Microsoft Teams']
        },
        {
          title: 'Security Systems',
          description: 'Connect with identity management and security systems for secure access.',
          icon: ['fas', 'shield-alt'],
          iconClass: 'security-integration',
          examples: ['Active Directory', 'LDAP', 'SSO', 'Two-Factor Auth']
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Workflow Steps */
.workflow-container {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative;
}

.workflow-step {
  @apply text-center relative;
  animation: fadeInUp 0.6s ease-out both;
}

.step-number {
  @apply w-10 h-10 rounded-full bg-primary text-white font-bold flex items-center justify-center mx-auto mb-4;
}

.step-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4;
}

.data-collection { 
  background: linear-gradient(135deg, #3b82f6, #1d4ed8); 
}

.process-automation { 
  background: linear-gradient(135deg, #10b981, #059669); 
}

.real-time-processing { 
  background: linear-gradient(135deg, #f59e0b, #d97706); 
}

.analytics-reporting { 
  background: linear-gradient(135deg, #8b5cf6, #7c3aed); 
}

.user-interface { 
  background: linear-gradient(135deg, #ef4444, #dc2626); 
}

.step-title {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.step-description {
  @apply text-gray-600 text-sm mb-4;
}

.step-features {
  @apply space-y-2;
}

.feature-point {
  @apply flex items-center text-sm text-gray-700 justify-start;
}

.feature-check {
  @apply text-green-500 mr-2 flex-shrink-0;
}

.step-connector {
  @apply hidden lg:block absolute top-8 -right-4 w-8 h-0.5 bg-gray-300 z-10;
}

/* Integration Grid */
.integration-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6;
}

.integration-card {
  @apply bg-white rounded-lg p-6 text-center shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1;
  animation: fadeInUp 0.6s ease-out both;
}

.integration-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-2xl text-white mx-auto mb-4;
}

.financial-integration {
  background: linear-gradient(135deg, #10b981, #059669);
}

.time-integration {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.communication-integration {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.security-integration {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.integration-title {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.integration-desc {
  @apply text-gray-600 text-sm mb-4;
}

.integration-examples {
  @apply flex flex-wrap justify-center gap-1;
}

.example-tag {
  @apply bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs;
}

/* Data Flow Section */
.data-flow-diagram {
  @apply flex flex-col md:flex-row items-center justify-center space-y-8 md:space-y-0 md:space-x-12;
}

.flow-item {
  @apply text-center;
}

.flow-arrow {
  @apply text-4xl mb-4;
}

.flow-item.input .flow-arrow {
  @apply text-blue-500;
}

.flow-item.processing .flow-arrow {
  @apply text-green-500;
}

.flow-item.output .flow-arrow {
  @apply text-purple-500;
}

.rotating {
  animation: rotate 2s linear infinite;
}

.flow-content {
  @apply bg-white rounded-lg p-4 shadow-sm border border-gray-100;
}

.flow-title {
  @apply text-lg font-semibold text-gray-900 mb-2;
}

.flow-desc {
  @apply text-gray-600 text-sm;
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

@keyframes rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .step-connector {
    @apply hidden;
  }
}

@media screen and (max-width: 768px) {
  .workflow-container {
    @apply grid-cols-1 gap-6;
  }
  
  .step-icon {
    @apply w-12 h-12 text-xl mb-3;
  }
  
  .integration-icon {
    @apply w-12 h-12 text-xl mb-3;
  }
  
  .data-flow-diagram {
    @apply flex-col space-x-0 space-y-6;
  }
  
  .flow-arrow {
    @apply text-2xl;
  }
}
</style>