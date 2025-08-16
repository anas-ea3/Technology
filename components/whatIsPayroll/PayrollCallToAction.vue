<template>
  <section
    class="payroll-cta-section text-white"
    style="background: linear-gradient(135deg, #9333ea 0%, #ec4899 100%) !important;"
  >
    <div class="container mx-auto px-4 py-20">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold mb-4">
          Ready to Transform Your Payroll Management?
        </h2>
        <p class="text-xl text-purple-100 max-w-2xl mx-auto">
          Join hundreds of organizations who trust RadixHR for their
          comprehensive payroll processing and workforce management solutions.
        </p>
      </div>

      <div
        class="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-16"
      >
        <!-- Demo Request -->
        <div class="cta-card">
          <div class="cta-icon demo-icon">
            <font-awesome-icon :icon="['fas', 'play-circle']" />
          </div>
          <h3 class="cta-title">Schedule a Demo</h3>
          <p class="cta-description">
            See our payroll management system in action with a personalized
            demonstration tailored to your business needs and industry
            requirements.
          </p>
          <div class="cta-features">
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'check']" />
              <span style="color: white !important"
                >30-minute personalized demo</span
              >
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'check']" />
              <span style="color: white !important"
                >Payroll-specific examples</span
              >
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'check']" />
              <span style="color: white !important"
                >Q&A with payroll experts</span
              >
            </div>
          </div>
          <NuxtLink to="/contact" class="cta-button primary">
            <font-awesome-icon :icon="['fas', 'calendar']" class="mr-2" />
            Schedule Demo
          </NuxtLink>
        </div>

        <!-- Free Trial -->
        <div class="cta-card featured">
          <div class="cta-badge">Most Popular</div>
          <div class="cta-icon trial-icon">
            <font-awesome-icon :icon="['fas', 'rocket']" />
          </div>
          <h3 class="cta-title">Start Free Trial</h3>
          <p class="cta-description">
            Try RadixHR payroll management free for 30 days with full access to
            all payroll features and comprehensive support.
          </p>
          <div class="cta-features">
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'check']" />
              <span style="color: white !important">30-day free trial</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'check']" />
              <span style="color: white !important"
                >Full payroll feature access</span
              >
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'check']" />
              <span style="color: white !important"
                >No credit card required</span
              >
            </div>
          </div>
          <NuxtLink to="/contact" class="cta-button featured">
            <font-awesome-icon :icon="['fas', 'gift']" class="mr-2" />
            Start Free Trial
          </NuxtLink>
        </div>

        <!-- Consultation -->
        <div class="cta-card">
          <div class="cta-icon consultation-icon">
            <font-awesome-icon :icon="['fas', 'users']" />
          </div>
          <h3 class="cta-title">Expert Consultation</h3>
          <p class="cta-description">
            Get personalized advice from our payroll management experts to plan
            your payroll system implementation strategy and compliance approach.
          </p>
          <div class="cta-features">
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'check']" />
              <span style="color: white !important"
                >Free consultation call</span
              >
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'check']" />
              <span style="color: white !important"
                >Custom payroll implementation</span
              >
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'check']" />
              <span style="color: white !important">ROI calculation</span>
            </div>
          </div>
          <NuxtLink to="/contact" class="cta-button primary">
            <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
            Book Consultation
          </NuxtLink>
        </div>
      </div>

      <!-- Quick Stats -->
      <div class="stats-section mb-16">
        <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div class="stat-item">
            <div class="stat-number">500+</div>
            <div class="stat-label">Organizations</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">99.9%</div>
            <div class="stat-label">Processing Accuracy</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">24/7</div>
            <div class="stat-label">Support</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">&lt; 5min</div>
            <div class="stat-label">Processing Time</div>
          </div>
        </div>
      </div>

      <!-- Trust Indicators -->
      <div
        class="trust-section mt-16 pt-12 border-t"
        style="border-color: rgba(255, 255, 255, 0.2)"
      >
        <div class="text-center mb-8">
          <h3 class="text-xl font-semibold mb-4">
            Trusted by Leading Organizations
          </h3>
        </div>
        <div
          class="flex flex-wrap justify-center items-center gap-8 opacity-70"
        >
          <div class="trust-badge">
            <font-awesome-icon
              :icon="['fas', 'shield-alt']"
              class="text-2xl mr-2"
            />
            <span>ISO 27001 Certified</span>
          </div>
          <div class="trust-badge">
            <font-awesome-icon :icon="['fas', 'lock']" class="text-2xl mr-2" />
            <span>GDPR Compliant</span>
          </div>
          <div class="trust-badge">
            <font-awesome-icon :icon="['fas', 'award']" class="text-2xl mr-2" />
            <span>SOC 2 Type II</span>
          </div>
          <div class="trust-badge">
            <font-awesome-icon :icon="['fas', 'star']" class="text-2xl mr-2" />
            <span>4.8/5 Rating</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PayrollCallToAction',
})
</script>

<style lang="postcss" scoped>
.payroll-cta-section {
  @apply relative overflow-hidden;
}

.payroll-cta-section::before {
  content: '';
  @apply absolute inset-0 opacity-10;
  background-image: radial-gradient(
      circle at 20% 50%,
      rgba(255, 255, 255, 0.3) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 80% 20%,
      rgba(255, 255, 255, 0.3) 0%,
      transparent 50%
    ),
    radial-gradient(
      circle at 40% 80%,
      rgba(255, 255, 255, 0.3) 0%,
      transparent 50%
    );
}

.cta-card {
  @apply relative text-center border border-white/20;
  background-color: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 1.5rem;
  padding: 2rem;
  transition: all 0.3s ease;
}

.cta-card:hover {
  @apply transform -translate-y-2;
  background-color: rgba(255, 255, 255, 0.15);
}

.cta-card.featured {
  @apply scale-105;
  border-color: rgba(255, 255, 255, 0.4);
  background-color: rgba(255, 255, 255, 0.15);
}

.cta-badge {
  @apply absolute -top-3 left-1/2 transform -translate-x-1/2 bg-white text-purple-600 px-4 py-1 rounded-full text-sm font-semibold;
}

.cta-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-3xl mx-auto mb-4;
}

.demo-icon {
  background-color: rgba(59, 130, 246, 0.2);
  @apply text-blue-300;
}

.trial-icon {
  background-color: rgba(34, 197, 94, 0.2);
  @apply text-green-300;
}

.consultation-icon {
  background-color: rgba(139, 92, 246, 0.2);
  @apply text-purple-300;
}

.cta-title {
  @apply text-xl font-semibold mb-3;
  font-family: 'Rubik', sans-serif;
}

.cta-description {
  @apply text-purple-100 mb-6;
  font-family: 'Asap', sans-serif;
}

.cta-features {
  @apply space-y-3 mb-6 text-left;
}

.feature-item {
  @apply flex items-center text-sm;
  color: white !important;
}

.feature-item span {
  color: white !important;
}

.feature-item svg {
  @apply text-green-400 mr-3;
}

.cta-button {
  @apply px-6 py-3 rounded-lg font-semibold transition-all duration-300 inline-flex items-center;
}

.cta-button.primary {
  @apply bg-white text-purple-600;
}

.cta-button.primary:hover {
  @apply bg-gray-100 transform scale-105;
}

.cta-button.featured {
  @apply bg-gradient-to-r from-green-500 to-emerald-500 text-white;
}

.cta-button.featured:hover {
  @apply from-green-600 to-emerald-600 transform scale-105;
}

/* Stats Section */
.stats-section {
  @apply text-center;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply text-3xl font-bold mb-2;
}

.stat-label {
  @apply text-purple-100;
}

/* Trust Section */
.trust-section {
  @apply text-center;
}

.trust-badge {
  @apply flex items-center bg-white/10 px-4 py-2 rounded-full text-sm font-medium;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .cta-card {
    @apply p-6;
  }

  .cta-card.featured {
    @apply scale-100;
  }

  .cta-icon {
    @apply w-12 h-12 text-2xl mb-3;
  }

  .stats-section .stat-number {
    @apply text-2xl;
  }

  .trust-badge {
    @apply text-xs px-3 py-1;
  }
}
</style>
