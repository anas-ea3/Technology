<template>
  <section class="performance-stats-section py-20 bg-gradient-to-br from-green-600 via-blue-600 to-purple-700 relative overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <div class="floating-elements">
        <div class="element element-1"></div>
        <div class="element element-2"></div>
        <div class="element element-3"></div>
        <div class="element element-4"></div>
      </div>
      <div class="overlay bg-gradient-to-r from-black/20 to-transparent"></div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
          Proven Impact on
          <span class="text-gradient-safe bg-gradient-to-r from-yellow-300 to-orange-300">Performance</span>
        </h2>
        <p class="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed">
          Organizations using RadixHR Performance Management see measurable 
          improvements across key metrics within the first quarter.
        </p>
      </div>

      <!-- Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Stat 1: Productivity Increase -->
        <div 
          class="stat-card"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.1s' }"
        >
          <div class="stat-icon productivity-icon">
            <font-awesome-icon :icon="['fas', 'chart-line']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">
              <span 
                ref="productivity"
                class="counter" 
                :data-target="40"
              >0</span>%
            </div>
            <div class="stat-label">Productivity Increase</div>
            <div class="stat-description">
              Teams report significant productivity gains through better goal alignment and feedback loops.
            </div>
          </div>
          <div class="stat-glow productivity-glow"></div>
        </div>

        <!-- Stat 2: Employee Satisfaction -->
        <div 
          class="stat-card"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.2s' }"
        >
          <div class="stat-icon satisfaction-icon">
            <font-awesome-icon :icon="['fas', 'heart']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">
              <span 
                ref="satisfaction"
                class="counter" 
                :data-target="85"
              >0</span>%
            </div>
            <div class="stat-label">Employee Satisfaction</div>
            <div class="stat-description">
              Higher engagement and satisfaction scores from continuous feedback and recognition.
            </div>
          </div>
          <div class="stat-glow satisfaction-glow"></div>
        </div>

        <!-- Stat 3: Turnover Reduction -->
        <div 
          class="stat-card"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.3s' }"
        >
          <div class="stat-icon retention-icon">
            <font-awesome-icon :icon="['fas', 'users']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">
              <span 
                ref="retention"
                class="counter" 
                :data-target="60"
              >0</span>%
            </div>
            <div class="stat-label">Turnover Reduction</div>
            <div class="stat-description">
              Improved retention rates through career development and recognition programs.
            </div>
          </div>
          <div class="stat-glow retention-glow"></div>
        </div>

        <!-- Stat 4: Time Saved -->
        <div 
          class="stat-card"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': '0.4s' }"
        >
          <div class="stat-icon efficiency-icon">
            <font-awesome-icon :icon="['fas', 'clock']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">
              <span 
                ref="efficiency"
                class="counter" 
                :data-target="50"
              >0</span>%
            </div>
            <div class="stat-label">Time Saved on Reviews</div>
            <div class="stat-description">
              Automated workflows and templates streamline the entire review process.
            </div>
          </div>
          <div class="stat-glow efficiency-glow"></div>
        </div>
      </div>

      <!-- Additional Metrics Row -->
      <div class="additional-metrics mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div class="metric-item" :class="{ 'animate-in': isVisible }">
          <div class="metric-number">
            <span ref="goals" class="counter" :data-target="95">0</span>%
          </div>
          <div class="metric-label">Goal Achievement Rate</div>
        </div>
        
        <div class="metric-item" :class="{ 'animate-in': isVisible }">
          <div class="metric-number">
            <span ref="feedback" class="counter" :data-target="4">0</span>x
          </div>
          <div class="metric-label">More Frequent Feedback</div>
        </div>
        
        <div class="metric-item" :class="{ 'animate-in': isVisible }">
          <div class="metric-number">
            <span ref="development" class="counter" :data-target="78">0</span>%
          </div>
          <div class="metric-label">Skills Development</div>
        </div>
        
        <div class="metric-item" :class="{ 'animate-in': isVisible }">
          <div class="metric-number">
            <span ref="managers" class="counter" :data-target="92">0</span>%
          </div>
          <div class="metric-label">Manager Effectiveness</div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="cta-section mt-16 text-center">
        <h3 class="text-2xl font-bold text-white mb-4">
          Ready to Transform Your <span class="text-yellow-300">Performance Management</span>?
        </h3>
        <p class="text-gray-200 mb-8 max-w-2xl mx-auto">
          Join thousands of organizations already seeing these results with RadixHR's 
          comprehensive performance management suite.
        </p>
        <div class="flex flex-col sm:flex-row gap-4 justify-center">
          <NuxtLink to="/contact">
            <button class="btn btn-primary">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Start Your Transformation
            </button>
          </NuxtLink>
          <NuxtLink to="/contact">
            <button class="btn btn-secondary">
              <font-awesome-icon :icon="['fas', 'chart-bar']" class="mr-2" />
              View Demo
            </button>
          </NuxtLink>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PerformanceStats',
  data() {
    return {
      isVisible: false,
      countersAnimated: false,
    }
  },
  mounted() {
    this.observeVisibility()
    // Fallback for mobile - ensure animation triggers after mount
    setTimeout(() => {
      if (!this.isVisible) {
        this.isVisible = true
        this.animateCounters()
      }
    }, 1000)
  },
  methods: {
    observeVisibility() {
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

      observer.observe(this.$el)
    },
    animateCounters() {
      const counters = this.$el.querySelectorAll('.counter')
      
      counters.forEach((counter: Element) => {
        const target = parseInt(counter.getAttribute('data-target') || '0')
        const duration = 2000 // 2 seconds
        const startTime = Date.now()
        
        const animateCounter = () => {
          const now = Date.now()
          const progress = Math.min((now - startTime) / duration, 1)
          
          // Easing function for smooth animation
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
  },
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #fbbf24, #f97316);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #fbbf24; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #fbbf24 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #fbbf24 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #fbbf24 !important;
  background: linear-gradient(135deg, #fbbf24, #f97316) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}
/* Stats Section */
.performance-stats-section {
  position: relative;
  min-height: 600px;
  background: linear-gradient(135deg, #059669 0%, #2563eb 50%, #7c3aed 100%) !important;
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
  animation: float-gentle 8s ease-in-out infinite;
}

.element-1 {
  width: 100px;
  height: 100px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.element-2 {
  width: 60px;
  height: 60px;
  top: 30%;
  right: 10%;
  animation-delay: 2s;
}

.element-3 {
  width: 80px;
  height: 80px;
  bottom: 20%;
  left: 15%;
  animation-delay: 4s;
}

.element-4 {
  width: 120px;
  height: 120px;
  bottom: 10%;
  right: 5%;
  animation-delay: 1s;
}

@keyframes float-gentle {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(10deg);
  }
  66% {
    transform: translateY(10px) rotate(-10deg);
  }
}

/* Stat Cards */
.stat-card {
  @apply backdrop-blur-sm rounded-2xl p-8 text-center relative overflow-hidden;
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  opacity: 0;
  transform: translateY(60px) scale(0.9);
  transition: all 1s cubic-bezier(0.4, 0, 0.2, 1);
}

.stat-card.animate-in {
  opacity: 1;
  transform: translateY(0) scale(1);
  animation-delay: var(--delay);
}

.stat-card:hover {
  background-color: rgba(255, 255, 255, 0.15);
  transform: translateY(-10px) scale(1.05);
  border-color: rgba(255, 255, 255, 0.3);
}

/* Stat Icons */
.stat-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center mb-6 mx-auto text-2xl text-white;
  transition: all 0.3s ease;
}

.stat-card:hover .stat-icon {
  transform: scale(1.1) rotate(10deg);
}

.productivity-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.satisfaction-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.retention-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.efficiency-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

/* Stat Content */
.stat-number {
  @apply text-5xl font-bold text-white mb-2;
  font-family: 'Inter', sans-serif;
}

.stat-label {
  @apply text-lg font-semibold text-gray-200 mb-4;
}

.stat-description {
  @apply text-sm text-gray-300 leading-relaxed;
}

/* Stat Glow Effects */
.stat-glow {
  @apply absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-500;
  filter: blur(20px);
  z-index: -1;
}

.stat-card:hover .stat-glow {
  opacity: 0.3;
}

.productivity-glow {
  background: linear-gradient(135deg, #10b981, #059669);
}

.satisfaction-glow {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.retention-glow {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.efficiency-glow {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

/* Additional Metrics */
.additional-metrics {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 3rem;
}

.metric-item {
  @apply text-center;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.metric-item.animate-in {
  opacity: 1;
  transform: translateY(0);
}

.metric-number {
  @apply text-3xl font-bold text-white mb-2;
}

.metric-label {
  @apply text-sm text-gray-300 font-medium;
}

/* CTA Section */
.cta-section {
  border-top: 1px solid rgba(255, 255, 255, 0.2);
  padding-top: 3rem;
}

/* Buttons */
.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-primary {
  @apply bg-gradient-to-r from-orange-500 to-red-500 text-white border-none;
  box-shadow: 0 4px 15px rgba(249, 115, 22, 0.4);
}

.btn-primary:hover {
  @apply from-orange-600 to-red-600;
  box-shadow: 0 8px 25px rgba(249, 115, 22, 0.6);
}

.btn-secondary {
  @apply backdrop-blur-sm text-white border-2;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.3);
}

.btn-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.5);
}

/* Counter Animation */
.counter {
  display: inline-block;
  transition: all 0.3s ease;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .stat-card {
    @apply p-6;
    /* Ensure visibility on mobile */
    opacity: 1 !important;
    transform: translateY(0) scale(1) !important;
  }
  
  .metric-item {
    /* Ensure visibility on mobile */
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
  
  .stat-icon {
    @apply w-12 h-12 text-xl mb-4;
  }
  
  .stat-number {
    @apply text-4xl mb-2;
  }
  
  .stat-label {
    @apply text-base mb-3;
  }
  
  .metric-number {
    @apply text-2xl mb-2;
  }
  
  .btn {
    @apply px-6 py-3 text-base;
    width: 100%;
  }
}

@media screen and (max-width: 640px) {
  .additional-metrics {
    @apply grid-cols-1 gap-4;
  }
}
</style>