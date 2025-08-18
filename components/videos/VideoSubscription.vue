<template>
  <section class="subscribe-section py-20 relative overflow-hidden">
    <!-- Background with gradient -->
    <div
      class="absolute inset-0"
      style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;"
    ></div>

    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10 background-pattern"></div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <div class="max-w-4xl mx-auto text-center">
        <!-- Section Header -->
        <div class="mb-12">
          <div class="inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6">
            <font-awesome-icon :icon="['fas', 'bell']" class="text-white mr-2" />
            <span class="text-white font-medium">Stay Updated</span>
          </div>

          <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
            Never Miss a New
            <span
              class="block"
              style="background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%) !important; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;"
            >
              Training Video
            </span>
          </h2>

          <p class="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Get notified when we publish new HR training videos, tutorials, and exclusive content
          </p>
        </div>

        <!-- Newsletter Signup Form -->
        <div class="mb-12">
          <div class="max-w-2xl mx-auto">
            <form class="flex flex-col sm:flex-row gap-4">
              <div class="flex-1">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  class="w-full px-6 py-4 rounded-xl text-lg border-0 focus:ring-4 focus:ring-white/20 transition-all duration-300"
                />
              </div>
              <button
                type="submit"
                class="px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl whitespace-nowrap"
                style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important; color: white;"
              >
                Subscribe Now
                <font-awesome-icon :icon="['fas', 'paper-plane']" class="ml-2" />
              </button>
            </form>
            
            <p class="text-white/70 text-sm mt-4">
              <font-awesome-icon :icon="['fas', 'shield-alt']" class="mr-2" />
              No spam, unsubscribe anytime. We respect your privacy.
            </p>
          </div>
        </div>

        <!-- Benefits Grid -->
        <div class="grid sm:grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          <!-- Benefit 1 -->
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%) !important;"
            >
              <font-awesome-icon :icon="['fas', 'video']" class="text-white text-2xl" />
            </div>
            <h3 class="text-xl font-bold text-white mb-3">Exclusive Content</h3>
            <p class="text-white/80 text-sm leading-relaxed">
              Get early access to new videos and premium training content before anyone else
            </p>
          </div>

          <!-- Benefit 2 -->
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
            >
              <font-awesome-icon :icon="['fas', 'calendar']" class="text-white text-2xl" />
            </div>
            <h3 class="text-xl font-bold text-white mb-3">Weekly Updates</h3>
            <p class="text-white/80 text-sm leading-relaxed">
              Receive curated video recommendations and learning paths every week
            </p>
          </div>

          <!-- Benefit 3 -->
          <div class="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20">
            <div
              class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4"
              style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;"
            >
              <font-awesome-icon :icon="['fas', 'users']" class="text-white text-2xl" />
            </div>
            <h3 class="text-xl font-bold text-white mb-3">Community Access</h3>
            <p class="text-white/80 text-sm leading-relaxed">
              Join our exclusive community of HR professionals for discussions and networking
            </p>
          </div>
        </div>

        <!-- Social Media Links -->
        <div class="border-t border-white/20 pt-8">
          <p class="text-white/90 text-lg mb-6">Follow us for video updates and HR insights</p>
          
          <div class="flex justify-center space-x-6">
            <!-- YouTube -->
            <a
              href="#"
              class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;"
            >
              <font-awesome-icon :icon="['fab', 'youtube']" class="text-white text-xl" />
            </a>

            <!-- LinkedIn -->
            <a
              href="#"
              class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              style="background: linear-gradient(135deg, #0077b5 0%, #005582 100%) !important;"
            >
              <font-awesome-icon :icon="['fab', 'linkedin']" class="text-white text-xl" />
            </a>

            <!-- Twitter -->
            <a
              href="#"
              class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              style="background: linear-gradient(135deg, #1da1f2 0%, #0d8bd9 100%) !important;"
            >
              <font-awesome-icon :icon="['fab', 'twitter']" class="text-white text-xl" />
            </a>

            <!-- Instagram -->
            <a
              href="#"
              class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              style="background: linear-gradient(135deg, #e4405f 0%, #c13584 100%) !important;"
            >
              <font-awesome-icon :icon="['fab', 'instagram']" class="text-white text-xl" />
            </a>

            <!-- Facebook -->
            <a
              href="#"
              class="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
              style="background: linear-gradient(135deg, #1877f2 0%, #165ed0 100%) !important;"
            >
              <font-awesome-icon :icon="['fab', 'facebook']" class="text-white text-xl" />
            </a>
          </div>

          <!-- Subscribe Stats -->
          <div class="grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/20">
            <div class="text-center">
              <div class="text-3xl font-bold text-white mb-2">25K+</div>
              <div class="text-white/80 text-sm">Subscribers</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-white mb-2">150+</div>
              <div class="text-white/80 text-sm">Videos Shared</div>
            </div>
            <div class="text-center">
              <div class="text-3xl font-bold text-white mb-2">98%</div>
              <div class="text-white/80 text-sm">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Floating Elements -->
    <div class="absolute top-20 left-10 opacity-20">
      <font-awesome-icon :icon="['fas', 'play']" class="text-white text-4xl animate-bounce" />
    </div>
    <div class="absolute bottom-20 right-10 opacity-20">
      <font-awesome-icon :icon="['fas', 'video']" class="text-white text-3xl animate-pulse" />
    </div>
    <div class="absolute top-1/2 left-5 opacity-20">
      <font-awesome-icon :icon="['fas', 'bell']" class="text-white text-2xl animate-ping" />
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'VideoSubscription',
})
</script>

<style lang="postcss" scoped>
/* Background pattern */
.background-pattern {
  background-image: url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='40' cy='40' r='3'/%3E%3Ccircle cx='20' cy='20' r='2'/%3E%3Ccircle cx='60' cy='20' r='2'/%3E%3Ccircle cx='20' cy='60' r='2'/%3E%3Ccircle cx='60' cy='60' r='2'/%3E%3Cpath d='M40 20v40M20 40h40'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  background-size: 80px 80px;
}

/* Form input focus effects */
input:focus {
  transform: translateY(-2px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

/* Social media hover effects */
.social-link:hover {
  transform: translateY(-3px) scale(1.1);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .subscribe-section .container {
    @apply px-4;
  }

  .subscribe-section h2 {
    @apply text-3xl;
  }

  .subscribe-section .grid {
    @apply grid-cols-1 gap-6;
  }

  .subscribe-section form {
    @apply flex-col space-y-4;
  }

  .subscribe-section .flex.space-x-6 {
    @apply flex-wrap justify-center space-x-4 space-y-2;
  }
}

/* Animation for floating elements */
@keyframes bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10px);
  }
}

@keyframes pulse {
  0%, 100% {
    opacity: 0.2;
  }
  50% {
    opacity: 0.4;
  }
}

@keyframes ping {
  0% {
    transform: scale(1);
    opacity: 0.2;
  }
  75%, 100% {
    transform: scale(1.2);
    opacity: 0;
  }
}

.animate-bounce {
  animation: bounce 2s infinite;
}

.animate-pulse {
  animation: pulse 2s infinite;
}

.animate-ping {
  animation: ping 2s infinite;
}
</style>