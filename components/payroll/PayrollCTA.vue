<template>
  <div class="payroll-cta py-20 relative overflow-hidden">
    <!-- Background with gradient overlay -->
    <div class="absolute inset-0 z-0">
      <div
        class="absolute inset-0"
        style="
          background: linear-gradient(
            135deg,
            rgba(16, 185, 129, 0.95) 0%,
            rgba(59, 130, 246, 0.95) 100%
          ) !important;
        "
      ></div>
    </div>

    <!-- Animated Background Elements -->
    <div class="absolute inset-0 z-5">
      <div class="floating-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
        <div class="shape shape-4"></div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <div class="text-center text-white">
        <!-- Badge -->
        <div
          class="badge bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full inline-block mb-6 border border-white/30"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'calendar-check']"
              class="mr-2 text-white"
            />
            <span class="font-semibold text-white">Schedule Demo</span>
          </div>
        </div>

        <!-- Main Heading -->
        <h2 class="text-4xl lg:text-5xl font-bold leading-tight mb-6">
          Ready to Transform Your
          <span class="text-white">Payroll Process?</span>
        </h2>

        <!-- Description -->
        <p class="text-xl text-gray-100 max-w-3xl mx-auto leading-relaxed mb-8">
          Schedule a demo to learn more about payroll. You can always contact us
          for assistance. Experience how RadixHR can process your entire payroll
          in just minutes.
        </p>

        <!-- Stats Row -->
        <div class="stats-row flex justify-center items-center space-x-8 mb-10">
          <div class="stat-item">
            <div class="text-3xl font-bold text-white mb-1">5 min</div>
            <div class="text-sm text-gray-200">Setup Time</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="text-3xl font-bold text-white mb-1">1000+</div>
            <div class="text-sm text-gray-200">Happy Clients</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="text-3xl font-bold text-white mb-1">24/7</div>
            <div class="text-sm text-gray-200">Support</div>
          </div>
        </div>

        <!-- Action Buttons -->
        <div
          class="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <NuxtLink to="/contact">
            <button class="btn btn-primary group">
              <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-2" />
              Schedule Demo
              <font-awesome-icon
                :icon="['fas', 'arrow-right']"
                class="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </button>
          </NuxtLink>

          <a href="tel:+971528621714" class="btn btn-secondary">
            <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
            Call Now: +971 52 86 21714
          </a>
        </div>

        <!-- Additional Features -->
        <div class="additional-features mt-12 grid md:grid-cols-3 gap-6">
          <div class="feature-item">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'shield-check']" />
            </div>
            <h4 class="text-lg font-semibold text-white mb-2">
              Secure & Compliant
            </h4>
            <p class="text-gray-200 text-sm">
              Bank-level security with full UAE labor law compliance
            </p>
          </div>

          <div class="feature-item">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'clock']" />
            </div>
            <h4 class="text-lg font-semibold text-white mb-2">
              Quick Implementation
            </h4>
            <p class="text-gray-200 text-sm">
              Get started in minutes with our easy setup process
            </p>
          </div>

          <div class="feature-item">
            <div class="feature-icon">
              <font-awesome-icon :icon="['fas', 'headset']" />
            </div>
            <h4 class="text-lg font-semibold text-white mb-2">
              Expert Support
            </h4>
            <p class="text-gray-200 text-sm">
              Dedicated support team to help you every step of the way
            </p>
          </div>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators mt-12 pt-8 border-t border-white/20">
          <p class="text-gray-200 text-sm mb-4">
            Trusted by companies across UAE
          </p>
          <div class="flex justify-center items-center space-x-6 text-white/60">
            <div class="trust-item">
              <font-awesome-icon
                :icon="['fas', 'award']"
                class="text-2xl mb-1"
              />
              <div class="text-xs">Award Winning</div>
            </div>
            <div class="trust-item">
              <font-awesome-icon
                :icon="['fas', 'users']"
                class="text-2xl mb-1"
              />
              <div class="text-xs">1000+ Users</div>
            </div>
            <div class="trust-item">
              <font-awesome-icon
                :icon="['fas', 'star']"
                class="text-2xl mb-1"
              />
              <div class="text-xs">5 Star Rated</div>
            </div>
            <div class="trust-item">
              <font-awesome-icon
                :icon="['fas', 'map-marker-alt']"
                class="text-2xl mb-1"
              />
              <div class="text-xs">UAE Based</div>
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
  name: 'PayrollCTA',
})
</script>

<style lang="postcss" scoped>
/* Background gradient with fallback */
.payroll-cta {
  background: linear-gradient(135deg, #10b981 0%, #3b82f6 100%) !important;
  color: white !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.15);
}

/* Floating Shapes */
.floating-shapes {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.shape {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 8s ease-in-out infinite;
}

.shape-1 {
  width: 80px;
  height: 80px;
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 120px;
  height: 120px;
  top: 20%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 60px;
  height: 60px;
  bottom: 30%;
  left: 20%;
  animation-delay: 4s;
}

.shape-4 {
  width: 100px;
  height: 100px;
  bottom: 20%;
  right: 25%;
  animation-delay: 1s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.7;
  }
  33% {
    transform: translateY(-30px) rotate(120deg);
    opacity: 1;
  }
  66% {
    transform: translateY(15px) rotate(-120deg);
    opacity: 0.5;
  }
}

/* Stats */
.stats-row {
  @apply flex-wrap;
}

.stat-item {
  @apply text-center;
}

.stat-divider {
  @apply w-px h-12 bg-white/30;
}

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  background: white !important;
  color: #10b981 !important;
  border: none !important;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
}

.btn-primary:hover {
  background: rgba(255, 255, 255, 0.95) !important;
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.4);
}

.btn-secondary {
  @apply bg-transparent text-white border-2 border-white/30;
  backdrop-filter: blur(10px);
}

.btn-secondary:hover {
  @apply bg-white/10 border-white/50;
}

/* Features */
.additional-features {
  @apply max-w-4xl mx-auto;
}

.feature-item {
  @apply text-center;
}

.feature-icon {
  @apply w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-2xl;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}

/* Trust Indicators */
.trust-indicators {
  @apply max-w-2xl mx-auto;
}

.trust-item {
  @apply text-center;
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .stats-row {
    @apply flex-col space-x-0 space-y-4;
  }

  .stat-divider {
    @apply hidden;
  }

  .btn {
    @apply w-full justify-center;
  }

  .additional-features {
    @apply grid-cols-1 gap-8;
  }

  .trust-indicators .flex {
    @apply grid grid-cols-2 gap-4;
  }
}

@media (max-width: 640px) {
  .trust-indicators .flex {
    @apply grid-cols-1;
  }
}
</style>
