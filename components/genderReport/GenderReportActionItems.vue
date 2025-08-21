<template>
  <div class="py-16 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Recommended Actions</h2>
        <p class="text-xl text-gray-600">Strategic steps to enhance gender inclusivity in your organization</p>
      </div>
      
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div>
          <h3 class="text-2xl font-bold text-gray-900 mb-6">Immediate Actions</h3>
          <div class="action-items-list">
            <div class="action-item">
              <div class="action-check">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500" />
              </div>
              <div class="action-content">
                <h4 class="action-title">Conduct Pay Equity Audit</h4>
                <p class="action-description">Perform comprehensive salary analysis to identify and address compensation gaps across all levels</p>
              </div>
            </div>
            
            <div class="action-item">
              <div class="action-check">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500" />
              </div>
              <div class="action-content">
                <h4 class="action-title">Implement Bias Training</h4>
                <p class="action-description">Deploy unconscious bias training programs for all managers and decision-makers</p>
              </div>
            </div>
            
            <div class="action-item">
              <div class="action-check">
                <font-awesome-icon :icon="['fas', 'check']" class="text-green-500" />
              </div>
              <div class="action-content">
                <h4 class="action-title">Review Recruitment Practices</h4>
                <p class="action-description">Audit hiring processes to ensure inclusive language and diverse candidate sourcing</p>
              </div>
            </div>
          </div>
        </div>
        
        <div>
          <h3 class="text-2xl font-bold text-gray-900 mb-6">Long-term Initiatives</h3>
          <div class="action-items-list">
            <div class="action-item">
              <div class="action-check">
                <font-awesome-icon :icon="['fas', 'check']" class="text-blue-500" />
              </div>
              <div class="action-content">
                <h4 class="action-title">Establish Mentorship Programs</h4>
                <p class="action-description">Create structured mentoring relationships to support career advancement for underrepresented groups</p>
              </div>
            </div>
            
            <div class="action-item">
              <div class="action-check">
                <font-awesome-icon :icon="['fas', 'check']" class="text-blue-500" />
              </div>
              <div class="action-content">
                <h4 class="action-title">Develop Leadership Pipeline</h4>
                <p class="action-description">Build systematic programs to prepare diverse talent for leadership roles</p>
              </div>
            </div>
            
            <div class="action-item">
              <div class="action-check">
                <font-awesome-icon :icon="['fas', 'check']" class="text-blue-500" />
              </div>
              <div class="action-content">
                <h4 class="action-title">Monitor Progress Continuously</h4>
                <p class="action-description">Implement regular measurement and reporting systems to track inclusivity improvements</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Call-to-Action -->
      <div class="text-center mt-12">
        <div class="bg-gray-50 rounded-2xl p-8">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Need Help Implementing These Changes?</h3>
          <p class="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            RadixHR provides comprehensive tools and analytics to support your gender inclusivity initiatives and track progress over time.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact" class="btn btn-primary">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Get Started Today
            </NuxtLink>
            <NuxtLink to="/why-radixhr" class="btn btn-secondary">
              <font-awesome-icon :icon="['fas', 'info-circle']" class="mr-2" />
              Learn More
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'GenderReportActionItems',
})
</script>

<style lang="postcss" scoped>
/* Action Items */
.action-items-list {
  @apply space-y-6;
}

.action-item {
  @apply flex items-start p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors duration-300;
}

.action-check {
  @apply flex-shrink-0 w-8 h-8 rounded-full bg-white flex items-center justify-center mr-4 border-2 border-green-200;
}

.action-content {
  @apply flex-1;
}

.action-title {
  @apply font-bold text-gray-900 mb-2;
}

.action-description {
  @apply text-gray-600 leading-relaxed;
}

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.4);
}

.btn-primary:hover {
  background: linear-gradient(90deg, #7c3aed 0%, #db2777 100%) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.6);
}

.btn-secondary {
  @apply bg-gray-200 text-gray-800 border border-gray-300;
}

.btn-secondary:hover {
  @apply bg-gray-300;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .btn {
    width: 100%;
    justify-content: center;
  }
}
</style>