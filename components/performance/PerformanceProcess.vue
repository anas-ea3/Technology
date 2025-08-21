<template>
  <section class="performance-process-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'route']"
              class="mr-2 text-purple-500"
            />
            <span class="font-medium">4-Step Process</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Streamlined Performance
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-indigo-600"
          >
            Management Flow
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Our proven 4-step methodology ensures consistent, effective performance 
          management that drives results and employee growth.
        </p>
      </div>

      <!-- Process Timeline -->
      <div class="process-timeline relative">
        <!-- Timeline Line -->
        <div class="timeline-line absolute top-1/2 left-0 w-full h-1 bg-gray-200 transform -translate-y-1/2 hidden lg:block">
          <div 
            class="timeline-progress h-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-2000 ease-out"
            :style="{ width: isVisible ? '100%' : '0%' }"
          ></div>
        </div>

        <!-- Process Steps -->
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12 relative z-10">
          <!-- Step 1: Set Goals -->
          <div 
            class="process-step"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.2s' }"
          >
            <div class="step-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center relative">
              <!-- Step Number -->
              <div class="step-number absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                1
              </div>
              
              <!-- Step Icon -->
              <div class="step-icon w-16 h-16 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
                <font-awesome-icon :icon="['fas', 'bullseye']" />
              </div>

              <!-- Step Content -->
              <h3 class="step-title text-xl font-bold text-gray-800 mb-4">Set Goals</h3>
              <p class="step-description text-gray-600 mb-6 leading-relaxed">
                Define clear, measurable SMART goals aligned with organizational 
                objectives and individual career aspirations.
              </p>

              <!-- Step Features -->
              <div class="step-features space-y-2">
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  SMART Goal Framework
                </div>
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Template Library
                </div>
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Team Alignment
                </div>
              </div>

              <!-- Step Glow -->
              <div class="step-glow absolute inset-0 bg-gradient-to-br from-purple-500/20 to-indigo-600/20 rounded-2xl opacity-0 transition-opacity duration-300"></div>
            </div>
          </div>

          <!-- Step 2: Track Progress -->
          <div 
            class="process-step"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.4s' }"
          >
            <div class="step-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center relative">
              <!-- Step Number -->
              <div class="step-number absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                2
              </div>
              
              <!-- Step Icon -->
              <div class="step-icon w-16 h-16 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
                <font-awesome-icon :icon="['fas', 'chart-line']" />
              </div>

              <!-- Step Content -->
              <h3 class="step-title text-xl font-bold text-gray-800 mb-4">Track Progress</h3>
              <p class="step-description text-gray-600 mb-6 leading-relaxed">
                Monitor goal advancement with real-time tracking, automated 
                check-ins, and milestone celebrations.
              </p>

              <!-- Step Features -->
              <div class="step-features space-y-2">
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Real-time Dashboard
                </div>
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Automated Check-ins
                </div>
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Milestone Tracking
                </div>
              </div>

              <!-- Step Glow -->
              <div class="step-glow absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-blue-600/20 rounded-2xl opacity-0 transition-opacity duration-300"></div>
            </div>
          </div>

          <!-- Step 3: Gather Feedback -->
          <div 
            class="process-step"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.6s' }"
          >
            <div class="step-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center relative">
              <!-- Step Number -->
              <div class="step-number absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                3
              </div>
              
              <!-- Step Icon -->
              <div class="step-icon w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
                <font-awesome-icon :icon="['fas', 'comments']" />
              </div>

              <!-- Step Content -->
              <h3 class="step-title text-xl font-bold text-gray-800 mb-4">Gather Feedback</h3>
              <p class="step-description text-gray-600 mb-6 leading-relaxed">
                Collect comprehensive 360° feedback from peers, managers, and 
                direct reports for holistic performance insights.
              </p>

              <!-- Step Features -->
              <div class="step-features space-y-2">
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  360° Feedback
                </div>
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Anonymous Options
                </div>
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Continuous Collection
                </div>
              </div>

              <!-- Step Glow -->
              <div class="step-glow absolute inset-0 bg-gradient-to-br from-blue-500/20 to-cyan-600/20 rounded-2xl opacity-0 transition-opacity duration-300"></div>
            </div>
          </div>

          <!-- Step 4: Review & Plan -->
          <div 
            class="process-step"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.8s' }"
          >
            <div class="step-card bg-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center relative">
              <!-- Step Number -->
              <div class="step-number absolute -top-4 left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                4
              </div>
              
              <!-- Step Icon -->
              <div class="step-icon w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-600 rounded-2xl flex items-center justify-center mx-auto mb-6 text-white text-2xl">
                <font-awesome-icon :icon="['fas', 'clipboard-check']" />
              </div>

              <!-- Step Content -->
              <h3 class="step-title text-xl font-bold text-gray-800 mb-4">Review & Plan</h3>
              <p class="step-description text-gray-600 mb-6 leading-relaxed">
                Conduct structured reviews, create development plans, and set 
                objectives for the next performance cycle.
              </p>

              <!-- Step Features -->
              <div class="step-features space-y-2">
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Automated Reviews
                </div>
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Development Plans
                </div>
                <div class="feature-item flex items-center justify-center text-sm text-gray-600">
                  <font-awesome-icon :icon="['fas', 'check']" class="text-green-500 mr-2 text-xs" />
                  Future Goal Setting
                </div>
              </div>

              <!-- Step Glow -->
              <div class="step-glow absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-teal-600/20 rounded-2xl opacity-0 transition-opacity duration-300"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Process Benefits -->
      <div class="process-benefits mt-20">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            Why This Process Works
          </h3>
          <p class="text-lg text-gray-600 max-w-2xl mx-auto">
            Our structured approach ensures consistent, fair, and effective 
            performance management across your entire organization.
          </p>
        </div>

        <div class="benefits-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div class="benefit-card bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200">
            <div class="benefit-icon w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <font-awesome-icon :icon="['fas', 'clock']" />

            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">Continuous Cycle</h4>
            <p class="text-gray-600">
              Performance management becomes an ongoing conversation, not a yearly event.
            </p>
          </div>

          <div class="benefit-card bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-2xl border border-blue-200">
            <div class="benefit-icon w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <font-awesome-icon :icon="['fas', 'users']" />
            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">Employee Engagement</h4>
            <p class="text-gray-600">
              Regular feedback and clear goals increase motivation and job satisfaction.
            </p>
          </div>

          <div class="benefit-card bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-2xl border border-purple-200">
            <div class="benefit-icon w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4 text-white">
              <font-awesome-icon :icon="['fas', 'chart-bar']" />
            </div>
            <h4 class="text-lg font-semibold text-gray-800 mb-3">Data-Driven Decisions</h4>
            <p class="text-gray-600">
              Make informed decisions about promotions, development, and team management.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PerformanceProcess',
  data() {
    return {
      isVisible: false,
      isClient: false,
      isHydrated: false,
      hasAnimated: false,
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
        this.hasAnimated = true
        
        // Force benefit cards to be visible immediately
        this.showBenefitCards()
        
        // Force animation restart after hydration
        this.restartAnimations()
        
        // Setup hover effects for production
        this.setupHoverEffects()
        
        // Setup intersection observer for scroll-based animations
        this.observeVisibility()
      }
    },
    showBenefitCards() {
      // Force benefit cards to be visible by adding animate-in class
      this.$nextTick(() => {
        const benefitCards = this.$el.querySelectorAll('.benefit-card')
        benefitCards.forEach((card: Element, index: number) => {
          // Make cards visible immediately
          ;(card as HTMLElement).style.opacity = '1'
          ;(card as HTMLElement).style.transform = 'translateY(0)'
          card.classList.add('animate-in')
        })
      })
    },
    setupHoverEffects() {
      // Add JavaScript-based hover effects for production reliability
      this.$nextTick(() => {
        const stepCards = this.$el.querySelectorAll('.step-card')
        stepCards.forEach((card: Element) => {
          card.addEventListener('mouseenter', () => {
            card.classList.add('force-hover')
          })
          card.addEventListener('mouseleave', () => {
            card.classList.remove('force-hover')
          })
          // Also handle touch events for mobile
          card.addEventListener('touchstart', () => {
            card.classList.add('force-hover')
          })
          card.addEventListener('touchend', () => {
            setTimeout(() => {
              card.classList.remove('force-hover')
            }, 150)
          })
        })
        
        // Same for benefit cards
        const benefitCards = this.$el.querySelectorAll('.benefit-card')
        benefitCards.forEach((card: Element) => {
          card.addEventListener('mouseenter', () => {
            card.classList.add('force-hover')
          })
          card.addEventListener('mouseleave', () => {
            card.classList.remove('force-hover')
          })
        })
      })
    },
    restartAnimations() {
      // Force CSS animations to restart by toggling animation property
      this.$nextTick(() => {
        const stepCards = this.$el.querySelectorAll('.step-card')
        stepCards.forEach((card: Element) => {
          // Force reflow to restart animations
          ;(card as HTMLElement).style.animation = 'none'
          ;(card as HTMLElement).offsetHeight // Trigger reflow
          ;(card as HTMLElement).style.animation = ''
        })
        
        // Also restart benefit card animations
        const benefitCards = this.$el.querySelectorAll('.benefit-card')
        benefitCards.forEach((card: Element, index: number) => {
          ;(card as HTMLElement).style.animation = 'none'
          ;(card as HTMLElement).offsetHeight // Trigger reflow
          ;(card as HTMLElement).style.animation = `benefit-appear 0.8s ease-out forwards`
          ;(card as HTMLElement).style.animationDelay = `${0.2 + (index * 0.2)}s`
        })
      })
    },
    observeVisibility() {
      if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
        // Fallback for SSR or unsupported browsers
        this.isVisible = true
        this.hasAnimated = true
        this.showBenefitCards()
        return
      }
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.isVisible = true
            this.hasAnimated = true
          }
        })
      }, { threshold: 0.2 })

      if (this.$el) {
        observer.observe(this.$el)
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe - Production Compatible */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #8b5cf6 !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #8b5cf6, #6366f1) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  -moz-background-clip: text !important;
  -moz-text-fill-color: transparent !important;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
    background: none !important;
    -webkit-text-fill-color: initial !important;
    -moz-text-fill-color: initial !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #8b5cf6 !important;
  }
}

/* Process Timeline */
.process-timeline {
  position: relative;
  padding: 2rem 0;
}

.timeline-progress {
  transition: width 2s ease-out;
  transition-delay: 0.5s;
}

/* Process Steps - SSR Safe */
.process-step {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Animation states for client-side enhancement */
.process-step:not(.animate-in) {
  opacity: 0;
  transform: translateY(40px) scale(0.95);
}

.process-step.animate-in {
  opacity: 1;
  transform: translateY(0) scale(1);
  transition-delay: var(--delay);
}

.step-card {
  transition: all 0.3s ease;
  cursor: pointer;
  /* Ensure base styling is always present */
  background: #ffffff !important;
  border: 1px solid #e5e7eb !important;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
  position: relative;
  overflow: hidden;
}

/* Add the missing moving background color animation */
.step-card::before {
  content: '';
  position: absolute;
  top: -100%;
  left: 0;
  right: 0;
  height: 200%;
  background: linear-gradient(45deg, 
    transparent 0%, 
    rgba(139, 92, 246, 0.1) 25%, 
    rgba(99, 102, 241, 0.15) 50%, 
    rgba(59, 130, 246, 0.1) 75%, 
    transparent 100%);
  animation: moveVertical 4s ease-in-out infinite;
  pointer-events: none;
  z-index: 1;
}

/* Ensure content stays above animated background */
.step-card > * {
  position: relative;
  z-index: 2;
}

@keyframes moveVertical {
  0%, 100% {
    transform: translateY(0%);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-50%);
    opacity: 0.8;
  }
}

.step-card:hover {
  transform: translateY(-8px) !important;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
  border-color: #8b5cf6 !important;
}

.step-card:hover .step-glow {
  opacity: 1 !important;
}

/* Enhanced hover effects for production - Multiple approaches */
@media (hover: hover) and (pointer: fine) {
  .step-card:hover {
    transform: translateY(-8px) !important;
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
    border-color: #8b5cf6 !important;
  }
  
  .step-card:hover .step-icon {
    transform: scale(1.1) rotate(5deg) !important;
  }
  
  .step-card:hover .step-number {
    transform: translateX(-50%) translateY(-50%) scale(1.2) !important;
  }
}

/* Force hover effects for touch devices and production */
.step-card:active,
.step-card:focus {
  transform: translateY(-8px) !important;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
  border-color: #8b5cf6 !important;
}

/* JavaScript-triggered hover class for production reliability */
.step-card.force-hover {
  transform: translateY(-8px) !important;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15) !important;
  border-color: #8b5cf6 !important;
}

.step-card.force-hover .step-icon {
  transform: scale(1.1) rotate(5deg) !important;
}

.step-card.force-hover .step-number {
  transform: translateX(-50%) translateY(-50%) scale(1.2) !important;
}

/* Step Number and Icon Backgrounds - Production Safe */
.step-number {
  background: linear-gradient(135deg, #8b5cf6, #6366f1) !important;
  background-color: #8b5cf6 !important;
}

.step-icon {
  background: linear-gradient(135deg, #8b5cf6, #6366f1) !important;
  background-color: #8b5cf6 !important;
}

/* Force specific step colors for production */
.process-step:nth-child(1) .step-number,
.process-step:nth-child(1) .step-icon {
  background: linear-gradient(135deg, #8b5cf6, #6366f1) !important;
  background-color: #8b5cf6 !important;
}

.process-step:nth-child(2) .step-number,
.process-step:nth-child(2) .step-icon {
  background: linear-gradient(135deg, #6366f1, #3b82f6) !important;
  background-color: #6366f1 !important;
}

.process-step:nth-child(3) .step-number,
.process-step:nth-child(3) .step-icon {
  background: linear-gradient(135deg, #3b82f6, #06b6d4) !important;
  background-color: #3b82f6 !important;
}

.process-step:nth-child(4) .step-number,
.process-step:nth-child(4) .step-icon {
  background: linear-gradient(135deg, #06b6d4, #14b8a6) !important;
  background-color: #06b6d4 !important;
}

.step-card:hover .step-icon {
  transform: scale(1.1) rotate(5deg);
}

/* Step Icons */
.step-icon {
  transition: all 0.3s ease;
}

/* Step Numbers */
.step-number {
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
  transition: all 0.3s ease;
}

.step-card:hover .step-number {
  transform: translateX(-50%) translateY(-50%) scale(1.2);
}

/* Feature Items */
.feature-item {
  transition: all 0.2s ease;
}

.feature-item:hover {
  transform: translateX(4px);
}

/* Benefits Section - SSR Safe and Visible by Default */
.benefit-card {
  transition: all 0.3s ease;
  opacity: 1 !important;
  transform: translateY(0) !important;
  border: 1px solid rgba(0, 0, 0, 0.1) !important;
  background: #ffffff !important;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
  display: block !important;
  visibility: visible !important;
}

/* Animation enhancement for client-side - but start visible */
.benefit-card:not(.animate-in) {
  opacity: 1 !important;
  transform: translateY(0) !important;
  animation: benefit-appear 0.8s ease-out forwards;
}

.benefit-card:nth-child(1) { animation-delay: 0.2s; }
.benefit-card:nth-child(2) { animation-delay: 0.4s; }
.benefit-card:nth-child(3) { animation-delay: 0.6s; }

/* Force specific benefit card backgrounds */
.benefits-grid .benefit-card:nth-child(1) {
  background: linear-gradient(135deg, #dcfce7, #bbf7d0) !important;
  border-color: #16a34a !important;
}

.benefits-grid .benefit-card:nth-child(2) {
  background: linear-gradient(135deg, #dbeafe, #bfdbfe) !important;
  border-color: #2563eb !important;
}

.benefits-grid .benefit-card:nth-child(3) {
  background: linear-gradient(135deg, #f3e8ff, #e9d5ff) !important;
  border-color: #8b5cf6 !important;
}

/* Ensure benefit icons are visible with consistent colors */
.benefit-icon {
  background-color: #10b981 !important;
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.benefits-grid .benefit-card:nth-child(1) .benefit-icon {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.benefits-grid .benefit-card:nth-child(2) .benefit-icon {
  background: linear-gradient(135deg, #3b82f6, #2563eb) !important;
}

.benefits-grid .benefit-card:nth-child(3) .benefit-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

/* Ensure hover effects work consistently */
.benefit-card:hover {
  transform: translateY(-6px) !important;
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1) !important;
}

.benefit-card:hover .benefit-icon {
  transform: scale(1.1) rotate(10deg) !important;
}

@keyframes benefit-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.benefit-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
}

.benefit-icon {
  transition: all 0.3s ease;
}

.benefit-card:hover .benefit-icon {
  transform: scale(1.1) rotate(10deg);
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .timeline-line {
    display: none;
  }
  
  .process-step {
    margin-bottom: 2rem;
  }
}

@media screen and (max-width: 768px) {
  .step-card {
    @apply p-6;
  }
  
  .step-icon {
    @apply w-12 h-12 text-xl mb-4;
  }
  
  .step-title {
    @apply text-lg mb-3;
  }
  
  .step-description {
    @apply mb-4;
  }
}
</style>