<template>
  <div class="leave-cta py-20 relative overflow-hidden">
    <!-- Gradient Background -->
    <div class="absolute inset-0">
      <div
        class="absolute inset-0"
        style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important;"
      ></div>
      <div class="absolute inset-0 bg-black opacity-20"></div>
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
          class="badge bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full inline-block mb-6 border border-white/20"
        >
          <div class="flex items-center justify-center">
            <div
              class="w-2 h-2 bg-white rounded-full mr-2 pulse-animation"
            ></div>
            <span class="font-semibold text-white">Ready to Get Started?</span>
          </div>
        </div>

        <!-- Main Heading -->
        <h2
          class="text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight mb-6"
        >
          Schedule Demo for
          <span class="text-gradient-light">Leave Management</span>
        </h2>

        <!-- Description -->
        <p
          class="text-xl lg:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed mb-8"
        >
          Schedule a demo to learn more about Leave Management. You can always
          contact us for assistance and discover how RadixHR can transform your
          leave management processes.
        </p>

        <!-- Stats -->
        <div
          class="stats-grid grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto"
        >
          <div class="stat-item">
            <div class="stat-number text-4xl font-bold text-white mb-2">
              24/7
            </div>
            <div class="stat-label text-gray-300">Customer Support</div>
          </div>
          <div class="stat-item">
            <div class="stat-number text-4xl font-bold text-white mb-2">
              99.9%
            </div>
            <div class="stat-label text-gray-300">System Uptime</div>
          </div>
          <div class="stat-item">
            <div class="stat-number text-4xl font-bold text-white mb-2">
              UAE
            </div>
            <div class="stat-label text-gray-300">Labor Law Compliant</div>
          </div>
        </div>

        <!-- CTA Buttons -->
        <div
          class="cta-buttons flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <NuxtLink to="/contact">
            <button class="btn btn-primary group">
              <font-awesome-icon :icon="['fas', 'circle-play']" class="mr-3" />
              Schedule Demo
              <font-awesome-icon
                :icon="['fas', 'arrow-right']"
                class="ml-3 group-hover:translate-x-1 transition-transform"
              />
            </button>
          </NuxtLink>

          <a href="tel:+971528621714" class="contact-link">
            <div
              class="flex items-center text-white hover:text-gray-200 transition-colors"
            >
              <div
                class="phone-icon w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center mr-4"
              >
                <font-awesome-icon :icon="['fas', 'phone']" class="text-lg" />
              </div>
              <div class="contact-info text-left">
                <div class="text-sm text-gray-300">Call us directly</div>
                <div class="text-lg font-semibold">+971 52 86 21714</div>
              </div>
            </div>
          </a>
        </div>

        <!-- Additional Info -->
        <div class="additional-info mt-12 text-center">
          <p class="text-gray-300 text-sm mb-4">
            Join hundreds of businesses already using RadixHR for their leave
            management
          </p>
          <div
            class="trust-indicators flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <div class="indicator flex items-center">
              <font-awesome-icon
                :icon="['fas', 'shield-halved']"
                class="text-green-400 mr-2"
              />
              <span class="text-sm text-gray-300">Secure & Compliant</span>
            </div>
            <div class="indicator flex items-center">
              <font-awesome-icon
                :icon="['fas', 'clock']"
                class="text-blue-400 mr-2"
              />
              <span class="text-sm text-gray-300">Quick Setup</span>
            </div>
            <div class="indicator flex items-center">
              <font-awesome-icon
                :icon="['fas', 'headset']"
                class="text-purple-400 mr-2"
              />
              <span class="text-sm text-gray-300">Expert Support</span>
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
  name: 'LeaveManagementCTA',
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Light - Production Compatible */
.text-gradient-light {
  background: linear-gradient(135deg, #ffffff, #f3e8ff) !important;
  background: -webkit-linear-gradient(135deg, #ffffff, #f3e8ff) !important;
  background: -moz-linear-gradient(135deg, #ffffff, #f3e8ff) !important;
  background: -o-linear-gradient(135deg, #ffffff, #f3e8ff) !important;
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
  .text-gradient-light {
    color: #ffffff !important;
    background: none !important;
    -webkit-text-fill-color: #ffffff !important;
  }
}

/* Pulse Animation */
.pulse-animation {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* Badge Animation */
.badge {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.2s;
}

/* Main Heading Animation */
.leave-cta h2 {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.4s;
}

/* Description Animation */
.leave-cta p {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.6s;
}

/* Stats Animation */
.stats-grid {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.8s;
}

/* CTA Buttons Animation */
.cta-buttons {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1s;
}

/* Additional Info Animation */
.additional-info {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1.2s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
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
  background: linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 100px;
  height: 100px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 150px;
  height: 150px;
  top: 50%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 80px;
  height: 80px;
  bottom: 30%;
  left: 20%;
  animation-delay: 4s;
}

.shape-4 {
  width: 120px;
  height: 120px;
  bottom: 20%;
  right: 30%;
  animation-delay: 1s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(10deg);
  }
  66% {
    transform: translateY(10px) rotate(-10deg);
  }
}

/* Stats Grid */
.stat-item {
  text-align: center;
  transform: translateY(20px);
  opacity: 0;
  animation: slideUp 0.6s ease-out forwards;
}

.stat-item:nth-child(1) {
  animation-delay: 1s;
}
.stat-item:nth-child(2) {
  animation-delay: 1.1s;
}
.stat-item:nth-child(3) {
  animation-delay: 1.2s;
}

@keyframes slideUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Button Styles */
.btn {
  @apply px-10 py-5 rounded-full font-bold text-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.btn-primary {
  @apply text-purple-600;
  background: #ffffff !important;
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
}

.btn-primary:hover {
  @apply text-purple-700;
  box-shadow: 0 12px 35px rgba(255, 255, 255, 0.4);
  background: linear-gradient(135deg, #ffffff, #f8fafc) !important;
  background: -webkit-linear-gradient(135deg, #ffffff, #f8fafc) !important;
  background: -moz-linear-gradient(135deg, #ffffff, #f8fafc) !important;
  background: -o-linear-gradient(135deg, #ffffff, #f8fafc) !important;
}

/* Contact Link */
.contact-link {
  transition: all 0.3s ease;
}

.contact-link:hover {
  transform: translateY(-2px);
}

.phone-icon {
  transition: all 0.3s ease;
}

.contact-link:hover .phone-icon {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
  transform: scale(1.1);
}

/* Trust Indicators */
.trust-indicators {
  opacity: 0.8;
  transition: opacity 0.3s ease;
}

.indicator {
  transition: all 0.3s ease;
}

.indicator:hover {
  transform: translateY(-2px);
  opacity: 1;
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .leave-cta h2 {
    font-size: 3rem;
  }

  .leave-cta p {
    font-size: 1.2rem;
  }
}

@media screen and (max-width: 768px) {
  .leave-cta {
    padding-top: 4rem;
    padding-bottom: 4rem;
  }

  .leave-cta h2 {
    font-size: 2.5rem;
    line-height: 1.1;
  }

  .leave-cta p {
    font-size: 1.1rem;
  }

  .stats-grid {
    gap: 2rem;
  }

  .cta-buttons {
    flex-direction: column;
    gap: 1.5rem;
  }

  .btn {
    width: 100%;
    justify-content: center;
    padding-left: 2rem;
    padding-right: 2rem;
  }

  .contact-link {
    width: 100%;
  }

  .contact-link > div {
    justify-content: center;
  }

  .trust-indicators {
    flex-direction: column;
    gap: 1rem;
  }
}
</style>
