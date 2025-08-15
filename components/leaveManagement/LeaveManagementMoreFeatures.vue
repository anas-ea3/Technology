<template>
  <div class="more-features py-20 bg-white relative overflow-hidden">
    <!-- Background Decorations -->
    <div class="absolute inset-0">
      <div class="absolute top-0 left-0 w-full h-full opacity-5">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="more-features-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10,0 L 0,0 0,10"
                fill="none"
                stroke="#8B5CF6"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#more-features-grid)" />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
          style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'star']"
              class="mr-2 text-white"
            />
            <span class="font-semibold text-white">Additional Features</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          More
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-pink-600"
            >Features</span
          >
          to Enhance Your Leave Management
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover additional powerful features that make RadixHR's leave
          management system the most comprehensive solution for your
          organization's needs.
        </p>
      </div>

      <!-- Features Grid -->
      <div
        class="features-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
      >
        <!-- Leave Types -->
        <div class="feature-card group">
          <div class="feature-icon-wrapper">
            <div
              class="feature-icon"
              style="background: linear-gradient(90deg, #3b82f6 0%, #2563eb 100%) !important;"
            >
              <img
                src="~/assets/icons/leave-type.png"
                alt="Leave Types"
                class="w-8 h-8"
              />
            </div>
            <div class="icon-glow"></div>
          </div>
          <h3 class="feature-title">Leave Types</h3>
          <p class="feature-description">
            Configure multiple leave types including annual, sick, maternity,
            emergency, and custom leave categories tailored to your
            organization's policies.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Unlimited leave types</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Custom categories</span>
            </div>
          </div>
        </div>

        <!-- Manage Leave -->
        <div class="feature-card group">
          <div class="feature-icon-wrapper">
            <div
              class="feature-icon"
              style="background: linear-gradient(90deg, #10b981 0%, #059669 100%) !important;"
            >
              <img
                src="~/assets/icons/manage-leave.png"
                alt="Manage Leave"
                class="w-8 h-8"
              />
            </div>
            <div class="icon-glow"></div>
          </div>
          <h3 class="feature-title">Manage Leave</h3>
          <p class="feature-description">
            Comprehensive leave management dashboard for HR teams to oversee all
            leave requests, approvals, and employee leave balances in one
            centralized location.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Centralized dashboard</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Real-time overview</span>
            </div>
          </div>
        </div>

        <!-- Leave Accruals -->
        <div class="feature-card group">
          <div class="feature-icon-wrapper">
            <div
              class="feature-icon"
              style="background: linear-gradient(90deg, #8b5cf6 0%, #7c3aed 100%) !important;"
            >
              <img
                src="~/assets/icons/leave-accural.png"
                alt="Leave Accruals"
                class="w-8 h-8"
              />
            </div>
            <div class="icon-glow"></div>
          </div>
          <h3 class="feature-title">Leave Accruals</h3>
          <p class="feature-description">
            Automated leave accrual system that calculates and credits leave
            balances based on your configured policies, tenure, and working
            patterns.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Automatic calculations</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Tenure-based rules</span>
            </div>
          </div>
        </div>

        <!-- Leave Allocations -->
        <div class="feature-card group">
          <div class="feature-icon-wrapper">
            <div
              class="feature-icon"
              style="background: linear-gradient(90deg, #f97316 0%, #ea580c 100%) !important;"
            >
              <img
                src="~/assets/icons/leave-allocation.png"
                alt="Leave Allocations"
                class="w-8 h-8"
              />
            </div>
            <div class="icon-glow"></div>
          </div>
          <h3 class="feature-title">Leave Allocations</h3>
          <p class="feature-description">
            Flexible leave allocation system allowing you to assign different
            leave entitlements to employees based on their role, department, or
            contract terms.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Role-based allocations</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Bulk assignments</span>
            </div>
          </div>
        </div>

        <!-- Leave Rollover -->
        <div class="feature-card group">
          <div class="feature-icon-wrapper">
            <div class="feature-icon" style="background: linear-gradient(90deg, #ef4444 0%, #dc2626 100%) !important;">
              <img
                src="~/assets/icons/leave-rollover.png"
                alt="Leave Rollover"
                class="w-8 h-8"
              />
            </div>
            <div class="icon-glow"></div>
          </div>
          <h3 class="feature-title">Leave Rollover</h3>
          <p class="feature-description">
            Configure leave rollover policies to handle unused leave balances at
            year-end, with options for full rollover, partial rollover, or
            expiry based on your policies.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Flexible rollover rules</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Automated processing</span>
            </div>
          </div>
        </div>

        <!-- Advanced Analytics -->
        <div class="feature-card group">
          <div class="feature-icon-wrapper">
            <div
              class="feature-icon"
              style="background: linear-gradient(90deg, #14b8a6 0%, #0d9488 100%) !important;"
            >
              <font-awesome-icon
                :icon="['fas', 'chart-bar']"
                class="w-8 h-8 text-white"
              />
            </div>
            <div class="icon-glow"></div>
          </div>
          <h3 class="feature-title">Advanced Analytics</h3>
          <p class="feature-description">
            Comprehensive analytics and reporting tools to gain insights into
            leave patterns, trends, and employee usage across departments and
            time periods.
          </p>
          <div class="feature-benefits">
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Detailed reports</span>
            </div>
            <div class="benefit-item">
              <font-awesome-icon
                :icon="['fas', 'check']"
                class="text-green-500 mr-2"
              />
              <span>Trend analysis</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="cta-section text-center">
        <div class="cta-content max-w-4xl mx-auto">
          <h3 class="text-3xl lg:text-4xl font-bold text-gray-800 mb-6">
            Ready to Streamline Your Leave Management?
          </h3>
          <p class="text-xl text-gray-600 mb-8 leading-relaxed">
            Experience the power of comprehensive leave management with all
            features working seamlessly together to simplify your HR processes
            and improve employee satisfaction.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact" class="btn-primary">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Start Free Trial
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </NuxtLink>
            <NuxtLink to="/why-radixhr" class="btn-secondary">
              <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-2" />
              Watch Demo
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
  name: 'LeaveManagementMoreFeatures',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe - Production Compatible */
.text-gradient-safe {
  background: linear-gradient(135deg, #9333ea, #ec4899) !important;
  background: -webkit-linear-gradient(135deg, #9333ea, #ec4899) !important;
  background: -moz-linear-gradient(135deg, #9333ea, #ec4899) !important;
  background: -o-linear-gradient(135deg, #9333ea, #ec4899) !important;
  -webkit-background-clip: text !important;
  -moz-background-clip: text !important;
  background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  -moz-text-fill-color: transparent !important;
  color: transparent !important;
  display: inline-block;
  position: relative;
}

/* Fallback for unsupported browsers */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #9333ea !important;
    background: none !important;
    -webkit-text-fill-color: #9333ea !important;
  }
}

/* Badge */
.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(147, 51, 234, 0.15);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.2s;
  opacity: 0;
  transform: translateY(30px);
}

/* Section animations */
.text-center > h2 {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.4s;
}

.text-center > p {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.6s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Features Grid */
.features-grid {
  opacity: 0;
  transform: translateY(50px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.8s;
}

/* Feature Card */
.feature-card {
  @apply p-8 rounded-3xl border transition-all duration-500 cursor-pointer relative overflow-hidden;
  background: linear-gradient(135deg, #ffffff 0%, #fafbfc 100%);
  border-color: rgba(147, 51, 234, 0.1);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
  transform: translateY(20px);
  opacity: 0;
  animation: slideInUp 0.6s ease-out forwards;
}

.feature-card:nth-child(1) {
  animation-delay: 1s;
}
.feature-card:nth-child(2) {
  animation-delay: 1.1s;
}
.feature-card:nth-child(3) {
  animation-delay: 1.2s;
}
.feature-card:nth-child(4) {
  animation-delay: 1.3s;
}
.feature-card:nth-child(5) {
  animation-delay: 1.4s;
}
.feature-card:nth-child(6) {
  animation-delay: 1.5s;
}

@keyframes slideInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.feature-card::before {
  content: '';
  @apply absolute inset-0 opacity-0 transition-opacity duration-500;
  background: linear-gradient(
    135deg,
    rgba(147, 51, 234, 0.05),
    rgba(236, 72, 153, 0.05)
  );
}

.feature-card:hover,
.feature-card.active {
  transform: translateY(-8px);
  box-shadow: 0 20px 50px rgba(147, 51, 234, 0.15);
  border-color: rgba(147, 51, 234, 0.3);
}

.feature-card:hover::before,
.feature-card.active::before {
  opacity: 1;
}

/* Feature Icon */
.feature-icon-wrapper {
  @apply relative mb-6;
}

.feature-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center relative z-10;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
  transition: transform 0.3s ease;
}

.feature-card:hover .feature-icon {
  transform: translateY(-4px);
}

.icon-glow {
  @apply absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500;
  background: linear-gradient(
    45deg,
    rgba(147, 51, 234, 0.3),
    rgba(236, 72, 153, 0.3)
  );
  filter: blur(10px);
  z-index: 0;
}

.feature-card:hover .icon-glow {
  opacity: 0.6;
}

/* Feature Content */
.feature-title {
  @apply text-2xl font-bold text-gray-800 mb-4;
}

.feature-description {
  @apply text-gray-600 leading-relaxed mb-6;
}

.feature-benefits {
  @apply space-y-2;
}

.benefit-item {
  @apply flex items-center text-sm text-gray-700;
}

/* CTA Section */
.cta-section {
  opacity: 0;
  transform: translateY(50px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1.6s;
}

/* Buttons */
.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #9333ea, #ec4899) !important;
  background: -webkit-linear-gradient(135deg, #9333ea, #ec4899) !important;
  background: -moz-linear-gradient(135deg, #9333ea, #ec4899) !important;
  background: -o-linear-gradient(135deg, #9333ea, #ec4899) !important;
  box-shadow: 0 8px 25px rgba(147, 51, 234, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(147, 51, 234, 0.4);
  background: linear-gradient(135deg, #7c3aed, #db2777) !important;
  background: -webkit-linear-gradient(135deg, #7c3aed, #db2777) !important;
  background: -moz-linear-gradient(135deg, #7c3aed, #db2777) !important;
  background: -o-linear-gradient(135deg, #7c3aed, #db2777) !important;
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(147, 51, 234, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(147, 51, 234, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .features-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }

  .feature-card {
    @apply p-6;
  }
}

@media (max-width: 768px) {
  .features-grid {
    @apply grid-cols-1;
  }

  .feature-card {
    @apply p-6;
    text-align: center;
  }

  .cta-content h3 {
    font-size: 2rem;
  }

  .btn-primary,
  .btn-secondary {
    @apply w-full justify-center;
  }
}
</style>
