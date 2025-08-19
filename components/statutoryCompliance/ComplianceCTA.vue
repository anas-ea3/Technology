<template>
  <section
    class="compliance-cta py-20 bg-gradient-to-br from-purple-50 via-white to-pink-50 relative overflow-hidden"
  >
    <!-- Background Decorations -->
    <div class="absolute inset-0 opacity-30">
      <div
        class="absolute top-10 left-10 w-32 h-32 bg-gradient-to-br from-purple-200 to-purple-300 rounded-full blur-xl"
      ></div>
      <div
        class="absolute top-1/2 right-20 w-24 h-24 bg-gradient-to-br from-pink-200 to-pink-300 rounded-full blur-xl"
      ></div>
      <div
        class="absolute bottom-20 left-1/3 w-28 h-28 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full blur-xl"
      ></div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Main CTA Section -->
      <div class="max-w-4xl mx-auto text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-3 rounded-full inline-block mb-8 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'rocket']"
              class="mr-2 text-white"
            />
            <span class="text-white font-semibold">Ready to Get Started?</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Ensure Complete
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >Statutory Compliance</span
          >
          Today
        </h2>

        <p
          class="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed"
        >
          Join hundreds of UAE businesses that trust RadixHR for comprehensive
          statutory compliance management. Eliminate compliance risks, automate
          reporting, and stay ahead of regulatory changes.
        </p>

        <!-- CTA Buttons -->
        <div class="flex flex-col sm:flex-row gap-6 justify-center mb-16">
          <NuxtLink to="/contact" class="cta-button primary">
            <font-awesome-icon :icon="['fas', 'shield-halved']" class="mr-3" />
            Start Your Compliance Journey
            <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-3" />
          </NuxtLink>
          <NuxtLink to="/why-radixhr" class="cta-button secondary">
            <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-3" />
            Watch Demo
          </NuxtLink>
        </div>

        <!-- Trust Indicators -->
        <div class="flex items-center justify-center space-x-8 mb-12 flex-wrap">
          <div class="trust-item">
            <div class="trust-icon">
              <font-awesome-icon :icon="['fas', 'certificate']" />
            </div>
            <span class="trust-text">UAE Certified</span>
          </div>
          <div class="trust-item">
            <div class="trust-icon">
              <font-awesome-icon :icon="['fas', 'lock']" />
            </div>
            <span class="trust-text">Secure & Compliant</span>
          </div>
          <div class="trust-item">
            <div class="trust-icon">
              <font-awesome-icon :icon="['fas', 'headset']" />
            </div>
            <span class="trust-text">24/7 Support</span>
          </div>
        </div>
      </div>

      <!-- Three-Column Options -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <!-- Free Trial -->
        <div class="cta-card trial-card">
          <div class="cta-card-header">
            <div class="cta-card-icon trial-icon">
              <font-awesome-icon :icon="['fas', 'gift']" />
            </div>
            <h3 class="cta-card-title">Start Free Trial</h3>
            <p class="cta-card-subtitle">No commitment, full features</p>
          </div>
          <div class="cta-card-body">
            <div class="price">
              <span class="price-currency">FREE</span>
              <span class="price-period">for 30 days</span>
            </div>
            <ul class="feature-list">
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Full compliance monitoring
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Automated reporting
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                UAE law updates
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Document management
              </li>
            </ul>
          </div>
          <div class="cta-card-footer">
            <NuxtLink to="/contact" class="card-button trial">
              Start Free Trial
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </NuxtLink>
          </div>
        </div>

        <!-- Book Demo -->
        <div class="cta-card demo-card featured">
          <div class="popular-badge">
            <span>Most Popular</span>
          </div>
          <div class="cta-card-header">
            <div class="cta-card-icon demo-icon">
              <font-awesome-icon :icon="['fas', 'video']" />
            </div>
            <h3 class="cta-card-title">Book a Demo</h3>
            <p class="cta-card-subtitle">Personalized walkthrough</p>
          </div>
          <div class="cta-card-body">
            <div class="demo-time">
              <span class="demo-duration">30 min</span>
              <span class="demo-label">personalized session</span>
            </div>
            <ul class="feature-list">
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Live compliance demo
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Custom use case review
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                ROI calculation
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Implementation planning
              </li>
            </ul>
          </div>
          <div class="cta-card-footer">
            <NuxtLink to="/contact" class="card-button demo">
              Book Demo Now
              <font-awesome-icon :icon="['fas', 'calendar']" class="ml-2" />
            </NuxtLink>
          </div>
        </div>

        <!-- Consultation -->
        <div class="cta-card consultation-card">
          <div class="cta-card-header">
            <div class="cta-card-icon consultation-icon">
              <font-awesome-icon :icon="['fas', 'user-tie']" />
            </div>
            <h3 class="cta-card-title">Expert Consultation</h3>
            <p class="cta-card-subtitle">Compliance strategy session</p>
          </div>
          <div class="cta-card-body">
            <div class="consultation-value">
              <span class="consultation-price">FREE</span>
              <span class="consultation-label">strategy session</span>
            </div>
            <ul class="feature-list">
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Compliance gap analysis
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Risk assessment
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Implementation roadmap
              </li>
              <li>
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="check-icon"
                />
                Best practices guide
              </li>
            </ul>
          </div>
          <div class="cta-card-footer">
            <NuxtLink to="/contact" class="card-button consultation">
              Schedule Consultation
              <font-awesome-icon
                :icon="['fas', 'calendar-check']"
                class="ml-2"
              />
            </NuxtLink>
          </div>
        </div>
      </div>

      <!-- Bottom Support Section -->
      <div class="text-center mt-16 pt-12 border-t border-gray-200">
        <div
          class="flex items-center justify-center space-x-6 text-gray-600 flex-wrap"
        >
          <div class="flex items-center">
            <font-awesome-icon
              :icon="['fas', 'phone']"
              class="mr-2 text-purple-600"
            />
            <span>Call: +971 52 86 21714</span>
          </div>
          <div class="flex items-center">
            <font-awesome-icon
              :icon="['fas', 'envelope']"
              class="mr-2 text-purple-600"
            />
            <span>Email: info@radixhr.com</span>
          </div>
          <div class="flex items-center">
            <font-awesome-icon
              :icon="['fas', 'clock']"
              class="mr-2 text-purple-600"
            />
            <span>Available 9 AM - 6 PM GST</span>
          </div>
        </div>
        <p class="text-gray-500 mt-4">
          Have questions? Our compliance experts are here to help you navigate
          UAE labor laws.
        </p>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'ComplianceCTA',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe with Production Fallback */
.text-gradient-safe {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #8b5cf6 !important;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
  }
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(139, 92, 246, 0.15);
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
  color: white !important;
}

/* Main CTA Buttons */
.cta-button {
  @apply inline-flex items-center justify-center px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  min-width: 250px;
}

.cta-button.primary {
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
  color: white;
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.3);
}

.cta-button.primary:hover {
  background: linear-gradient(135deg, #7c3aed, #db2777);
  box-shadow: 0 12px 35px rgba(139, 92, 246, 0.4);
}

.cta-button.secondary {
  @apply bg-white text-gray-700 border-2;
  border-color: rgba(139, 92, 246, 0.3);
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.cta-button.secondary:hover {
  border-color: rgba(139, 92, 246, 0.5);
  background: rgba(139, 92, 246, 0.05);
  color: #7c3aed;
}

/* Trust Indicators */
.trust-item {
  @apply flex flex-col items-center space-y-2;
}

.trust-icon {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white text-lg;
  background: linear-gradient(135deg, #8b5cf6, #ec4899);
}

.trust-text {
  @apply text-sm font-medium text-gray-600;
  font-family: 'Asap', sans-serif;
}

/* CTA Cards */
.cta-card {
  @apply relative bg-white rounded-3xl p-8 border transition-all duration-300 hover:shadow-lg;
  border-color: rgba(139, 92, 246, 0.1);
  backdrop-filter: blur(10px);
}

.cta-card:hover {
  transform: translateY(-4px);
  border-color: rgba(139, 92, 246, 0.2);
  box-shadow: 0 20px 40px rgba(139, 92, 246, 0.1);
}

.cta-card.featured {
  border-color: rgba(139, 92, 246, 0.3);
  box-shadow: 0 15px 35px rgba(139, 92, 246, 0.15);
}

.popular-badge {
  @apply absolute -top-3 left-1/2 transform -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold text-white;
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.cta-card-header {
  @apply text-center mb-8;
}

.cta-card-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl mx-auto mb-4;
}

.trial-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.demo-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.consultation-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.cta-card-title {
  @apply text-2xl font-bold text-gray-800 mb-2;
  font-family: 'Rubik', sans-serif;
}

.cta-card-subtitle {
  @apply text-gray-600;
  font-family: 'Asap', sans-serif;
}

.cta-card-body {
  @apply mb-8;
}

/* Pricing/Value Display */
.price {
  @apply text-center mb-6;
}

.price-currency {
  @apply text-3xl font-bold text-gray-800;
  font-family: 'Rubik', sans-serif;
}

.price-period {
  @apply text-gray-600 ml-2;
  font-family: 'Asap', sans-serif;
}

.demo-time {
  @apply text-center mb-6;
}

.demo-duration {
  @apply text-3xl font-bold text-gray-800;
  font-family: 'Rubik', sans-serif;
}

.demo-label {
  @apply text-gray-600 ml-2;
  font-family: 'Asap', sans-serif;
}

.consultation-value {
  @apply text-center mb-6;
}

.consultation-price {
  @apply text-3xl font-bold text-gray-800;
  font-family: 'Rubik', sans-serif;
}

.consultation-label {
  @apply text-gray-600 ml-2;
  font-family: 'Asap', sans-serif;
}

/* Feature Lists */
.feature-list {
  @apply space-y-3;
}

.feature-list li {
  @apply flex items-center text-gray-700 text-sm;
  font-family: 'Asap', sans-serif;
}

.check-icon {
  @apply text-green-500 mr-3 flex-shrink-0;
}

/* Card Buttons */
.card-button {
  @apply w-full inline-flex items-center justify-center px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300;
}

.card-button.trial {
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
}

.card-button.trial:hover {
  background: linear-gradient(135deg, #059669, #047857);
  transform: translateY(-2px);
}

.card-button.demo {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
  color: white;
}

.card-button.demo:hover {
  background: linear-gradient(135deg, #7c3aed, #6d28d9);
  transform: translateY(-2px);
}

.card-button.consultation {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  color: white;
}

.card-button.consultation:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e40af);
  transform: translateY(-2px);
}

/* Typography matching home page */
h2,
h3 {
  font-family: 'Rubik', sans-serif;
}

p,
span {
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .trust-item {
    @apply mb-6;
  }

  .cta-button {
    @apply w-full;
    min-width: auto;
  }
}

@media (max-width: 768px) {
  .cta-card {
    @apply p-6;
  }

  .trust-item {
    @apply flex-row space-y-0 space-x-3;
  }

  .trust-icon {
    @apply w-8 h-8 text-sm;
  }

  .cta-card-icon {
    @apply w-12 h-12 text-xl;
  }

  .price-currency,
  .demo-duration,
  .consultation-price {
    @apply text-2xl;
  }
}
</style>
