<template>
  <div class="customers-cta-section py-16 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Main CTA Section -->
      <div class="main-cta bg-gray-50 rounded-3xl p-8 lg:p-12 text-center">
        <div class="cta-content max-w-4xl mx-auto">
          <!-- Header -->
          <div class="cta-header mb-8">
            <h2 class="cta-title text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
              Join Our Growing Customer Family
            </h2>
            <p class="cta-description text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
              Ready to transform your HR operations? Join thousands of organizations who trust RadixHR for their workforce management needs.
            </p>
          </div>

          <!-- Benefits Grid -->
          <div class="benefits-grid grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div class="benefit-item">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'rocket']" class="text-blue-600" />
              </div>
              <h3 class="benefit-title">Quick Implementation</h3>
              <p class="benefit-description">Get started in just 48 hours with our expert onboarding team</p>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'headset']" class="text-green-600" />
              </div>
              <h3 class="benefit-title">24/7 Support</h3>
              <p class="benefit-description">Round-the-clock assistance from our dedicated support specialists</p>
            </div>
            <div class="benefit-item">
              <div class="benefit-icon">
                <font-awesome-icon :icon="['fas', 'shield']" class="text-purple-600" />
              </div>
              <h3 class="benefit-title">100% Secure</h3>
              <p class="benefit-description">Enterprise-grade security with full UAE compliance</p>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="cta-actions flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <NuxtLink to="/contact">
              <button class="cta-primary-btn">
                <font-awesome-icon :icon="['fas', 'play']" class="mr-2" />
                Start Free Trial
              </button>
            </NuxtLink>
            <NuxtLink to="/contact">
              <button class="cta-secondary-btn">
                <font-awesome-icon :icon="['fas', 'calendar-check']" class="mr-2" />
                Schedule Demo
              </button>
            </NuxtLink>
          </div>

          <!-- Trust Indicators -->
          <div class="trust-indicators">
            <p class="trust-text text-sm text-gray-600 mb-4">
              Trusted by 1000+ companies • No setup fees • Cancel anytime
            </p>
            <div class="trust-badges flex items-center justify-center space-x-6">
              <div class="trust-badge">
                <font-awesome-icon :icon="['fas', 'star']" class="text-yellow-500" />
                <span class="badge-text">4.9/5 Rating</span>
              </div>
              <div class="trust-badge">
                <font-awesome-icon :icon="['fas', 'shield-halved']" class="text-green-500" />
                <span class="badge-text">UAE Compliant</span>
              </div>
              <div class="trust-badge">
                <font-awesome-icon :icon="['fas', 'clock']" class="text-blue-500" />
                <span class="badge-text">99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Customer Onboarding Process -->
      <div class="onboarding-process mt-16">
        <div class="process-header text-center mb-12">
          <h3 class="process-title text-2xl lg:text-3xl font-bold text-gray-800 mb-4">
            Your Journey to Success
          </h3>
          <p class="process-description text-gray-600 max-w-2xl mx-auto">
            Our proven onboarding process ensures you get maximum value from day one
          </p>
        </div>

        <div class="process-steps grid grid-cols-1 md:grid-cols-4 gap-8">
          <!-- Step 1 -->
          <div class="process-step">
            <div class="step-number">1</div>
            <div class="step-icon">
              <font-awesome-icon :icon="['fas', 'comments']" />
            </div>
            <h4 class="step-title">Consultation</h4>
            <p class="step-description">
              Free consultation to understand your specific needs and requirements
            </p>
          </div>

          <!-- Step 2 -->
          <div class="process-step">
            <div class="step-number">2</div>
            <div class="step-icon">
              <font-awesome-icon :icon="['fas', 'user-gear']" />
            </div>
            <h4 class="step-title">Setup</h4>
            <p class="step-description">
              Custom configuration and data migration handled by our experts
            </p>
          </div>

          <!-- Step 3 -->
          <div class="process-step">
            <div class="step-number">3</div>
            <div class="step-icon">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" />
            </div>
            <h4 class="step-title">Training</h4>
            <p class="step-description">
              Comprehensive training for your team to maximize productivity
            </p>
          </div>

          <!-- Step 4 -->
          <div class="process-step">
            <div class="step-number">4</div>
            <div class="step-icon">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <h4 class="step-title">Success</h4>
            <p class="step-description">
              Ongoing support and optimization for continuous improvement
            </p>
          </div>
        </div>
      </div>

      <!-- Enterprise Contact Form -->
      <div class="enterprise-section mt-16">
        <div class="enterprise-container bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <!-- Left Side - Info -->
            <div class="enterprise-info">
              <h3 class="enterprise-title text-2xl font-bold text-gray-800 mb-4">
                Enterprise Solutions
              </h3>
              <p class="enterprise-description text-gray-600 mb-6">
                Need a custom solution for your large organization? Our enterprise team specializes in complex implementations and custom integrations.
              </p>
              <div class="enterprise-features space-y-3">
                <div class="feature-item flex items-center">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-3" />
                  <span class="text-gray-700">Custom integrations and workflows</span>
                </div>
                <div class="feature-item flex items-center">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-3" />
                  <span class="text-gray-700">Dedicated account management</span>
                </div>
                <div class="feature-item flex items-center">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-3" />
                  <span class="text-gray-700">Priority support and SLA</span>
                </div>
                <div class="feature-item flex items-center">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-3" />
                  <span class="text-gray-700">Advanced security and compliance</span>
                </div>
              </div>
            </div>

            <!-- Right Side - Form -->
            <div class="enterprise-form">
              <form class="contact-form">
                <div class="form-group">
                  <label class="form-label">Company Name *</label>
                  <input type="text" class="form-input" placeholder="Your company name" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Contact Person *</label>
                  <input type="text" class="form-input" placeholder="Your full name" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Email *</label>
                  <input type="email" class="form-input" placeholder="your.email@company.com" required />
                </div>
                <div class="form-group">
                  <label class="form-label">Company Size</label>
                  <select class="form-select">
                    <option>500-1000 employees</option>
                    <option>1000-5000 employees</option>
                    <option>5000+ employees</option>
                  </select>
                </div>
                <div class="form-group">
                  <label class="form-label">Message</label>
                  <textarea class="form-textarea" rows="3" placeholder="Tell us about your requirements..."></textarea>
                </div>
                <button type="submit" class="form-submit-btn">
                  <font-awesome-icon :icon="['fas', 'paper-plane']" class="mr-2" />
                  Contact Enterprise Team
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CustomersCTA',
})
</script>

<style lang="postcss" scoped>
/* Main CTA Section */
.main-cta {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  border: 1px solid #e5e7eb;
}

.cta-header {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.2s;
}

.cta-title {
  color: #374151;
}

.cta-description {
  @apply text-base;
}

/* Benefits Grid */
.benefits-grid {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.4s;
}

.benefit-item {
  @apply text-center p-4;
}

.benefit-icon {
  @apply w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full;
  background: rgba(59, 130, 246, 0.1);
}

.benefit-title {
  @apply text-lg font-semibold text-gray-800 mb-2;
}

.benefit-description {
  @apply text-sm text-gray-600;
}

/* CTA Actions */
.cta-actions {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.6s;
}

.cta-primary-btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(90deg, #703a95 0%, #5a2c75 100%) !important;
  color: white !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.4);
}

.cta-primary-btn:hover {
  background: linear-gradient(90deg, #5a2c75 0%, #4a2460 100%) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.6);
}

.cta-secondary-btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg border border-gray-300 text-gray-700 bg-white transition-all duration-300 transform hover:scale-105;
}

.cta-secondary-btn:hover {
  @apply bg-gray-50 border-gray-400;
}

/* Trust Indicators */
.trust-indicators {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.8s;
}

.trust-text {
  @apply font-medium;
}

.trust-badges {
  @apply flex-wrap gap-4;
}

.trust-badge {
  @apply flex items-center space-x-2 text-sm;
}

.badge-text {
  @apply font-medium text-gray-700;
}

/* Onboarding Process */
.onboarding-process {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1s;
}

.process-header {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 1.2s;
}

.process-title {
  color: #374151;
}

.process-steps {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 1.4s;
}

.process-step {
  @apply text-center relative;
}

.step-number {
  @apply absolute -top-3 -right-3 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
  z-index: 10;
}

.step-icon {
  @apply w-16 h-16 mx-auto mb-4 flex items-center justify-center rounded-full text-white text-xl;
  background: linear-gradient(135deg, #703a95, #5a2c75) !important;
}

.step-title {
  @apply text-lg font-semibold text-gray-800 mb-3;
}

.step-description {
  @apply text-sm text-gray-600 leading-relaxed;
}

/* Enterprise Section */
.enterprise-section {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1.6s;
}

.enterprise-container {
  border: 1px solid #e5e7eb;
}

.enterprise-title {
  color: #374151;
}

.enterprise-description {
  @apply text-base;
}

.feature-item {
  @apply text-sm;
}

/* Form Styles */
.contact-form {
  @apply space-y-4;
}

.form-group {
  @apply flex flex-col;
}

.form-label {
  @apply text-sm font-medium text-gray-700 mb-2;
}

.form-input,
.form-select,
.form-textarea {
  @apply px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200;
}

.form-input:focus,
.form-select:focus,
.form-textarea:focus {
  outline: none;
  box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1);
}

.form-submit-btn {
  @apply w-full px-6 py-3 rounded-lg font-semibold transition-all duration-300;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
  color: white;
  border: none;
}

.form-submit-btn:hover {
  background: linear-gradient(135deg, #1d4ed8, #1e3a8a) !important;
  transform: translateY(-1px);
  box-shadow: 0 4px 15px rgba(59, 130, 246, 0.4);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .main-cta {
    @apply p-6;
  }

  .benefits-grid {
    @apply grid-cols-1 gap-4;
  }

  .cta-actions {
    @apply flex-col max-w-sm mx-auto;
  }

  .cta-primary-btn,
  .cta-secondary-btn {
    @apply w-full justify-center;
  }

  .process-steps {
    @apply grid-cols-1 gap-6;
  }

  .trust-badges {
    @apply flex-col space-x-0 space-y-2;
  }

  .enterprise-container {
    @apply p-6;
  }

  .process-title,
  .cta-title {
    @apply text-2xl lg:text-3xl;
  }

  .enterprise-title {
    @apply text-xl;
  }
}
</style>