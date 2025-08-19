<template>
  <section id="hrms-definition" class="page-section bg-white">
    <div class="container mx-auto px-4 page-section-container">
      <div class="text-center section-header mb-16">
        <h2 class="text-primary text-lg font-semibold mb-2">Understanding HRMS</h2>
        <h1 class="text-4xl font-bold text-gray-900 mb-6">What is an HRMS?</h1>
        <p class="text-gray-600 max-w-3xl mx-auto">
          A Human Resource Management System (HRMS) is a comprehensive software solution that combines multiple HR functions into a single, integrated platform to streamline workforce management and enhance organizational efficiency.
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div class="space-y-6">
          <div class="definition-card">
            <div class="flex items-start space-x-4">
              <div class="definition-icon">
                <font-awesome-icon :icon="['fas', 'shield']" class="text-primary" />
              </div>
              <div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Centralized Management</h3>
                <p class="text-gray-600">
                  HRMS centralizes all employee data, processes, and workflows into one unified system, eliminating data silos and improving accessibility.
                </p>
              </div>
            </div>
          </div>

          <div class="definition-card">
            <div class="flex items-start space-x-4">
              <div class="definition-icon">
                <font-awesome-icon :icon="['fas', 'magic']" class="text-primary" />
              </div>
              <div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Process Automation</h3>
                <p class="text-gray-600">
                  Automates routine HR tasks like payroll processing, leave management, and performance evaluations, reducing manual work and errors.
                </p>
              </div>
            </div>
          </div>

          <div class="definition-card">
            <div class="flex items-start space-x-4">
              <div class="definition-icon">
                <font-awesome-icon :icon="['fas', 'chart-line']" class="text-primary" />
              </div>
              <div>
                <h3 class="text-xl font-semibold text-gray-900 mb-2">Data-Driven Insights</h3>
                <p class="text-gray-600">
                  Provides analytics and reporting capabilities to help make informed decisions about workforce planning and HR strategies.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div class="relative">
          <div class="hrms-ecosystem-diagram">
            <div class="ecosystem-center">
              <font-awesome-icon :icon="['fas', 'heart']" class="text-primary text-2xl" />
              <span class="text-sm font-semibold text-primary">HRMS Core</span>
            </div>
            <div class="ecosystem-module module-1">
              <font-awesome-icon :icon="['fas', 'users']" />
              <span>Employee Data</span>
            </div>
            <div class="ecosystem-module module-2">
              <font-awesome-icon :icon="['fas', 'money-check-dollar']" />
              <span>Payroll</span>
            </div>
            <div class="ecosystem-module module-3">
              <font-awesome-icon :icon="['fas', 'calendar-check']" />
              <span>Attendance</span>
            </div>
            <div class="ecosystem-module module-4">
              <font-awesome-icon :icon="['fas', 'chart-bar']" />
              <span>Performance</span>
            </div>
            <div class="ecosystem-module module-5">
              <font-awesome-icon :icon="['fas', 'user-plus']" />
              <span>Recruitment</span>
            </div>
            <div class="ecosystem-module module-6">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" />
              <span>Training</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Key Statistics -->
      <div class="mt-16 pt-16 border-t border-gray-100">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div class="text-center">
            <div class="text-3xl font-bold text-primary mb-2">75%</div>
            <p class="text-gray-600 text-sm">Reduction in HR Administrative Time</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold text-primary mb-2">90%</div>
            <p class="text-gray-600 text-sm">Improvement in Data Accuracy</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold text-primary mb-2">60%</div>
            <p class="text-gray-600 text-sm">Faster Employee Onboarding</p>
          </div>
          <div class="text-center">
            <div class="text-3xl font-bold text-primary mb-2">50%</div>
            <p class="text-gray-600 text-sm">Cost Savings on HR Operations</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HrmsDefinition'
})
</script>

<style lang="postcss" scoped>
.definition-card {
  @apply bg-white rounded-lg p-6 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 transform hover:-translate-y-1;
}

.definition-icon {
  @apply w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center text-xl flex-shrink-0;
}

/* HRMS Ecosystem Diagram */
.hrms-ecosystem-diagram {
  @apply relative w-80 h-80 mx-auto;
  animation: fadeIn 1s ease-out 0.5s both;
}

.ecosystem-center {
  @apply absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full border-4 border-primary flex flex-col items-center justify-center shadow-lg;
  animation: pulse 2s infinite;
}

.ecosystem-module {
  @apply absolute w-16 h-16 bg-purple-100 rounded-full flex flex-col items-center justify-center text-xs font-medium text-primary shadow-md cursor-pointer transition-all duration-300;
}

.ecosystem-module:hover {
  @apply transform scale-110 bg-purple-200;
}

.module-1 { 
  top: 0; 
  left: 50%; 
  transform: translateX(-50%);
  animation: moduleFloat 2s ease-in-out 0.2s infinite;
}

.module-2 { 
  top: 25%; 
  right: 0;
  animation: moduleFloat 2s ease-in-out 0.4s infinite;
}

.module-3 { 
  bottom: 25%; 
  right: 0;
  animation: moduleFloat 2s ease-in-out 0.6s infinite;
}

.module-4 { 
  bottom: 0; 
  left: 50%; 
  transform: translateX(-50%);
  animation: moduleFloat 2s ease-in-out 0.8s infinite;
}

.module-5 { 
  bottom: 25%; 
  left: 0;
  animation: moduleFloat 2s ease-in-out 1s infinite;
}

.module-6 { 
  top: 25%; 
  left: 0;
  animation: moduleFloat 2s ease-in-out 1.2s infinite;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: scale(0.9);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes pulse {
  0%, 100% {
    box-shadow: 0 0 0 0 rgba(112, 58, 149, 0.4);
  }
  50% {
    box-shadow: 0 0 0 10px rgba(112, 58, 149, 0);
  }
}

@keyframes moduleFloat {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .hrms-ecosystem-diagram {
    @apply w-72 h-72;
  }
  
  .ecosystem-module {
    @apply w-14 h-14 text-xs;
  }
  
  .ecosystem-center {
    @apply w-16 h-16;
  }
}

@media screen and (max-width: 640px) {
  .hrms-ecosystem-diagram {
    @apply w-64 h-64 mt-8;
  }
  
  .ecosystem-module {
    @apply w-12 h-12;
  }
  
  .ecosystem-center {
    @apply w-14 h-14;
  }
}
</style>