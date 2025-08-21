<template>
  <section class="features-overview py-20 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Why Choose RadixHR Academy?</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Gain practical skills and expert knowledge through our comprehensive learning platform designed specifically for HR professionals
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <!-- Feature 1: Expert-Led Training -->
        <div class="feature-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
          <div class="feature-icon mb-6">
            <div class="w-16 h-16 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
              <font-awesome-icon :icon="['fas', 'chalkboard-teacher']" class="text-2xl" />
            </div>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Expert-Led Training</h3>
          <p class="text-gray-600 leading-relaxed mb-6">
            Learn from industry veterans with decades of HR experience. Our instructors bring real-world insights and practical knowledge to every course.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              Certified HR professionals
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              Interactive live sessions
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              Personalized guidance
            </li>
          </ul>
        </div>

        <!-- Feature 2: Industry Certifications -->
        <div class="feature-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
          <div class="feature-icon mb-6">
            <div class="w-16 h-16 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
              <font-awesome-icon :icon="['fas', 'certificate']" class="text-2xl" />
            </div>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Industry Certifications</h3>
          <p class="text-gray-600 leading-relaxed mb-6">
            Earn recognized certifications that validate your expertise and enhance your professional credibility in the HR field.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              Globally recognized certificates
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              Digital badge verification
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              Continuing education credits
            </li>
          </ul>
        </div>

        <!-- Feature 3: Community Learning -->
        <div class="feature-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
          <div class="feature-icon mb-6">
            <div class="w-16 h-16 rounded-full flex items-center justify-center text-white" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
              <font-awesome-icon :icon="['fas', 'users']" class="text-2xl" />
            </div>
          </div>
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Community Learning</h3>
          <p class="text-gray-600 leading-relaxed mb-6">
            Connect with fellow HR professionals, share experiences, and build lasting networks within our vibrant learning community.
          </p>
          <ul class="space-y-2">
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              Peer discussion forums
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              Networking opportunities
            </li>
            <li class="flex items-center text-sm text-gray-600">
              <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2" />
              Mentorship programs
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'AcademyFeatures'
})
</script>

<style lang="postcss" scoped>
/* Feature Cards */
.feature-card:hover {
  transform: translateY(-5px);
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .feature-card:hover {
    transform: translateY(-2px);
  }
}
</style>