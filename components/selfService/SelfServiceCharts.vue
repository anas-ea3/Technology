<template>
  <section class="self-service-charts py-20 bg-gradient-to-b from-gray-50 to-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge badge-gradient-charts text-green-600 px-6 py-3 rounded-full inline-block mb-6 border border-green-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'chart-pie']"
              class="mr-2 text-green-500"
            />
            <span class="font-medium">Usage Analytics</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Employee Portal
          <span
            class="text-gradient-charts"
          >
            Usage Insights
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Real-time analytics and insights into how employees interact with the 
          self-service portal, driving engagement and efficiency.
        </p>
      </div>

      <!-- Charts Container -->
      <div class="charts-container grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
        <!-- Feature Usage Chart -->
        <div class="chart-widget bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          <div class="chart-header mb-8">
            <h3 class="text-2xl font-bold text-gray-800 mb-2">Most Used Features</h3>
            <p class="text-gray-600">Employee engagement by feature category</p>
          </div>

          <div class="usage-chart relative">
            <!-- Donut Chart -->
            <div class="donut-container">
              <svg class="donut-chart" viewBox="0 0 200 200">
                <!-- Background circles -->
                <circle
                  cx="100"
                  cy="100"
                  r="70"
                  fill="none"
                  stroke="#f3f4f6"
                  stroke-width="20"
                />
                
                <!-- Data segments -->
                <circle
                  v-for="(segment, index) in chartSegments"
                  :key="index"
                  cx="100"
                  cy="100"
                  r="70"
                  fill="none"
                  :stroke="segment.color"
                  stroke-width="20"
                  :stroke-dasharray="segment.dashArray"
                  :stroke-dashoffset="segment.dashOffset"
                  :style="{ 
                    strokeDasharray: isVisible ? segment.dashArray : '0 440',
                    transitionDelay: (index * 200) + 'ms'
                  }"
                  class="chart-segment"
                />
              </svg>
              
              <!-- Center Content -->
              <div class="donut-center">
                <div class="center-stat">
                  <div class="stat-number">{{ animatedStats.totalUsers }}K+</div>
                  <div class="stat-label">Active Users</div>
                </div>
              </div>
            </div>

            <!-- Legend -->
            <div class="chart-legend mt-8">
              <div class="legend-grid grid grid-cols-2 gap-4">
                <div 
                  v-for="(item, index) in usageData" 
                  :key="index"
                  class="legend-item flex items-center group cursor-pointer"
                  :style="{ transitionDelay: (index * 100) + 'ms' }"
                  :class="{ 'animate-in': isVisible }"
                >
                  <div 
                    class="legend-color w-4 h-4 rounded-full mr-3"
                    :style="{ backgroundColor: item.color }"
                  ></div>
                  <div class="legend-content flex-1">
                    <div class="legend-name text-sm font-medium text-gray-800">{{ item.name }}</div>
                    <div class="legend-percentage text-xs text-gray-500">{{ item.percentage }}%</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Time-based Activity Chart -->
        <div class="chart-widget bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          <div class="chart-header mb-8">
            <h3 class="text-2xl font-bold text-gray-800 mb-2">Daily Activity Pattern</h3>
            <p class="text-gray-600">Portal usage throughout the day</p>
          </div>

          <div class="activity-chart">
            <!-- Line Chart -->
            <div class="line-chart-container">
              <svg class="line-chart" viewBox="0 0 300 150">
                <!-- Grid lines -->
                <defs>
                  <pattern id="activity-grid" width="50" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 30" fill="none" stroke="#f3f4f6" stroke-width="1"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#activity-grid)" />
                
                <!-- Activity line -->
                <polyline
                  :points="activityLinePoints"
                  fill="none"
                  stroke="url(#activity-gradient)"
                  stroke-width="3"
                  stroke-linecap="round"
                  class="activity-line"
                  :style="{ 
                    strokeDasharray: activityLineLength, 
                    strokeDashoffset: isVisible ? 0 : activityLineLength 
                  }"
                />
                
                <!-- Area under curve -->
                <path
                  :d="activityAreaPath"
                  fill="url(#activity-area-gradient)"
                  opacity="0.3"
                  class="activity-area"
                  :style="{ opacity: isVisible ? 0.3 : 0 }"
                />

                <!-- Data points -->
                <circle 
                  v-for="(point, index) in activityPoints" 
                  :key="index"
                  :cx="point.x" 
                  :cy="point.y" 
                  r="4" 
                  fill="#10b981"
                  class="activity-point"
                  :style="{ opacity: isVisible ? 1 : 0, transitionDelay: (index * 100) + 'ms' }"
                />
                
                <!-- Gradient definitions -->
                <defs>
                  <linearGradient id="activity-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style="stop-color:#10b981" />
                    <stop offset="100%" style="stop-color:#3b82f6" />
                  </linearGradient>
                  <linearGradient id="activity-area-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" style="stop-color:#10b981" />
                    <stop offset="100%" style="stop-color:#3b82f6" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <!-- Time labels -->
            <div class="time-labels flex justify-between text-xs text-gray-500 mt-4">
              <span>9 AM</span>
              <span>12 PM</span>
              <span>3 PM</span>
              <span>6 PM</span>
            </div>

            <!-- Activity stats -->
            <div class="activity-stats grid grid-cols-3 gap-4 mt-6">
              <div class="activity-stat text-center">
                <div class="stat-number text-lg font-bold text-green-600">{{ animatedStats.peakHour }}</div>
                <div class="stat-label text-xs text-gray-500">Peak Hour</div>
              </div>
              <div class="activity-stat text-center">
                <div class="stat-number text-lg font-bold text-blue-600">{{ animatedStats.avgSession }}</div>
                <div class="stat-label text-xs text-gray-500">Avg Session</div>
              </div>
              <div class="activity-stat text-center">
                <div class="stat-number text-lg font-bold text-purple-600">{{ animatedStats.dailyRequests }}</div>
                <div class="stat-label text-xs text-gray-500">Daily Requests</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Feature Breakdown -->
      <div class="feature-breakdown mt-28">
        <div class="breakdown-header text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">Feature Performance Breakdown</h3>
          <p class="text-lg text-gray-600">Detailed analysis of employee interactions</p>
        </div>

        <div class="breakdown-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div 
            v-for="(feature, index) in featureBreakdown" 
            :key="index"
            class="breakdown-item bg-white p-6 rounded-2xl shadow-lg border border-gray-100"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': (index * 0.1) + 's' }"
          >
            <div class="breakdown-visual mb-4">
              <div class="progress-container">
                <div class="progress-track">
                  <div 
                    class="progress-fill"
                    :style="{ 
                      width: isVisible ? feature.usage + '%' : '0%',
                      background: feature.gradient 
                    }"
                  ></div>
                </div>
                <div class="progress-percentage">{{ feature.usage }}%</div>
              </div>
            </div>

            <div class="breakdown-content">
              <h4 class="text-lg font-semibold text-gray-800 mb-2">{{ feature.name }}</h4>
              <p class="text-sm text-gray-600 mb-4">{{ feature.description }}</p>
              
              <div class="breakdown-metrics flex justify-between text-xs">
                <div class="metric">
                  <span class="metric-label text-gray-500">Daily Users:</span>
                  <span class="metric-value font-medium text-gray-800">{{ feature.dailyUsers }}</span>
                </div>
                <div class="metric">
                  <span class="metric-label text-gray-500">Avg Time:</span>
                  <span class="metric-value font-medium text-gray-800">{{ feature.avgTime }}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface UsageData {
  name: string
  percentage: number
  color: string
}

interface ChartSegment {
  color: string
  dashArray: string
  dashOffset: number
}

interface ActivityPoint {
  x: number
  y: number
}

interface FeatureBreakdown {
  name: string
  description: string
  usage: number
  gradient: string
  dailyUsers: string
  avgTime: string
}

export default Vue.extend({
  name: 'SelfServiceCharts',
  data() {
    return {
      isVisible: false,
      animatedStats: {
        totalUsers: 0,
        peakHour: '11 AM',
        avgSession: '4.2 min',
        dailyRequests: '2.8K'
      },
      usageData: [
        { name: 'Leave Requests', percentage: 32, color: '#3b82f6' },
        { name: 'Payroll Access', percentage: 28, color: '#10b981' },
        { name: 'Profile Updates', percentage: 18, color: '#f59e0b' },
        { name: 'Time Tracking', percentage: 22, color: '#8b5cf6' }
      ] as UsageData[],
      activityLineLength: 500,
      featureBreakdown: [
        {
          name: 'Leave Management',
          description: 'Most popular feature for request submissions',
          usage: 92,
          gradient: 'linear-gradient(90deg, #3b82f6, #1d4ed8)',
          dailyUsers: '1.2K',
          avgTime: '3.5 min'
        },
        {
          name: 'Payroll & Benefits',
          description: 'High engagement during payroll periods',
          usage: 87,
          gradient: 'linear-gradient(90deg, #10b981, #059669)',
          dailyUsers: '950',
          avgTime: '2.8 min'
        },
        {
          name: 'Personal Info',
          description: 'Regular updates and document uploads',
          usage: 74,
          gradient: 'linear-gradient(90deg, #f59e0b, #d97706)',
          dailyUsers: '680',
          avgTime: '4.2 min'
        },
        {
          name: 'Performance',
          description: 'Goal tracking and feedback submissions',
          usage: 68,
          gradient: 'linear-gradient(90deg, #8b5cf6, #7c3aed)',
          dailyUsers: '520',
          avgTime: '5.1 min'
        },
        {
          name: 'Documents',
          description: 'Certificate and report downloads',
          usage: 61,
          gradient: 'linear-gradient(90deg, #ef4444, #dc2626)',
          dailyUsers: '380',
          avgTime: '2.1 min'
        },
        {
          name: 'Time & Attendance',
          description: 'Timesheet reviews and submissions',
          usage: 55,
          gradient: 'linear-gradient(90deg, #6366f1, #4f46e5)',
          dailyUsers: '290',
          avgTime: '1.9 min'
        }
      ] as FeatureBreakdown[]
    }
  },
  computed: {
    chartSegments(): ChartSegment[] {
      const circumference = 2 * Math.PI * 70
      let cumulativePercentage = 0
      
      return this.usageData.map((item) => {
        const segmentLength = (item.percentage / 100) * circumference
        const dashOffset = -cumulativePercentage * circumference / 100
        
        cumulativePercentage += item.percentage
        
        return {
          color: item.color,
          dashArray: `${segmentLength} ${circumference}`,
          dashOffset
        }
      })
    },
    activityPoints(): ActivityPoint[] {
      return [
        { x: 30, y: 120 },
        { x: 70, y: 90 },
        { x: 110, y: 60 },
        { x: 150, y: 45 },
        { x: 190, y: 65 },
        { x: 230, y: 85 },
        { x: 270, y: 100 }
      ]
    },
    activityLinePoints(): string {
      return this.activityPoints.map(p => `${p.x},${p.y}`).join(' ')
    },
    activityAreaPath(): string {
      const points = this.activityPoints
      let path = `M ${points[0].x} ${points[0].y}`
      
      for (let i = 1; i < points.length; i++) {
        path += ` L ${points[i].x} ${points[i].y}`
      }
      
      path += ` L ${points[points.length - 1].x} 150 L ${points[0].x} 150 Z`
      return path
    }
  },
  mounted() {
    this.observeVisibility()
  },
  methods: {
    observeVisibility() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible = true
            this.animateStats()
          }
        })
      }, { threshold: 0.3 })

      observer.observe(this.$el)
    },
    animateStats() {
      const duration = 2000
      const startTime = Date.now()
      const targetUsers = 15.8

      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        const easeOut = 1 - Math.pow(1 - progress, 3)

        this.animatedStats.totalUsers = Math.round(targetUsers * easeOut * 10) / 10

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }

      animate()
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Charts Container */
.charts-container {
  max-width: 1200px;
  margin: 0 auto;
}

.chart-widget {
  transition: all 0.3s ease;
}

.chart-widget:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

/* Donut Chart */
.donut-container {
  position: relative;
  max-width: 250px;
  margin: 0 auto;
}

.donut-chart {
  width: 100%;
  height: auto;
  transform: rotate(-90deg);
}

.chart-segment {
  transition: all 1.5s ease-out;
  cursor: pointer;
}

.chart-segment:hover {
  stroke-width: 25;
}

.donut-center {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.center-stat {
  text-align: center;
}

.stat-number {
  @apply text-2xl font-bold;
  background: linear-gradient(135deg, #10b981, #3b82f6);
  background: -webkit-linear-gradient(135deg, #10b981, #3b82f6);
  background: -moz-linear-gradient(135deg, #10b981, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: transparent;
  /* Fallback color */
  color: #10b981;
}

/* Ensure gradient works in all browsers */
@supports not (-webkit-background-clip: text) {
  .stat-number {
    color: #10b981;
  }
}

.stat-label {
  @apply text-sm text-gray-600 mt-1;
}

/* Legend */
.legend-item {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.6s ease;
}

.legend-item.animate-in {
  opacity: 1;
  transform: translateY(0);
  transition-delay: var(--delay);
}

.legend-item:hover {
  transform: translateY(-2px);
}

.legend-color {
  transition: transform 0.3s ease;
}

.legend-item:hover .legend-color {
  transform: scale(1.2);
}

/* Line Chart */
.line-chart-container {
  max-width: 350px;
  margin: 0 auto;
}

.line-chart {
  width: 100%;
  height: auto;
}

.activity-line {
  transition: all 2s ease-out;
  transition-delay: 0.5s;
}

.activity-area {
  transition: opacity 1.5s ease-out;
  transition-delay: 1s;
}

.activity-point {
  transition: all 0.5s ease;
  cursor: pointer;
}

.activity-point:hover {
  r: 6;
  fill: #059669;
}

/* Activity Stats */
.activity-stat {
  opacity: 0;
  animation: stat-appear 0.8s ease-out forwards;
}

.activity-stat:nth-child(1) { animation-delay: 1.5s; }
.activity-stat:nth-child(2) { animation-delay: 1.7s; }
.activity-stat:nth-child(3) { animation-delay: 1.9s; }

@keyframes stat-appear {
  to {
    opacity: 1;
  }
}

/* Feature Breakdown */
.breakdown-item {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.breakdown-item.animate-in {
  opacity: 1;
  transform: translateY(0);
  transition-delay: var(--delay);
}

.breakdown-item:hover {
  transform: translateY(-6px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
}

/* Progress Bars */
.progress-container {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.progress-track {
  flex: 1;
  height: 8px;
  background: #f3f4f6;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  border-radius: 4px;
  transition: width 2s ease-out;
  transition-delay: 0.5s;
  position: relative;
}

.progress-fill::after {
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

.progress-percentage {
  @apply text-sm font-semibold text-gray-700;
  min-width: 40px;
}

/* Breakdown Metrics */
.breakdown-metrics {
  padding-top: 1rem;
  border-top: 1px solid #f3f4f6;
}

.metric-label {
  @apply block;
}

.metric-value {
  @apply block;
}

/* Production-Safe Gradients */
.badge-gradient-charts {
  background: linear-gradient(135deg, #dcfce7, #dbeafe);
  background: -webkit-linear-gradient(135deg, #dcfce7, #dbeafe);
  background: -moz-linear-gradient(135deg, #dcfce7, #dbeafe);
}

.text-gradient-charts {
  background: linear-gradient(135deg, #059669, #2563eb);
  background: -webkit-linear-gradient(135deg, #059669, #2563eb);
  background: -moz-linear-gradient(135deg, #059669, #2563eb);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  /* Fallback color */
  color: #059669;
}

/* Ensure gradient works in all browsers */
@supports not (-webkit-background-clip: text) {
  .text-gradient-charts {
    color: #059669;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .charts-container {
    @apply grid-cols-1 gap-6;
  }
  
  .breakdown-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
}

@media screen and (max-width: 768px) {
  .chart-widget {
    @apply p-6;
  }
  
  .donut-container {
    max-width: 200px;
  }
  
  .line-chart-container {
    max-width: 300px;
  }
  
  .legend-grid {
    @apply grid-cols-1 gap-3;
  }
  
  .activity-stats {
    @apply grid-cols-1 gap-3;
  }
  
  .breakdown-grid {
    @apply grid-cols-1;
  }
}
</style>