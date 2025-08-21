<template>
  <section class="testimonials-stats py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <!-- Stats Section -->
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-gray-900 mb-12">Academy Impact</h2>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div class="stat-card">
            <div class="text-4xl font-bold text-purple-600 mb-2">1000+</div>
            <div class="text-gray-600">Professionals Trained</div>
          </div>
          <div class="stat-card">
            <div class="text-4xl font-bold text-purple-600 mb-2">95%</div>
            <div class="text-gray-600">Course Completion</div>
          </div>
          <div class="stat-card">
            <div class="text-4xl font-bold text-purple-600 mb-2">50+</div>
            <div class="text-gray-600">Expert Courses</div>
          </div>
          <div class="stat-card">
            <div class="text-4xl font-bold text-purple-600 mb-2">4.9/5</div>
            <div class="text-gray-600">Average Rating</div>
          </div>
        </div>
      </div>

      <!-- Testimonials -->
      <div class="testimonials-section">
        <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">What Our Learners Say</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
          <!-- Testimonial 1: Sarah Al-Mansouri -->
          <div class="testimonial-card bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 rounded-full mr-4" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;"></div>
              <div>
                <h4 class="font-bold text-gray-900">Sarah Al-Mansouri</h4>
                <p class="text-sm text-gray-600">HR Manager, UAE Bank</p>
              </div>
            </div>
            <div class="flex mb-4">
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
            </div>
            <p class="text-gray-600 italic">
              "RadixHR Academy transformed my understanding of UAE labor law. The practical examples and expert guidance helped me implement compliant policies across our organization."
            </p>
          </div>

          <!-- Testimonial 2: Ahmed Hassan -->
          <div class="testimonial-card bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 rounded-full mr-4" style="background: linear-gradient(135deg, #10b981, #059669) !important;"></div>
              <div>
                <h4 class="font-bold text-gray-900">Ahmed Hassan</h4>
                <p class="text-sm text-gray-600">HR Director, Tech Solutions LLC</p>
              </div>
            </div>
            <div class="flex mb-4">
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
            </div>
            <p class="text-gray-600 italic">
              "The analytics courses gave me the skills to create data-driven HR strategies. Our employee retention improved by 40% after implementing the techniques I learned."
            </p>
          </div>

          <!-- Testimonial 3: Priya Sharma -->
          <div class="testimonial-card bg-gray-50 rounded-2xl p-8 border border-gray-100">
            <div class="flex items-center mb-4">
              <div class="w-12 h-12 rounded-full mr-4" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;"></div>
              <div>
                <h4 class="font-bold text-gray-900">Priya Sharma</h4>
                <p class="text-sm text-gray-600">HR Specialist, Global Corp</p>
              </div>
            </div>
            <div class="flex mb-4">
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
              <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-400" />
            </div>
            <p class="text-gray-600 italic">
              "The flexible learning format allowed me to balance work and studies perfectly. The certification I earned led to a promotion within 6 months!"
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
  name: 'AcademyTestimonials'
})
</script>

<style lang="postcss" scoped>
/* Stats */
.stat-card {
  @apply text-center p-4;
}

/* Testimonials */
.testimonial-card:hover {
  transform: translateY(-3px);
  transition: transform 0.3s ease;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .testimonial-card:hover {
    transform: translateY(-1px);
  }
}
</style>