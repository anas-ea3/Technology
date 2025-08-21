<template>
  <section class="holiday-cta-section py-16"
           style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-4xl mx-auto text-center">
        <div class="cta-content">
          <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
            Streamline Holiday Management with
            <span class="text-gradient-cta">RadixHR</span>
          </h2>
          <p class="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Take the complexity out of holiday planning with our comprehensive HR software. 
            Automate calculations, ensure compliance, and improve employee satisfaction.
          </p>

          <!-- Key Benefits -->
          <div class="benefits-grid mb-10">
            <div class="benefit-item">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <span class="benefit-text">Save 80% Planning Time</span>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'shield-halved']" />
              </div>
              <span class="benefit-text">100% Compliance</span>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'users']" />
              </div>
              <span class="benefit-text">Happier Employees</span>
            </div>
          </div>

          <!-- CTA Buttons -->
          <div class="cta-buttons mb-12">
            <NuxtLink to="/contact" class="primary-cta-btn">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Start Free Trial
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </NuxtLink>
            <button class="secondary-cta-btn" @click="scheduleDemo">
              <font-awesome-icon :icon="['fas', 'calendar-check']" class="mr-2" />
              Schedule Demo
            </button>
          </div>

         
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators">
          <div class="trust-item">
            <div class="trust-number">500+</div>
            <div class="trust-label">Companies Trust Us</div>
          </div>
          <div class="trust-item">
            <div class="trust-number">99.9%</div>
            <div class="trust-label">Uptime Guarantee</div>
          </div>
          <div class="trust-item">
            <div class="trust-number">50+</div>
            <div class="trust-label">Countries Supported</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Background Elements -->
    <div class="cta-background-elements">
      <div class="floating-element element-1"></div>
      <div class="floating-element element-2"></div>
      <div class="floating-element element-3"></div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HolidayCTASection',
  methods: {
    scheduleDemo() {
      // Navigate to demo scheduling page or open modal
      this.$router.push('/contact')
    }
  }
})
</script>

<style lang="postcss" scoped>
.holiday-cta-section {
  position: relative;
  overflow: hidden;
}

.text-gradient-cta {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-cta {
    color: #703a95 !important;
    background: none !important;
  }
}

.cta-content {
  position: relative;
  z-index: 10;
}

.benefits-grid {
  @apply grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto;
}

.benefit-item {
  @apply flex flex-col items-center text-center;
}

.benefit-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-3;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.3);
}

.benefit-text {
  @apply text-white font-semibold;
}

.cta-buttons {
  @apply flex flex-col sm:flex-row items-center justify-center gap-4;
}

.primary-cta-btn {
  @apply inline-flex items-center px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.4);
}

.primary-cta-btn:hover {
  background: linear-gradient(135deg, #5c2d72, #703a95) !important;
  box-shadow: 0 12px 35px rgba(112, 58, 149, 0.6);
}

.secondary-cta-btn {
  @apply inline-flex items-center px-8 py-4 rounded-full font-semibold text-lg border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all duration-300;
}

.contact-info {
  @apply grid grid-cols-1 md:grid-cols-3 gap-6 max-w-2xl mx-auto;
}

.contact-item {
  @apply flex items-center justify-center space-x-3;
}

.contact-icon {
  @apply w-6 h-6;
  color: #703a95 !important;
}

.contact-details {
  @apply flex flex-col;
}

.contact-label {
  @apply text-sm text-gray-400 uppercase tracking-wider;
}

.contact-value {
  @apply text-white font-semibold transition-colors duration-300;
}

.contact-value:hover {
  color: #8b5cf6 !important;
}

.trust-indicators {
  @apply grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 pt-8 border-t border-gray-700;
}

.trust-item {
  @apply text-center;
}

.trust-number {
  @apply text-3xl font-bold text-white mb-2;
}

.trust-label {
  @apply text-gray-400 text-sm;
}

.cta-background-elements {
  @apply absolute inset-0 pointer-events-none;
}

.floating-element {
  @apply absolute rounded-full opacity-10;
  background: linear-gradient(135deg, #703a95, #8b5cf6);
  animation: float 8s ease-in-out infinite;
}

.element-1 {
  width: 200px;
  height: 200px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.element-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 10%;
  animation-delay: 3s;
}

.element-3 {
  width: 100px;
  height: 100px;
  bottom: 20%;
  left: 15%;
  animation-delay: 6s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(10deg);
  }
  66% {
    transform: translateY(10px) rotate(-10deg);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .benefits-grid {
    @apply grid-cols-1 gap-4;
  }

  .benefit-icon {
    @apply w-12 h-12 text-xl mb-2;
  }

  .cta-buttons {
    @apply flex-col w-full;
  }

  .primary-cta-btn, .secondary-cta-btn {
    @apply w-full justify-center text-base px-6 py-3;
  }

  .contact-info {
    @apply grid-cols-1 gap-4;
  }

  .contact-item {
    @apply justify-start;
  }

  .trust-indicators {
    @apply grid-cols-1 gap-6 mt-12 pt-6;
  }

  .trust-number {
    @apply text-2xl;
  }

  .floating-element {
    display: none;
  }
}
</style>