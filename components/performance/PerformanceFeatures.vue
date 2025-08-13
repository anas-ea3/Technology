<template>
  <section class="performance-features-section py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-green-100 to-blue-100 text-green-600 px-6 py-3 rounded-full inline-block mb-6 border border-green-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'chart-bar']"
              class="mr-2 text-green-500"
            />
            <span class="font-medium">Performance Features</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Comprehensive
          <span class="text-gradient-safe bg-gradient-to-r from-green-600 to-blue-600">Performance Tools</span>
          Suite
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Streamline performance management with powerful tools for goal setting,
          feedback collection, review automation, and data-driven insights.
        </p>
      </div>

      <!-- Features Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Feature 1: Goal Management -->
        <div 
          class="feature-card" 
          :class="{ 'animate-in': isVisible }"
          :style="{ '--index': 0 }"
          @mouseenter="setActiveFeature('goal')"
          @mouseleave="setActiveFeature(null)"
        >
          <div class="feature-icon goal-management-icon">
            <font-awesome-icon :icon="['fas', 'bullseye']" />
            <div class="icon-glow goal-glow"></div>
          </div>
          <h3 class="feature-title">Goal Management</h3>
          <p class="feature-description">
            Set, track, and achieve SMART goals with automated progress monitoring
            and milestone notifications for enhanced accountability.
          </p>
          <div class="feature-metrics">
            <div class="metric">
              <span class="metric-value">95%</span>
              <span class="metric-label">Goal Completion</span>
            </div>
          </div>
          <div class="feature-overlay goal-overlay" :class="{ active: activeFeature === 'goal' }">
            <div class="overlay-content">
              <h4>Advanced Goal Tracking</h4>
              <ul>
                <li>SMART goal framework</li>
                <li>Progress visualization</li>
                <li>Automated reminders</li>
                <li>Team alignment</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Feature 2: 360° Feedback -->
        <div 
          class="feature-card" 
          :class="{ 'animate-in': isVisible }"
          :style="{ '--index': 1 }"
          @mouseenter="setActiveFeature('feedback')"
          @mouseleave="setActiveFeature(null)"
        >
          <div class="feature-icon feedback-icon">
            <font-awesome-icon :icon="['fas', 'comments']" />
            <div class="icon-glow feedback-glow"></div>
          </div>
          <h3 class="feature-title">360° Feedback</h3>
          <p class="feature-description">
            Collect comprehensive feedback from peers, managers, and direct reports
            to create a complete performance picture.
          </p>
          <div class="feature-metrics">
            <div class="metric">
              <span class="metric-value">8.9/10</span>
              <span class="metric-label">Feedback Score</span>
            </div>
          </div>
          <div class="feature-overlay feedback-overlay" :class="{ active: activeFeature === 'feedback' }">
            <div class="overlay-content">
              <h4>Continuous Feedback</h4>
              <ul>
                <li>Multi-source feedback</li>
                <li>Real-time insights</li>
                <li>Anonymous options</li>
                <li>Action planning</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Feature 3: Review Cycles -->
        <div 
          class="feature-card" 
          :class="{ 'animate-in': isVisible }"
          :style="{ '--index': 2 }"
          @mouseenter="setActiveFeature('reviews')"
          @mouseleave="setActiveFeature(null)"
        >
          <div class="feature-icon reviews-icon">
            <font-awesome-icon :icon="['fas', 'clipboard-check']" />
            <div class="icon-glow reviews-glow"></div>
          </div>
          <h3 class="feature-title">Review Cycles</h3>
          <p class="feature-description">
            Automate performance review cycles with customizable templates,
            scheduling, and workflow management for consistent evaluations.
          </p>
          <div class="feature-metrics">
            <div class="metric">
              <span class="metric-value">75%</span>
              <span class="metric-label">Time Saved</span>
            </div>
          </div>
          <div class="feature-overlay reviews-overlay" :class="{ active: activeFeature === 'reviews' }">
            <div class="overlay-content">
              <h4>Automated Reviews</h4>
              <ul>
                <li>Custom templates</li>
                <li>Workflow automation</li>
                <li>Calendar integration</li>
                <li>Progress tracking</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Feature 4: Analytics -->
        <div 
          class="feature-card" 
          :class="{ 'animate-in': isVisible }"
          :style="{ '--index': 3 }"
          @mouseenter="setActiveFeature('analytics')"
          @mouseleave="setActiveFeature(null)"
        >
          <div class="feature-icon analytics-icon">
            <font-awesome-icon :icon="['fas', 'chart-line']" />
            <div class="icon-glow analytics-glow"></div>
          </div>
          <h3 class="feature-title">Analytics</h3>
          <p class="feature-description">
            Gain actionable insights with comprehensive performance analytics,
            trend analysis, and predictive reporting capabilities.
          </p>
          <div class="feature-metrics">
            <div class="metric">
              <span class="metric-value">40+</span>
              <span class="metric-label">Report Types</span>
            </div>
          </div>
          <div class="feature-overlay analytics-overlay" :class="{ active: activeFeature === 'analytics' }">
            <div class="overlay-content">
              <h4>Performance Insights</h4>
              <ul>
                <li>Real-time dashboards</li>
                <li>Trend analysis</li>
                <li>Custom reports</li>
                <li>Predictive insights</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Feature 5: Career Development -->
        <div 
          class="feature-card" 
          :class="{ 'animate-in': isVisible }"
          :style="{ '--index': 4 }"
          @mouseenter="setActiveFeature('development')"
          @mouseleave="setActiveFeature(null)"
        >
          <div class="feature-icon development-icon">
            <font-awesome-icon :icon="['fas', 'arrow-up']" />
            <div class="icon-glow development-glow"></div>
          </div>
          <h3 class="feature-title">Career Development</h3>
          <p class="feature-description">
            Create personalized development plans with skill assessments,
            learning paths, and career progression tracking.
          </p>
          <div class="feature-metrics">
            <div class="metric">
              <span class="metric-value">3x</span>
              <span class="metric-label">Growth Rate</span>
            </div>
          </div>
          <div class="feature-overlay development-overlay" :class="{ active: activeFeature === 'development' }">
            <div class="overlay-content">
              <h4>Growth Planning</h4>
              <ul>
                <li>Skill assessments</li>
                <li>Learning paths</li>
                <li>Mentorship matching</li>
                <li>Progress tracking</li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Feature 6: Recognition -->
        <div 
          class="feature-card" 
          :class="{ 'animate-in': isVisible }"
          :style="{ '--index': 5 }"
          @mouseenter="setActiveFeature('recognition')"
          @mouseleave="setActiveFeature(null)"
        >
          <div class="feature-icon recognition-icon">
            <font-awesome-icon :icon="['fas', 'trophy']" />
            <div class="icon-glow recognition-glow"></div>
          </div>
          <h3 class="feature-title">Recognition</h3>
          <p class="feature-description">
            Boost morale with peer-to-peer recognition, achievement badges,
            and rewards integration for celebrating successes.
          </p>
          <div class="feature-metrics">
            <div class="metric">
              <span class="metric-value">89%</span>
              <span class="metric-label">Engagement</span>
            </div>
          </div>
          <div class="feature-overlay recognition-overlay" :class="{ active: activeFeature === 'recognition' }">
            <div class="overlay-content">
              <h4>Employee Recognition</h4>
              <ul>
                <li>Peer nominations</li>
                <li>Achievement badges</li>
                <li>Rewards system</li>
                <li>Social recognition</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Feature Cycling Indicator -->
      <div class="feature-cycle-indicator mt-12 text-center">
        <div class="cycle-dots flex justify-center space-x-3">
          <div 
            v-for="(feature, index) in features" 
            :key="feature"
            class="cycle-dot"
            :class="{ active: activeCycleFeature === feature }"
          ></div>
        </div>
        <p class="text-sm text-gray-500 mt-2">Auto-cycling every 4 seconds</p>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PerformanceFeatures',
  data() {
    return {
      isVisible: false,
      activeFeature: null as string | null,
      activeCycleFeature: 'goal',
      features: ['goal', 'feedback', 'reviews', 'analytics', 'development', 'recognition'],
      cycleInterval: null as NodeJS.Timeout | null,
    }
  },
  mounted() {
    this.observeVisibility()
    this.startFeatureCycle()
  },
  beforeDestroy() {
    this.stopFeatureCycle()
  },
  methods: {
    observeVisibility() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible = true
          }
        })
      }, { threshold: 0.2 })

      observer.observe(this.$el)
    },
    setActiveFeature(feature: string | null) {
      this.activeFeature = feature
      if (feature) {
        this.stopFeatureCycle()
      } else {
        this.startFeatureCycle()
      }
    },
    startFeatureCycle() {
      this.cycleInterval = setInterval(() => {
        const currentIndex = this.features.indexOf(this.activeCycleFeature)
        const nextIndex = (currentIndex + 1) % this.features.length
        this.activeCycleFeature = this.features[nextIndex]
      }, 4000)
    },
    stopFeatureCycle() {
      if (this.cycleInterval) {
        clearInterval(this.cycleInterval)
        this.cycleInterval = null
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #059669, #2563eb);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #059669; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #059669 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #059669 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #059669 !important;
  background: linear-gradient(135deg, #059669, #2563eb) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Feature Cards */
.feature-card {
  @apply bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 relative overflow-hidden cursor-pointer;
  opacity: 0;
  transform: translateY(40px) scale(0.95);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid transparent;
}

.feature-card.animate-in {
  opacity: 1;
  transform: translateY(0) scale(1);
  animation-delay: calc(var(--index) * 150ms);
}

.feature-card:hover {
  @apply border-green-200 bg-gradient-to-br from-white to-green-50;
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(16, 185, 129, 0.15);
}

/* Feature Icons */
.feature-icon {
  @apply relative w-16 h-16 bg-gradient-to-br rounded-2xl flex items-center justify-center mb-6 text-2xl text-white;
  transition: all 0.3s ease;
}

.feature-card:hover .feature-icon {
  transform: scale(1.1) rotate(5deg);
}

.goal-management-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.feedback-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.reviews-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.analytics-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.development-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.recognition-icon {
  background: linear-gradient(135deg, #f59e0b, #ea580c);
}

/* Icon Glow Effects */
.icon-glow {
  @apply absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300;
  filter: blur(8px);
}

.feature-card:hover .icon-glow {
  opacity: 0.6;
}

.goal-glow {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.feedback-glow {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.reviews-glow {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.analytics-glow {
  background: linear-gradient(135deg, #10b981, #059669);
}

.development-glow {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.recognition-glow {
  background: linear-gradient(135deg, #f59e0b, #ea580c);
}

/* Feature Content */
.feature-title {
  @apply text-xl font-bold text-gray-800 mb-4;
  transition: color 0.3s ease;
}

.feature-card:hover .feature-title {
  @apply text-green-600;
}

.feature-description {
  @apply text-gray-600 mb-6 leading-relaxed;
}

/* Feature Metrics */
.feature-metrics {
  @apply border-t border-gray-100 pt-4;
}

.metric {
  @apply flex items-center justify-between;
}

.metric-value {
  @apply text-2xl font-bold text-green-600;
}

.metric-label {
  @apply text-sm text-gray-500 font-medium;
}

/* Feature Overlays */
.feature-overlay {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.95), rgba(16, 185, 129, 0.1));
  backdrop-filter: blur(4px);
  opacity: 0;
  transform: translateY(20px);
  transition: opacity 0.3s ease, transform 0.3s ease;
  pointer-events: none;
  z-index: 10;
}

.feature-overlay.active {
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.overlay-content {
  @apply p-8 h-full flex flex-col justify-center;
}

.overlay-content h4 {
  @apply text-xl font-bold text-gray-800 mb-4;
}

.overlay-content ul {
  @apply space-y-2;
}

.overlay-content li {
  @apply flex items-center text-gray-600;
}

.overlay-content li:before {
  content: '✓';
  @apply text-green-500 font-bold mr-3;
}

/* Feature Cycling */
.cycle-dots {
  @apply flex justify-center;
}

.cycle-dot {
  @apply w-2 h-2 bg-gray-300 rounded-full transition-all duration-300;
}

.cycle-dot.active {
  @apply bg-green-500 w-8;
}

/* Badge */
.badge {
  animation: gentle-bounce 2s ease-in-out infinite;
}

@keyframes gentle-bounce {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-5px);
  }
}

/* Stagger Animation */
.feature-card:nth-child(1) { animation-delay: 0.1s; }
.feature-card:nth-child(2) { animation-delay: 0.2s; }
.feature-card:nth-child(3) { animation-delay: 0.3s; }
.feature-card:nth-child(4) { animation-delay: 0.4s; }
.feature-card:nth-child(5) { animation-delay: 0.5s; }
.feature-card:nth-child(6) { animation-delay: 0.6s; }

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .feature-card {
    @apply p-6;
  }
  
  .feature-icon {
    @apply w-12 h-12 text-xl mb-4;
  }
  
  .feature-title {
    @apply text-lg mb-3;
  }
  
  .overlay-content {
    @apply p-6;
  }
}
</style>