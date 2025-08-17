<template>
  <section class="cta-section py-20 relative overflow-hidden" style="background: linear-gradient(135deg, #9333ea 0%, #7c3aed 100%) !important;">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
      <svg class="w-full h-full" viewBox="0 0 100 100" fill="none">
        <defs>
          <pattern id="grid-pattern" width="10" height="10" patternUnits="userSpaceOnUse">
            <path d="m 10,0 0,10 -10,0" stroke="white" stroke-width="0.5" fill="none" />
          </pattern>
        </defs>
        <rect width="100" height="100" fill="url(#grid-pattern)" />
      </svg>
    </div>

    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
      <div class="text-center">
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
          Ready to Advance Your HR Career?
        </h2>
        <p class="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
          Join thousands of HR professionals who have transformed their careers with RadixHR Academy.
          Start your learning journey today and unlock your potential.
        </p>

        <div class="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <button class="btn-cta-primary bg-white text-purple-700 px-8 py-4 rounded-xl hover:bg-purple-50 transition-all font-semibold inline-flex items-center gap-3 shadow-lg">
            <font-awesome-icon :icon="['fas', 'graduation-cap']" class="text-xl" />
            Start Learning Now
          </button>
          <button class="btn-cta-secondary bg-white/10 backdrop-blur-sm text-white px-8 py-4 rounded-xl hover:bg-white/20 transition-all font-semibold inline-flex items-center gap-3 border border-white/20">
            <font-awesome-icon :icon="['fas', 'calendar']" class="text-xl" />
            Schedule Demo
          </button>
        </div>

        <!-- Free Trial Benefits -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div class="benefit-item text-center">
            <font-awesome-icon :icon="['fas', 'clock']" class="text-3xl text-white mb-2" />
            <p class="text-purple-100 text-sm">7-Day Free Trial</p>
          </div>
          <div class="benefit-item text-center">
            <font-awesome-icon :icon="['fas', 'certificate']" class="text-3xl text-white mb-2" />
            <p class="text-purple-100 text-sm">Instant Certification</p>
          </div>
          <div class="benefit-item text-center">
            <font-awesome-icon :icon="['fas', 'headset']" class="text-3xl text-white mb-2" />
            <p class="text-purple-100 text-sm">24/7 Support</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'AcademyCTA'
})
</script>

<style lang="postcss" scoped>
/* CTA Section */
.btn-cta-primary:hover {
  transform: translateY(-2px);
}

.btn-cta-secondary:hover {
  transform: translateY(-2px);
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .btn-cta-primary,
  .btn-cta-secondary {
    width: 100%;
    justify-content: center;
  }

  .benefit-item {
    margin-bottom: 1rem;
  }
}
</style>