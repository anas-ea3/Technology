<template>
  <section class="statutory-compliance-cta bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 relative overflow-hidden py-20">
    <!-- Animated Background -->
    <div class="absolute inset-0">
      <div class="floating-elements">
        <div class="element element-1"></div>
        <div class="element element-2"></div>
        <div class="element element-3"></div>
        <div class="element element-4"></div>
      </div>
      <div class="gradient-overlay bg-gradient-to-r from-black/20 to-transparent"></div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <div class="text-center">
        <!-- CTA Header -->
        <div class="cta-header mb-12">
          <h2 class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ensure Your Business
            <span class="text-gradient-safe bg-gradient-to-r from-yellow-300 to-orange-300">Stays Compliant</span>
          </h2>
          <p class="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
            Partner with RadixHR to implement comprehensive statutory compliance 
            solutions that protect your business and ensure regulatory adherence 
            across all operations.
          </p>
        </div>

        <!-- CTA Stats -->
        <div class="cta-stats grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          <div class="stat-item text-center">
            <div class="stat-number text-3xl font-bold text-white mb-2">
              <span class="counter" :data-target="100">0</span>%
            </div>
            <div class="stat-label text-gray-300 text-sm">Compliance Rate</div>
          </div>
          <div class="stat-item text-center">
            <div class="stat-number text-3xl font-bold text-white mb-2">
              <span class="counter" :data-target="500">0</span>+
            </div>
            <div class="stat-label text-gray-300 text-sm">Compliant Businesses</div>
          </div>
          <div class="stat-item text-center">
            <div class="stat-number text-3xl font-bold text-white mb-2">
              <span class="counter" :data-target="24">0</span>/7
            </div>
            <div class="stat-label text-gray-300 text-sm">Expert Support</div>
          </div>
          <div class="stat-item text-center">
            <div class="stat-number text-3xl font-bold text-white mb-2">
              <span class="counter" :data-target="15">0</span>+
            </div>
            <div class="stat-label text-gray-300 text-sm">Years Experience</div>
          </div>
        </div>

        <!-- CTA Buttons -->
        <div class="cta-buttons flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
          <NuxtLink to="/contact">
            <button class="btn btn-primary group">
              <font-awesome-icon :icon="['fas', 'shield-halved']" class="mr-3" />
              Start Compliance Assessment
              <font-awesome-icon 
                :icon="['fas', 'arrow-right']" 
                class="ml-3 group-hover:translate-x-2 transition-transform duration-300" />
            </button>
          </NuxtLink>
          
          <NuxtLink to="/schedule-online-demo">
            <button class="btn btn-secondary group">
              <font-awesome-icon :icon="['fas', 'calendar']" class="mr-3" />
              Schedule Expert Consultation
              <font-awesome-icon 
                :icon="['fas', 'external-link-alt']" 
                class="ml-3 group-hover:scale-110 transition-transform duration-300" />
            </button>
          </NuxtLink>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators">
          <div class="trust-badges flex flex-wrap justify-center items-center gap-8 mb-8">
            <div class="trust-badge flex items-center text-gray-300">
              <font-awesome-icon :icon="['fas', 'certificate']" class="text-green-400 mr-2" />
              <span class="text-sm">Certified Compliance Experts</span>
            </div>
            <div class="trust-badge flex items-center text-gray-300">
              <font-awesome-icon :icon="['fas', 'shield-halved']" class="text-blue-400 mr-2" />
              <span class="text-sm">100% UAE Compliant</span>
            </div>
            <div class="trust-badge flex items-center text-gray-300">
              <font-awesome-icon :icon="['fas', 'clock']" class="text-purple-400 mr-2" />
              <span class="text-sm">Real-time Updates</span>
            </div>
            <div class="trust-badge flex items-center text-gray-300">
              <font-awesome-icon :icon="['fas', 'headset']" class="text-orange-400 mr-2" />
              <span class="text-sm">24/7 Support</span>
            </div>
          </div>
          
          <div class="guarantee-text text-center">
            <p class="text-gray-300 text-sm">
              ✨ Free compliance consultation • Expert guidance • Implementation support
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Pulse Animation Elements -->
    <div class="pulse-elements absolute inset-0 pointer-events-none">
      <div class="pulse-ring pulse-ring-1"></div>
      <div class="pulse-ring pulse-ring-2"></div>
      <div class="pulse-ring pulse-ring-3"></div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'StatutoryComplianceCTA',
  data() {
    return {
      isVisible: false,
      countersAnimated: false,
      isClient: false,
      isHydrated: false,
    }
  },
  mounted() {
    this.isClient = true
    this.$nextTick(() => {
      this.isHydrated = true
      this.initializeComponent()
    })
  },
  methods: {
    initializeComponent() {
      if (this.isClient && this.isHydrated) {
        // Set visibility immediately for refresh scenarios
        this.isVisible = true
        
        // Set final values immediately to prevent 0 display
        this.setFinalCounterValues()
        
        // Start counter animation immediately if not done
        if (!this.countersAnimated) {
          this.countersAnimated = true
          // Small delay to show animation effect
          setTimeout(() => {
            this.animateCounters()
          }, 100)
        }
        
        // Setup intersection observer for scroll-based animations
        this.observeVisibility()
      }
    },
    observeVisibility() {
      if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
        // Fallback for SSR or unsupported browsers
        this.isVisible = true
        if (!this.countersAnimated) {
          this.countersAnimated = true
          this.animateCounters()
        }
        return
      }
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.countersAnimated) {
            this.isVisible = true
            this.countersAnimated = true
            setTimeout(() => {
              this.animateCounters()
            }, 500)
          }
        })
      }, { threshold: 0.3 })

      if (this.$el) {
        observer.observe(this.$el)
      }
    },
    animateCounters() {
      if (!this.isClient || !this.isHydrated) {
        // For SSR scenarios, set final values immediately
        this.setFinalCounterValues()
        return
      }
      
      const counters = this.$el.querySelectorAll('.counter')
      
      counters.forEach((counter: Element) => {
        const target = parseInt(counter.getAttribute('data-target') || '0')
        const duration = 1500
        const startTime = Date.now()
        
        // Set immediate value for refresh scenarios
        if (!this.isVisible) {
          counter.textContent = target.toString()
          return
        }
        
        const animateCounter = () => {
          const now = Date.now()
          const progress = Math.min((now - startTime) / duration, 1)
          const easeOutQuart = 1 - Math.pow(1 - progress, 4)
          const current = Math.floor(target * easeOutQuart)
          
          counter.textContent = current.toString()
          
          if (progress < 1) {
            requestAnimationFrame(animateCounter)
          } else {
            counter.textContent = target.toString()
          }
        }
        
        animateCounter()
      })
    },
    setFinalCounterValues() {
      if (!this.$el) return
      
      const counters = this.$el.querySelectorAll('.counter')
      counters.forEach((counter: Element) => {
        const target = parseInt(counter.getAttribute('data-target') || '0')
        counter.textContent = target.toString()
      })
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe - Production Compatible */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #fbbf24 !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #fbbf24, #f97316) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  -moz-background-clip: text !important;
  -moz-text-fill-color: transparent !important;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #fbbf24 !important;
    background: none !important;
    -webkit-text-fill-color: initial !important;
    -moz-text-fill-color: initial !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #fbbf24 !important;
  }
}

/* CTA Section - SSR Safe Background */
.statutory-compliance-cta {
  position: relative;
  min-height: 600px;
  /* Primary fallback background */
  background-color: #8b5cf6 !important;
  /* Enhanced gradient with consistent colors */
  background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 50%, #4f46e5 100%) !important;
}

/* Ensure background persists after hydration */
.statutory-compliance-cta::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 50%, #4f46e5 100%);
  z-index: -1;
}

/* Force section background consistency */
section.statutory-compliance-cta {
  background: linear-gradient(135deg, #8b5cf6 0%, #3b82f6 50%, #4f46e5 100%) !important;
}

/* Floating Elements */
.floating-elements {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.element {
  position: absolute;
  background: linear-gradient(45deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  border-radius: 50%;
  animation: float-smooth 10s ease-in-out infinite;
}

.element-1 {
  width: 150px;
  height: 150px;
  top: 15%;
  left: 10%;
  animation-delay: 0s;
}

.element-2 {
  width: 100px;
  height: 100px;
  top: 70%;
  right: 15%;
  animation-delay: 2.5s;
}

.element-3 {
  width: 80px;
  height: 80px;
  bottom: 20%;
  left: 20%;
  animation-delay: 5s;
}

.element-4 {
  width: 120px;
  height: 120px;
  top: 40%;
  right: 5%;
  animation-delay: 7.5s;
}

@keyframes float-smooth {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  25% {
    transform: translateY(-20px) rotate(90deg);
  }
  50% {
    transform: translateY(0px) rotate(180deg);
  }
  75% {
    transform: translateY(20px) rotate(270deg);
  }
}

/* CTA Header Animation */
.cta-header {
  opacity: 0;
  transform: translateY(30px);
  animation: header-appear 1s ease-out 0.2s forwards;
}

@keyframes header-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* CTA Stats */
.cta-stats {
  opacity: 0;
  transform: translateY(20px);
  animation: stats-appear 0.8s ease-out 0.5s forwards;
}

@keyframes stats-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.stat-item {
  transition: all 0.3s ease;
}

.stat-item:hover {
  transform: translateY(-4px);
}

.stat-number {
  text-shadow: 0 2px 10px rgba(0, 0, 0, 0.3);
}

/* CTA Buttons */
.cta-buttons {
  opacity: 0;
  transform: translateY(20px);
  animation: buttons-appear 0.8s ease-out 0.8s forwards;
}

@keyframes buttons-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-2;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(10px);
}

.btn-primary {
  @apply bg-gradient-to-r from-orange-500 to-red-500 text-white border-none;
  box-shadow: 0 6px 25px rgba(249, 115, 22, 0.5);
  position: relative;
  overflow: hidden;
}

.btn-primary::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  transition: left 0.6s ease;
}

.btn-primary:hover::before {
  left: 100%;
}

.btn-primary:hover {
  @apply from-orange-600 to-red-600;
  box-shadow: 0 10px 35px rgba(249, 115, 22, 0.7);
}

.btn-secondary {
  @apply backdrop-blur-sm text-white border-2;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
  box-shadow: 0 10px 35px rgba(255, 255, 255, 0.2);
}

/* Trust Indicators */
.trust-indicators {
  opacity: 0;
  transform: translateY(20px);
  animation: trust-appear 0.8s ease-out 1.1s forwards;
}

@keyframes trust-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.trust-badge {
  transition: all 0.3s ease;
}

.trust-badge:hover {
  transform: translateY(-2px);
}

/* Pulse Elements */
.pulse-elements {
  z-index: 5;
}

.pulse-ring {
  position: absolute;
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  animation: pulse-expand 4s ease-out infinite;
}

.pulse-ring-1 {
  top: 20%;
  left: 20%;
  width: 100px;
  height: 100px;
  animation-delay: 0s;
}

.pulse-ring-2 {
  bottom: 30%;
  right: 25%;
  width: 80px;
  height: 80px;
  animation-delay: 1.5s;
}

.pulse-ring-3 {
  top: 60%;
  left: 15%;
  width: 60px;
  height: 60px;
  animation-delay: 3s;
}

@keyframes pulse-expand {
  0% {
    transform: scale(0.8);
    opacity: 1;
  }
  100% {
    transform: scale(2);
    opacity: 0;
  }
}

/* Typography consistency */
h1, h2, h3, h4, h5, h6 {
  font-family: 'Rubik', sans-serif;
}

p, span, div {
  font-family: 'Asap', sans-serif;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .cta-stats {
    @apply grid-cols-2 gap-6;
  }
  
  .btn {
    @apply px-6 py-3 text-base;
    width: 100%;
    max-width: 300px;
  }
  
  .trust-badges {
    @apply flex-col gap-4;
  }
}

@media screen and (max-width: 640px) {
  .statutory-compliance-cta h2 {
    @apply text-3xl;
  }
  
  .cta-buttons {
    @apply flex-col;
  }
}
</style>