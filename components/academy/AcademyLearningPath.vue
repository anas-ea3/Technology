<template>
  <section class="learning-path py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Your Learning Journey</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Follow our structured learning path to build comprehensive HR expertise step by step
        </p>
      </div>

      <!-- Desktop Learning Path -->
      <div class="hidden md:block">
        <div class="learning-path-container relative">
          <!-- Progress Line -->
          <div class="absolute top-1/2 left-0 right-0 h-1 transform -translate-y-1/2" style="background: linear-gradient(90deg, #e5e7eb 0%, #9333ea 50%, #e5e7eb 100%) !important;"></div>
          
          <!-- Learning Steps -->
          <div class="grid grid-cols-4 gap-8">
            <!-- Step 1: Start -->
            <div class="learning-step text-center">
              <div class="step-icon w-16 h-16 rounded-full flex items-center justify-center text-white mx-auto mb-4 relative z-10" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
                <font-awesome-icon :icon="['fas', 'play']" class="text-xl" />
              </div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">Start</h3>
              <p class="text-sm text-gray-600">Begin with fundamentals and assess your current skills</p>
            </div>

            <!-- Step 2: Learn -->
            <div class="learning-step text-center">
              <div class="step-icon w-16 h-16 rounded-full flex items-center justify-center text-white mx-auto mb-4 relative z-10" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
                <font-awesome-icon :icon="['fas', 'book']" class="text-xl" />
              </div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">Learn</h3>
              <p class="text-sm text-gray-600">Complete structured courses with hands-on exercises</p>
            </div>

            <!-- Step 3: Practice -->
            <div class="learning-step text-center">
              <div class="step-icon w-16 h-16 rounded-full flex items-center justify-center text-white mx-auto mb-4 relative z-10" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
                <font-awesome-icon :icon="['fas', 'tasks']" class="text-xl" />
              </div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">Practice</h3>
              <p class="text-sm text-gray-600">Apply knowledge through real-world projects and simulations</p>
            </div>

            <!-- Step 4: Certify -->
            <div class="learning-step text-center">
              <div class="step-icon w-16 h-16 rounded-full flex items-center justify-center text-white mx-auto mb-4 relative z-10" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
                <font-awesome-icon :icon="['fas', 'award']" class="text-xl" />
              </div>
              <h3 class="text-lg font-bold text-gray-900 mb-2">Certify</h3>
              <p class="text-sm text-gray-600">Earn recognized certifications to validate your expertise</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Mobile Learning Path -->
      <div class="md:hidden">
        <div class="learning-path-mobile space-y-6">
          <!-- Step 1: Start -->
          <div class="learning-step-mobile flex items-center p-4 bg-white rounded-lg shadow-md">
            <div class="step-icon w-12 h-12 rounded-full flex items-center justify-center text-white mr-4" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
              <font-awesome-icon :icon="['fas', 'play']" />
            </div>
            <div>
              <h3 class="font-bold text-gray-900">Start</h3>
              <p class="text-sm text-gray-600">Begin with fundamentals</p>
            </div>
          </div>

          <!-- Arrow -->
          <div class="text-center">
            <font-awesome-icon :icon="['fas', 'arrow-down']" class="text-purple-500 text-xl" />
          </div>

          <!-- Step 2: Learn -->
          <div class="learning-step-mobile flex items-center p-4 bg-white rounded-lg shadow-md">
            <div class="step-icon w-12 h-12 rounded-full flex items-center justify-center text-white mr-4" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
              <font-awesome-icon :icon="['fas', 'book']" />
            </div>
            <div>
              <h3 class="font-bold text-gray-900">Learn</h3>
              <p class="text-sm text-gray-600">Complete structured courses</p>
            </div>
          </div>

          <!-- Arrow -->
          <div class="text-center">
            <font-awesome-icon :icon="['fas', 'arrow-down']" class="text-purple-500 text-xl" />
          </div>

          <!-- Step 3: Practice -->
          <div class="learning-step-mobile flex items-center p-4 bg-white rounded-lg shadow-md">
            <div class="step-icon w-12 h-12 rounded-full flex items-center justify-center text-white mr-4" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
              <font-awesome-icon :icon="['fas', 'tasks']" />
            </div>
            <div>
              <h3 class="font-bold text-gray-900">Practice</h3>
              <p class="text-sm text-gray-600">Apply through projects</p>
            </div>
          </div>

          <!-- Arrow -->
          <div class="text-center">
            <font-awesome-icon :icon="['fas', 'arrow-down']" class="text-purple-500 text-xl" />
          </div>

          <!-- Step 4: Certify -->
          <div class="learning-step-mobile flex items-center p-4 bg-white rounded-lg shadow-md">
            <div class="step-icon w-12 h-12 rounded-full flex items-center justify-center text-white mr-4" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
              <font-awesome-icon :icon="['fas', 'award']" />
            </div>
            <div>
              <h3 class="font-bold text-gray-900">Certify</h3>
              <p class="text-sm text-gray-600">Earn certifications</p>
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
  name: 'AcademyLearningPath'
})
</script>

<style lang="postcss" scoped>
/* Learning Path */
.learning-path-container {
  margin: 2rem 0;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .learning-step-mobile:hover {
    transform: translateY(-2px);
    transition: transform 0.3s ease;
  }
}
</style>