<template>
  <section
    class="marketplace-content py-20 bg-gradient-to-br from-gray-50 via-white to-indigo-50 relative overflow-hidden"
  >
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-40">
      <div class="content-background">
        <div class="grid-pattern"></div>
        <div class="floating-elements">
          <div class="floating-element element-1">💼</div>
          <div class="floating-element element-2">🎯</div>
          <div class="floating-element element-3">⚡</div>
          <div class="floating-element element-4">🚀</div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-12">
        <div
          class="badge bg-gradient-to-r from-indigo-100 to-purple-100 text-indigo-600 px-6 py-3 rounded-full inline-block mb-6 border border-indigo-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'store']"
              class="mr-2 text-indigo-500"
            />
            <span class="font-medium">Unite Marketplace</span>
          </div>
        </div>

        <h2
          class="text-3xl lg:text-4xl xl:text-5xl font-bold text-gray-800 mb-4"
        >
          Your Complete
          <span
            class="text-gradient-safe bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent"
          >
            HR Marketplace
          </span>
        </h2>

        <p class="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
          Discover and connect with verified HR solutions, service providers, and partners in one unified platform designed for modern businesses.
        </p>
      </div>

      <!-- Main Content Section -->
      <div class="marketplace-showcase max-w-6xl mx-auto">
        <!-- Content Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <!-- Image Section -->
          <div class="image-container order-2 lg:order-1">
            <div class="relative">
              <div class="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl opacity-10 blur-xl"></div>
              <img
                src="~/assets/images/UniteMarketPlace-img.png"
                alt="Unite Marketplace - Your Complete HR Solution Hub"
                class="relative w-full h-auto rounded-2xl shadow-2xl transform transition-transform duration-300 hover:scale-105"
              />
            </div>
          </div>

          <!-- Content Section -->
          <div class="content-section order-1 lg:order-2">
            <div class="content-card glassmorphism-light p-8 rounded-2xl">
              <h3 class="text-2xl font-bold text-gray-800 mb-6">
                Everything You Need in One Place
              </h3>
              
              <div class="features-list space-y-4 mb-8">
                <div class="feature-item flex items-center space-x-4">
                  <div class="feature-icon bg-indigo-100 text-indigo-600 p-3 rounded-full">
                    <font-awesome-icon :icon="['fas', 'users-gear']" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">Verified HR Solutions</h4>
                    <p class="text-gray-600 text-sm">Access to 500+ pre-vetted HR tools and platforms</p>
                  </div>
                </div>

                <div class="feature-item flex items-center space-x-4">
                  <div class="feature-icon bg-purple-100 text-purple-600 p-3 rounded-full">
                    <font-awesome-icon :icon="['fas', 'handshake']" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">Trusted Partners</h4>
                    <p class="text-gray-600 text-sm">Connect with certified service providers and consultants</p>
                  </div>
                </div>

                <div class="feature-item flex items-center space-x-4">
                  <div class="feature-icon bg-green-100 text-green-600 p-3 rounded-full">
                    <font-awesome-icon :icon="['fas', 'chart-line']" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">Smart Matching</h4>
                    <p class="text-gray-600 text-sm">AI-powered recommendations based on your needs</p>
                  </div>
                </div>

                <div class="feature-item flex items-center space-x-4">
                  <div class="feature-icon bg-orange-100 text-orange-600 p-3 rounded-full">
                    <font-awesome-icon :icon="['fas', 'shield-halved']" />
                  </div>
                  <div>
                    <h4 class="font-semibold text-gray-800">Secure Integration</h4>
                    <p class="text-gray-600 text-sm">Enterprise-grade security and seamless API connections</p>
                  </div>
                </div>
              </div>

              <div class="stats-grid grid grid-cols-3 gap-4 p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl">
                <div class="stat-item text-center">
                  <div class="stat-number text-2xl font-bold text-indigo-600">500+</div>
                  <div class="stat-label text-sm text-gray-600">Solutions</div>
                </div>
                <div class="stat-item text-center">
                  <div class="stat-number text-2xl font-bold text-purple-600">50+</div>
                  <div class="stat-label text-sm text-gray-600">Partners</div>
                </div>
                <div class="stat-item text-center">
                  <div class="stat-number text-2xl font-bold text-green-600">24/7</div>
                  <div class="stat-label text-sm text-gray-600">Support</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="text-center mt-16">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            Ready to Explore the Marketplace?
          </h3>
          <p class="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses already leveraging our marketplace to streamline their HR operations.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 justify-center">
            <NuxtLink to="/contact" class="btn-primary">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Get Started Today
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
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'MarketplaceSearch',
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for marketplace search colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #4f46e5, #7c3aed);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #4f46e5; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #4f46e5 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #4f46e5 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #4f46e5 !important;
  background: linear-gradient(135deg, #4f46e5, #7c3aed) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Background Pattern */
.content-background {
  position: absolute;
  inset: 0;
}

.grid-pattern {
  background-image: linear-gradient(
      rgba(99, 102, 241, 0.1) 1px,
      transparent 1px
    ),
    linear-gradient(90deg, rgba(99, 102, 241, 0.1) 1px, transparent 1px);
  background-size: 50px 50px;
  animation: gridMove 20s linear infinite;
}

@keyframes gridMove {
  0% {
    transform: translate(0, 0);
  }
  100% {
    transform: translate(50px, 50px);
  }
}

.floating-elements {
  position: absolute;
  inset: 0;
}

.floating-element {
  position: absolute;
  font-size: 2rem;
  animation: elementFloat 6s ease-in-out infinite;
  opacity: 0.6;
}

.element-1 {
  top: 15%;
  left: 10%;
  animation-delay: 0s;
}

.element-2 {
  top: 25%;
  right: 15%;
  animation-delay: 1.5s;
}

.element-3 {
  bottom: 30%;
  left: 20%;
  animation-delay: 3s;
}

.element-4 {
  bottom: 20%;
  right: 25%;
  animation-delay: 4.5s;
}

@keyframes elementFloat {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-20px) rotate(5deg);
  }
}

/* Glassmorphism */
.glassmorphism-light {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(99, 102, 241, 0.15);
}

/* Marketplace Showcase */
.marketplace-showcase {
  animation: fadeInUp 0.8s ease-out;
}

.image-container {
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.content-section {
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.content-card {
  border-radius: 1.5rem;
  border: 1px solid rgba(99, 102, 241, 0.1);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.08);
}

.feature-item {
  transition: all 0.3s ease;
  border-radius: 0.75rem;
  padding: 0.5rem;
}

.feature-item:hover {
  background: rgba(99, 102, 241, 0.05);
  transform: translateX(8px);
}

.feature-icon {
  font-size: 1.25rem;
  flex-shrink: 0;
}

.stats-grid {
  border: 1px solid rgba(99, 102, 241, 0.1);
}

.stat-item {
  padding: 0.5rem;
}

.stat-number {
  display: block;
  font-weight: 700;
}

.stat-label {
  text-transform: uppercase;
  letter-spacing: 0.025em;
}

/* Buttons */
.btn-primary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-white transition-all duration-300;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.3);
}

.btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(99, 102, 241, 0.4);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 rounded-xl font-semibold text-gray-700 border-2 transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(20px);
  border-color: rgba(99, 102, 241, 0.2);
}

.btn-secondary:hover {
  transform: translateY(-2px);
  border-color: rgba(99, 102, 241, 0.4);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Animation Keyframes */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .grid {
    gap: 2rem;
  }
}

@media (max-width: 768px) {
  .content-card {
    padding: 1.5rem;
  }
  
  .feature-item {
    flex-direction: column;
    text-align: center;
    gap: 0.75rem;
  }
  
  .stats-grid {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
  
  .btn-primary,
  .btn-secondary {
    width: 100%;
    justify-content: center;
  }
}

@media (max-width: 640px) {
  .text-3xl {
    font-size: 1.875rem;
  }
  
  .text-4xl {
    font-size: 2.25rem;
  }
  
  .text-5xl {
    font-size: 2.5rem;
  }
}
</style>
