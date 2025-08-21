<template>
  <section class="performance-dashboard-section py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600 px-6 py-3 rounded-full inline-block mb-6 border border-blue-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'desktop']"
              class="mr-2 text-blue-500"
            />
            <span class="font-medium">Interactive Dashboard</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Real-time Performance
          <span
            class="text-gradient-safe bg-gradient-to-r from-blue-600 to-purple-600"
          >
            Insights
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Get instant visibility into team performance, goal progress, and 
          development opportunities with our comprehensive analytics dashboard.
        </p>
      </div>

      <!-- Dashboard Demo -->
      <div class="dashboard-container relative">
        <div class="dashboard-wrapper bg-white rounded-3xl shadow-2xl overflow-hidden">
          <!-- Dashboard Header -->
          <div class="dashboard-header p-6" style="background: linear-gradient(to right, #1f2937, #111827) !important;">
            <div class="flex items-center justify-between">
              <div class="flex items-center space-x-4">
                <div class="logo-placeholder w-8 h-8 bg-blue-500 rounded-lg"></div>
                <h3 class="text-white font-semibold text-lg">Performance Dashboard</h3>
              </div>
              <div class="flex items-center space-x-3">
                <div class="status-dot w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span class="text-gray-300 text-sm">Live Data</span>
              </div>
            </div>
          </div>

          <!-- Dashboard Content -->
          <div class="dashboard-content p-8">
            <!-- Top Stats Row -->
            <div class="stats-row grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
              <div class="stat-widget bg-gradient-to-br from-green-50 to-emerald-100 p-6 rounded-2xl border border-green-200">
                <div class="flex items-center justify-between mb-4">
                  <div class="stat-icon w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'bullseye']" class="text-white" />
                  </div>
                  <div class="trend-indicator text-green-600 text-sm font-medium">+12%</div>
                </div>
                <div class="stat-number text-2xl font-bold text-gray-800 mb-1">{{ animatedStats.goals }}%</div>
                <div class="stat-label text-sm text-gray-600">Goals Achieved</div>
              </div>

              <div class="stat-widget bg-gradient-to-br from-blue-50 to-indigo-100 p-6 rounded-2xl border border-blue-200">
                <div class="flex items-center justify-between mb-4">
                  <div class="stat-icon w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'comments']" class="text-white" />
                  </div>
                  <div class="trend-indicator text-blue-600 text-sm font-medium">+8%</div>
                </div>
                <div class="stat-number text-2xl font-bold text-gray-800 mb-1">{{ animatedStats.feedback }}/10</div>
                <div class="stat-label text-sm text-gray-600">Feedback Score</div>
              </div>

              <div class="stat-widget bg-gradient-to-br from-purple-50 to-violet-100 p-6 rounded-2xl border border-purple-200">
                <div class="flex items-center justify-between mb-4">
                  <div class="stat-icon w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'chart-line']" class="text-white" />
                  </div>
                  <div class="trend-indicator text-purple-600 text-sm font-medium">+15%</div>
                </div>
                <div class="stat-number text-2xl font-bold text-gray-800 mb-1">{{ animatedStats.performance }}%</div>
                <div class="stat-label text-sm text-gray-600">Performance Index</div>
              </div>

              <div class="stat-widget bg-gradient-to-br from-orange-50 to-amber-100 p-6 rounded-2xl border border-orange-200">
                <div class="flex items-center justify-between mb-4">
                  <div class="stat-icon w-12 h-12 bg-orange-500 rounded-xl flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'trophy']" class="text-white" />
                  </div>
                  <div class="trend-indicator text-orange-600 text-sm font-medium">+22%</div>
                </div>
                <div class="stat-number text-2xl font-bold text-gray-800 mb-1">{{ animatedStats.recognition }}</div>
                <div class="stat-label text-sm text-gray-600">Recognitions</div>
              </div>
            </div>

            <!-- Charts Row -->
            <div class="charts-row grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <!-- Goal Progress Chart -->
              <div class="chart-widget bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                <h4 class="text-lg font-semibold text-gray-800 mb-6">Goal Progress Overview</h4>
                <div class="goal-progress-chart">
                  <div v-for="(goal, index) in goalData" :key="goal.name" class="goal-item flex items-center mb-4">
                    <div class="goal-info flex-1">
                      <div class="goal-name text-sm font-medium text-gray-700 mb-1">{{ goal.name }}</div>
                      <div class="progress-bar bg-gray-200 rounded-full h-2 relative">
                        <div 
                          class="progress-fill h-full rounded-full transition-all duration-1000 ease-out"
                          :class="goal.color"
                          :style="{ width: isVisible ? goal.progress + '%' : '0%' }"
                        ></div>
                      </div>
                    </div>
                    <div class="goal-percentage ml-4 text-sm font-semibold text-gray-600">
                      {{ goal.progress }}%
                    </div>
                  </div>
                </div>
              </div>

              <!-- Performance Trend -->
              <div class="chart-widget bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
                <h4 class="text-lg font-semibold text-gray-800 mb-6">Performance Trends</h4>
                <div class="trend-chart relative h-40">
                  <svg class="w-full h-full" viewBox="0 0 300 100">
                    <!-- Grid lines -->
                    <defs>
                      <pattern id="grid" width="60" height="20" patternUnits="userSpaceOnUse">
                        <path d="M 60 0 L 0 0 0 20" fill="none" stroke="#f3f4f6" stroke-width="1"/>
                      </pattern>
                    </defs>
                    <rect width="100%" height="100%" fill="url(#grid)" />
                    
                    <!-- Performance line -->
                    <polyline
                      :points="trendPoints"
                      fill="none"
                      stroke="url(#performanceGradient)"
                      stroke-width="3"
                      class="trend-line"
                      :style="{ strokeDasharray: trendLineLength, strokeDashoffset: isVisible ? 0 : trendLineLength }"
                    />
                    
                    <!-- Gradient definition -->
                    <defs>
                      <linearGradient id="performanceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                        <stop offset="0%" style="stop-color:#3b82f6;stop-opacity:1" />
                        <stop offset="100%" style="stop-color:#8b5cf6;stop-opacity:1" />
                      </linearGradient>
                    </defs>
                    
                    <!-- Data points -->
                    <circle 
                      v-for="(point, index) in trendPointsArray" 
                      :key="index"
                      :cx="point.x" 
                      :cy="point.y" 
                      r="4" 
                      fill="#3b82f6"
                      class="trend-point"
                      :style="{ opacity: isVisible ? 1 : 0, transitionDelay: (index * 100) + 'ms' }"
                    />
                  </svg>
                </div>
                <div class="trend-labels flex justify-between text-xs text-gray-500 mt-2">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                </div>
              </div>
            </div>

            <!-- Team Performance Heatmap -->
            <div class="heatmap-widget bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
              <h4 class="text-lg font-semibold text-gray-800 mb-6">Team Performance Heatmap</h4>
              <div class="heatmap-grid grid grid-cols-7 gap-1">
                <div v-for="(cell, index) in heatmapData" :key="index" 
                     class="heatmap-cell aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all duration-300 hover:scale-110"
                     :class="cell.intensity"
                     :style="{ transitionDelay: (index * 20) + 'ms' }">
                  {{ cell.value }}%
                </div>
              </div>
              <div class="heatmap-legend flex items-center justify-between mt-4">
                <span class="text-sm text-gray-600">Performance Distribution</span>
                <div class="legend-scale flex items-center space-x-2">
                  <span class="text-xs text-gray-500">Low</span>
                  <div class="scale-colors flex space-x-1">
                    <div class="w-3 h-3 bg-red-200 rounded"></div>
                    <div class="w-3 h-3 bg-yellow-200 rounded"></div>
                    <div class="w-3 h-3 bg-green-200 rounded"></div>
                    <div class="w-3 h-3 bg-green-500 rounded"></div>
                  </div>
                  <span class="text-xs text-gray-500">High</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Floating Action Cards -->
        <!-- <div class="floating-actions absolute -right-4 top-1/2 transform -translate-y-1/2 space-y-4 hidden lg:block">
          <div class="action-card bg-white p-4 rounded-xl shadow-lg border border-gray-200 w-48">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <font-awesome-icon :icon="['fas', 'bell']" class="text-white text-sm" />
              </div>
              <div>
                <div class="text-sm font-semibold text-gray-800">Goal Reminder</div>
                <div class="text-xs text-gray-600">Q2 review due tomorrow</div>
              </div>
            </div>
          </div>
          
          <div class="action-card bg-white p-4 rounded-xl shadow-lg border border-gray-200 w-48">
            <div class="flex items-center space-x-3">
              <div class="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <font-awesome-icon :icon="['fas', 'message']" class="text-white text-sm" />
              </div>
              <div>
                <div class="text-sm font-semibold text-gray-800">New Feedback</div>
                <div class="text-xs text-gray-600">3 pending reviews</div>
              </div>
            </div>
          </div>
        </div> -->
      </div>

      <!-- Feature Highlights -->
      <div class="feature-highlights mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div class="highlight-card text-center">
          <div class="highlight-icon w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl">
            <font-awesome-icon :icon="['fas', 'chart-bar']" />
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-3">Real-time Analytics</h3>
          <p class="text-gray-600 leading-relaxed">
            Monitor performance metrics, goal progress, and team productivity with 
            live data visualization and automated reporting.
          </p>
        </div>

        <div class="highlight-card text-center">
          <div class="highlight-icon w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl">
            <font-awesome-icon :icon="['fas', 'users']" />
          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-3">Team Insights</h3>
          <p class="text-gray-600 leading-relaxed">
            Get deep insights into team performance patterns, identify top performers, 
            and spot areas for improvement with advanced analytics.
          </p>
        </div>

        <div class="highlight-card text-center">
          <div class="highlight-icon w-16 h-16 bg-gradient-to-br from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mx-auto mb-4 text-white text-2xl">
            <font-awesome-icon :icon="['fas', 'chart-line']" />

          </div>
          <h3 class="text-xl font-bold text-gray-800 mb-3">Customizable Views</h3>
          <p class="text-gray-600 leading-relaxed">
            Configure dashboards to match your organization's needs with 
            customizable widgets, filters, and reporting preferences.
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface GoalData {
  name: string
  progress: number
  color: string
}

interface AnimatedStats {
  goals: number
  feedback: number
  performance: number
  recognition: number
}

interface TrendPoint {
  x: number
  y: number
}

export default Vue.extend({
  name: 'PerformanceDashboard',
  data() {
    return {
      isVisible: false,
      isClient: false,
      isHydrated: false,
      hasAnimated: false,
      animatedStats: {
        goals: 0,
        feedback: 0,
        performance: 0,
        recognition: 0,
      } as AnimatedStats,
      goalData: [
        { name: 'Q2 Revenue Target', progress: 87, color: 'bg-green-500 goal-progress-green' },
        { name: 'Customer Satisfaction', progress: 94, color: 'bg-blue-500 goal-progress-blue' },
        { name: 'Team Development', progress: 76, color: 'bg-purple-500 goal-progress-purple' },
        { name: 'Process Improvement', progress: 91, color: 'bg-orange-500 goal-progress-orange' },
        { name: 'Innovation Projects', progress: 68, color: 'bg-indigo-500 goal-progress-indigo' },
      ] as GoalData[],
      trendLineLength: 400,
      heatmapData: [] as Array<{ value: number; intensity: string }>,
    }
  },
  computed: {
    trendPoints(): string {
      const points = [
        { x: 30, y: 70 },
        { x: 90, y: 50 },
        { x: 150, y: 35 },
        { x: 210, y: 25 },
        { x: 270, y: 20 },
      ]
      return points.map(p => `${p.x},${p.y}`).join(' ')
    },
    trendPointsArray(): TrendPoint[] {
      return [
        { x: 30, y: 70 },
        { x: 90, y: 50 },
        { x: 150, y: 35 },
        { x: 210, y: 25 },
        { x: 270, y: 20 },
      ]
    },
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
        this.generateHeatmapData()
        
        // Set initial visibility for immediate effect
        this.isVisible = true
        
        // Always set final values immediately for refresh scenarios
        this.setImmediateValues()
        
        // Force chart colors after hydration
        this.enforceChartColors()
        
        // Start animations immediately for refresh scenarios
        if (!this.hasAnimated) {
          this.animateStats()
          this.hasAnimated = true
        }
        
        // Setup intersection observer for scroll-based animations
        this.observeVisibility()
      }
    },
    enforceChartColors() {
      // Force chart colors with JavaScript to ensure they persist after refresh
      this.$nextTick(() => {
        // Force SVG gradient colors
        const gradientStops = this.$el.querySelectorAll('#performanceGradient stop')
        if (gradientStops.length >= 2) {
          ;(gradientStops[0] as any).style.stopColor = '#3b82f6'
          ;(gradientStops[1] as any).style.stopColor = '#8b5cf6'
        }
        
        // Force trend points colors
        const trendPoints = this.$el.querySelectorAll('.trend-point')
        trendPoints.forEach((point: Element) => {
          ;(point as any).style.fill = '#3b82f6'
          ;(point as any).style.stroke = '#1d4ed8'
        })
        
        // Force progress bar colors
        const progressBars = this.$el.querySelectorAll('.progress-fill')
        progressBars.forEach((bar: Element, index: number) => {
          const colors = ['#10b981', '#3b82f6', '#8b5cf6', '#f59e0b', '#6366f1']
          if (colors[index]) {
            ;(bar as HTMLElement).style.backgroundColor = colors[index]
          }
        })
        
        // Force stat widget backgrounds
        const statWidgets = this.$el.querySelectorAll('.stat-widget')
        const gradients = [
          'linear-gradient(135deg, #dcfce7, #bbf7d0)',
          'linear-gradient(135deg, #dbeafe, #bfdbfe)',
          'linear-gradient(135deg, #f3e8ff, #e9d5ff)',
          'linear-gradient(135deg, #fed7aa, #fdba74)'
        ]
        statWidgets.forEach((widget: Element, index: number) => {
          if (gradients[index]) {
            ;(widget as HTMLElement).style.background = gradients[index]
          }
        })
      })
    },
    setImmediateValues() {
      // Set final values immediately to prevent 0 display
      const targets = { goals: 87, feedback: 8.9, performance: 92, recognition: 24 }
      this.animatedStats = { ...targets }
    },
    observeVisibility() {
      if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
        // Fallback for SSR or unsupported browsers
        this.isVisible = true
        if (!this.hasAnimated) {
          this.animateStats()
          this.hasAnimated = true
        }
        return
      }
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !this.hasAnimated) {
            this.isVisible = true
            this.animateStats()
            this.hasAnimated = true
          }
        })
      }, { threshold: 0.3 })

      if (this.$el) {
        observer.observe(this.$el)
      }
    },
    animateStats() {
      // Set immediate values for refresh scenarios
      const targets = { goals: 87, feedback: 8.9, performance: 92, recognition: 24 }
      
      // For SSR/hydration scenarios, set values immediately
      if (!this.isClient || !this.isHydrated) {
        this.animatedStats = { ...targets }
        return
      }
      
      const duration = 2000
      const startTime = Date.now()

      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        const easeOut = 1 - Math.pow(1 - progress, 3)

        this.animatedStats.goals = Math.round(targets.goals * easeOut)
        this.animatedStats.feedback = Math.round(targets.feedback * easeOut * 10) / 10
        this.animatedStats.performance = Math.round(targets.performance * easeOut)
        this.animatedStats.recognition = Math.round(targets.recognition * easeOut)

        if (progress < 1) {
          requestAnimationFrame(animate)
        } else {
          // Ensure final values are set correctly
          this.animatedStats.goals = targets.goals
          this.animatedStats.feedback = targets.feedback
          this.animatedStats.performance = targets.performance
          this.animatedStats.recognition = targets.recognition
        }
      }

      animate()
    },
    generateHeatmapData() {
      const intensityClasses = [
        'bg-red-200 text-red-800',
        'bg-yellow-200 text-yellow-800', 
        'bg-green-200 text-green-800',
        'bg-green-500 text-white'
      ]
      
      for (let i = 0; i < 35; i++) {
        const value = Math.floor(Math.random() * 40) + 60
        let intensityIndex = 0
        
        if (value >= 95) intensityIndex = 3
        else if (value >= 85) intensityIndex = 2
        else if (value >= 75) intensityIndex = 1
        else intensityIndex = 0
        
        this.heatmapData.push({
          value,
          intensity: intensityClasses[intensityIndex]
        })
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text Gradient Safe - Production Compatible */
.text-gradient-safe {
  /* Primary fallback color for all browsers */
  color: #2563eb !important;
  
  /* Gradient implementation with multiple fallbacks */
  background: linear-gradient(135deg, #2563eb, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  -moz-background-clip: text !important;
  -moz-text-fill-color: transparent !important;
}

/* Force fallback for production environments */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #2563eb !important;
    background: none !important;
    -webkit-text-fill-color: initial !important;
    -moz-text-fill-color: initial !important;
  }
}

/* Additional production fallback */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #2563eb !important;
  }
}

/* Goal Progress Colors with Fallbacks - Production Safe */
.goal-progress-green {
  background-color: #10b981 !important;
  background: #10b981 !important;
}

.goal-progress-blue {
  background-color: #3b82f6 !important;
  background: #3b82f6 !important;
}

.goal-progress-purple {
  background-color: #8b5cf6 !important;
  background: #8b5cf6 !important;
}

.goal-progress-orange {
  background-color: #f59e0b !important;
  background: #f59e0b !important;
}

.goal-progress-indigo {
  background-color: #6366f1 !important;
  background: #6366f1 !important;
}

/* SSR-Safe Stat Widget Styling */
.stat-widget {
  border: 1px solid rgba(0, 0, 0, 0.1) !important;
  background: rgba(255, 255, 255, 0.95) !important;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06) !important;
}

/* Force specific gradient backgrounds for each stat widget */
.stat-widget:nth-child(1) {
  background: linear-gradient(135deg, #dcfce7, #bbf7d0) !important;
  border-color: #16a34a !important;
}

.stat-widget:nth-child(2) {
  background: linear-gradient(135deg, #dbeafe, #bfdbfe) !important;
  border-color: #2563eb !important;
}

.stat-widget:nth-child(3) {
  background: linear-gradient(135deg, #f3e8ff, #e9d5ff) !important;
  border-color: #8b5cf6 !important;
}

.stat-widget:nth-child(4) {
  background: linear-gradient(135deg, #fed7aa, #fdba74) !important;
  border-color: #ea580c !important;
}

/* Ensure feature highlight icons are visible with forced colors */
.highlight-icon {
  background-color: #10b981 !important;
}

.feature-highlights .highlight-card:nth-child(1) .highlight-icon {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.feature-highlights .highlight-card:nth-child(2) .highlight-icon {
  background: linear-gradient(135deg, #3b82f6, #2563eb) !important;
}

.feature-highlights .highlight-card:nth-child(3) .highlight-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

/* Chart Widget SSR Safety */
.chart-widget {
  background: #ffffff !important;
  border: 1px solid #e5e7eb !important;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1) !important;
}

/* Trend Chart Colors - Force Visibility */
.trend-point {
  fill: #3b82f6 !important;
  stroke: #1d4ed8 !important;
}

/* SVG Gradient Definitions - SSR Safe */
#performanceGradient stop:first-child {
  stop-color: #3b82f6 !important;
}

#performanceGradient stop:last-child {
  stop-color: #8b5cf6 !important;
}

/* Dashboard Container */
.dashboard-container {
  max-width: 1000px;
  margin: 0 auto;
}

.dashboard-wrapper {
  border: 1px solid rgba(0, 0, 0, 0.1);
  animation: dashboard-appear 1s ease-out;
}

@keyframes dashboard-appear {
  from {
    opacity: 0;
    transform: translateY(40px) scale(0.98);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

/* Stat Widgets */
.stat-widget {
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.stat-widget:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.stat-widget::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
  transition: left 0.6s ease;
}

.stat-widget:hover::before {
  left: 100%;
}

.trend-indicator {
  font-size: 0.75rem;
  padding: 0.25rem 0.5rem;
  background: rgba(255, 255, 255, 0.8);
  border-radius: 0.5rem;
}

/* Chart Widgets */
.chart-widget {
  transition: all 0.3s ease;
}

.chart-widget:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

/* Progress Bars */
.progress-fill {
  position: relative;
}

.progress-fill.bg-green-500::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
  animation: shimmer 2s infinite;
}

@keyframes shimmer {
  0% { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* Trend Chart */
.trend-line {
  transition: all 2s ease-out;
}

.trend-point {
  transition: all 0.5s ease;
  cursor: pointer;
}

.trend-point:hover {
  r: 6;
  fill: #8b5cf6;
}

/* Heatmap */
.heatmap-cell {
  opacity: 0;
  animation: cell-appear 0.5s ease-out forwards;
}

@keyframes cell-appear {
  to {
    opacity: 1;
  }
}

/* Floating Actions */
.action-card {
  opacity: 0;
  transform: translateX(20px);
  animation: float-in 0.8s ease-out forwards;
}

.action-card:nth-child(1) { animation-delay: 1s; }
.action-card:nth-child(2) { animation-delay: 1.2s; }

@keyframes float-in {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Feature Highlights */
.highlight-card {
  opacity: 0;
  transform: translateY(30px);
  animation: highlight-appear 0.8s ease-out forwards;
}

.highlight-card:nth-child(1) { animation-delay: 0.2s; }
.highlight-card:nth-child(2) { animation-delay: 0.4s; }
.highlight-card:nth-child(3) { animation-delay: 0.6s; }

@keyframes highlight-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.highlight-icon {
  transition: all 0.3s ease;
}

.highlight-card:hover .highlight-icon {
  transform: scale(1.1) rotate(5deg);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .dashboard-content {
    @apply p-4;
  }
  
  .stats-row {
    @apply grid-cols-2 gap-4;
  }
  
  .charts-row {
    @apply grid-cols-1 gap-6;
  }
  
  .stat-widget {
    @apply p-4;
  }
  
  .chart-widget {
    @apply p-4;
  }
  
  .heatmap-grid {
    @apply grid-cols-5;
  }
}
</style>