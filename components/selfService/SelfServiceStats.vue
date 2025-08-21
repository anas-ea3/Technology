<template>
  <section
    class="self-service-stats py-20 bg-gradient-to-b from-gray-50 to-white"
  >
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge badge-gradient-stats text-blue-600 px-6 py-3 rounded-full inline-block mb-6 border border-blue-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'chart-line']"
              class="mr-2 text-blue-500"
            />
            <span class="font-medium">Impact Statistics</span>
          </div>
        </div>

        <h2
          class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6"
        >
          Proven Results with
          <span class="text-gradient-stats"> Self-Service Portal </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          See how our self-service portal transforms HR operations and empowers
          employees with instant access to their information.
        </p>
      </div>

      <!-- Statistics Grid -->
      <div
        class="stats-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16"
      >
        <!-- Stat 1: HR Workload Reduction -->
        <div class="stat-card group">
          <div class="stat-visual mb-6">
            <div class="stat-icon">
              <font-awesome-icon :icon="['fas', 'user-clock']" />
            </div>
            <div class="stat-progress">
              <div class="progress-ring">
                <svg class="progress-svg" viewBox="0 0 100 100">
                  <circle class="progress-background" cx="50" cy="50" r="45" />
                  <circle
                    class="progress-foreground workload-progress"
                    cx="50"
                    cy="50"
                    r="45"
                    :style="workloadProgressStyle"
                  />
                </svg>
                <div class="progress-center">
                  <span class="progress-number"
                    >{{ animatedStats.workloadReduction }}%</span
                  >
                </div>
              </div>
            </div>
          </div>
          <div class="stat-content text-center">
            <h3 class="stat-title">HR Workload Reduction</h3>
            <p class="stat-description">
              Decrease in routine HR administrative tasks and employee inquiries
            </p>
            <div class="stat-trend">
              <font-awesome-icon
                :icon="['fas', 'arrow-down']"
                class="text-green-500"
              />
              <span class="trend-text">75% fewer routine requests</span>
            </div>
          </div>
        </div>

        <!-- Stat 2: Employee Satisfaction -->
        <div class="stat-card group">
          <div class="stat-visual mb-6">
            <div class="stat-icon satisfaction-icon">
              <font-awesome-icon :icon="['fas', 'heart']" />
            </div>
            <div class="stat-progress">
              <div class="progress-ring">
                <svg class="progress-svg" viewBox="0 0 100 100">
                  <circle class="progress-background" cx="50" cy="50" r="45" />
                  <circle
                    class="progress-foreground satisfaction-progress"
                    cx="50"
                    cy="50"
                    r="45"
                    :style="satisfactionProgressStyle"
                  />
                </svg>
                <div class="progress-center">
                  <span class="progress-number"
                    >{{ animatedStats.satisfaction }}%</span
                  >
                </div>
              </div>
            </div>
          </div>
          <div class="stat-content text-center">
            <h3 class="stat-title">Employee Satisfaction</h3>
            <p class="stat-description">
              Improvement in employee satisfaction scores with self-service
              access
            </p>
            <div class="stat-trend">
              <font-awesome-icon
                :icon="['fas', 'arrow-up']"
                class="text-green-500"
              />
              <span class="trend-text">92% satisfaction rating</span>
            </div>
          </div>
        </div>

        <!-- Stat 3: Response Time -->
        <div class="stat-card group">
          <div class="stat-visual mb-6">
            <div class="stat-icon speed-icon">
              <font-awesome-icon :icon="['fas', 'bolt']" />
            </div>
            <div class="stat-chart">
              <div class="speed-bars">
                <div
                  class="speed-bar bar-1"
                  :style="{ height: isVisible ? '60%' : '0%' }"
                ></div>
                <div
                  class="speed-bar bar-2"
                  :style="{ height: isVisible ? '80%' : '0%' }"
                ></div>
                <div
                  class="speed-bar bar-3"
                  :style="{ height: isVisible ? '100%' : '0%' }"
                ></div>
                <div
                  class="speed-bar bar-4"
                  :style="{ height: isVisible ? '75%' : '0%' }"
                ></div>
              </div>
            </div>
          </div>
          <div class="stat-content text-center">
            <h3 class="stat-title">{{ animatedStats.responseTime }} Seconds</h3>
            <p class="stat-description">
              Average response time for employee requests and information access
            </p>
            <div class="stat-trend">
              <font-awesome-icon
                :icon="['fas', 'clock']"
                class="text-blue-500"
              />
              <span class="trend-text">Instant access 24/7</span>
            </div>
          </div>
        </div>

        <!-- Stat 4: Cost Savings -->
        <div class="stat-card group">
          <div class="stat-visual mb-6">
            <div class="stat-icon savings-icon">
              <font-awesome-icon :icon="['fas', 'piggy-bank']" />
            </div>
            <div class="stat-chart savings-chart">
              <div class="savings-visual">
                <div class="coin-stack">
                  <div
                    class="coin coin-1"
                    :class="{ animate: isVisible }"
                  ></div>
                  <div
                    class="coin coin-2"
                    :class="{ animate: isVisible }"
                  ></div>
                  <div
                    class="coin coin-3"
                    :class="{ animate: isVisible }"
                  ></div>
                </div>
                <div class="savings-arrow" :class="{ animate: isVisible }">
                  <font-awesome-icon :icon="['fas', 'arrow-up']" />
                </div>
              </div>
            </div>
          </div>
          <div class="stat-content text-center">
            <h3 class="stat-title">
              AED {{ animatedStats.costSavings }}K+ Saved
            </h3>
            <p class="stat-description">
              Annual cost savings per 100 employees through automation and
              efficiency
            </p>
            <div class="stat-trend">
              <font-awesome-icon
                :icon="['fas', 'chart-line']"
                class="text-green-500"
              />
              <span class="trend-text">ROI in 3 months</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Additional Metrics Row -->
      <div class="additional-metrics">
        <div
          class="metrics-container bg-white p-8 rounded-3xl shadow-xl border border-gray-100"
        >
          <h3 class="text-2xl font-bold text-gray-800 text-center mb-8">
            Key Performance Indicators
          </h3>

          <div class="metrics-grid grid grid-cols-2 md:grid-cols-4 gap-8">
            <div class="metric-item text-center">
              <div class="metric-number text-3xl font-bold text-blue-600 mb-2">
                {{ animatedStats.activeUsers }}%
              </div>
              <div class="metric-label text-sm text-gray-600">
                Employee Adoption Rate
              </div>
            </div>

            <div class="metric-item text-center">
              <div class="metric-number text-3xl font-bold text-green-600 mb-2">
                {{ animatedStats.uptime }}%
              </div>
              <div class="metric-label text-sm text-gray-600">
                System Uptime
              </div>
            </div>

            <div class="metric-item text-center">
              <div
                class="metric-number text-3xl font-bold text-purple-600 mb-2"
              >
                {{ animatedStats.mobileUsage }}%
              </div>
              <div class="metric-label text-sm text-gray-600">Mobile Usage</div>
            </div>

            <div class="metric-item text-center">
              <div
                class="metric-number text-3xl font-bold text-orange-600 mb-2"
              >
                {{ animatedStats.supportTickets }}%
              </div>
              <div class="metric-label text-sm text-gray-600">
                Reduction in Support Tickets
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

interface AnimatedStats {
  workloadReduction: number
  satisfaction: number
  responseTime: number
  costSavings: number
  activeUsers: number
  uptime: number
  mobileUsage: number
  supportTickets: number
}

interface ComponentData {
  isVisible: boolean
  animatedStats: AnimatedStats
}

export default Vue.extend({
  name: 'SelfServiceStats',
  data(): ComponentData {
    return {
      isVisible: false,
      animatedStats: {
        workloadReduction: 0,
        satisfaction: 0,
        responseTime: 0,
        costSavings: 0,
        activeUsers: 0,
        uptime: 0,
        mobileUsage: 0,
        supportTickets: 0,
      },
    }
  },
  computed: {
    workloadProgressStyle(): { strokeDasharray: string; strokeDashoffset: number } {
      const circumference = 2 * Math.PI * 45
      const offset =
        circumference -
        (this.animatedStats.workloadReduction / 100) * circumference
      return {
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset: offset,
      }
    },
    satisfactionProgressStyle(): { strokeDasharray: string; strokeDashoffset: number } {
      const circumference = 2 * Math.PI * 45
      const offset =
        circumference - (this.animatedStats.satisfaction / 100) * circumference
      return {
        strokeDasharray: `${circumference} ${circumference}`,
        strokeDashoffset: offset,
      }
    },
  },
  mounted() {
    this.observeVisibility()
  },
  methods: {
    observeVisibility() {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.isVisible = true
              this.animateStats()
            }
          })
        },
        { threshold: 0.3 }
      )

      observer.observe(this.$el)
    },
    animateStats() {
      const targets = {
        workloadReduction: 68,
        satisfaction: 92,
        responseTime: 3,
        costSavings: 150,
        activeUsers: 96,
        uptime: 99.9,
        mobileUsage: 78,
        supportTickets: 85,
      }

      const duration = 2500
      const startTime = Date.now()

      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        const easeOut = 1 - Math.pow(1 - progress, 3)

        this.animatedStats.workloadReduction = Math.round(
          targets.workloadReduction * easeOut
        )
        this.animatedStats.satisfaction = Math.round(
          targets.satisfaction * easeOut
        )
        this.animatedStats.responseTime = Math.round(
          targets.responseTime * easeOut
        )
        this.animatedStats.costSavings = Math.round(
          targets.costSavings * easeOut
        )
        this.animatedStats.activeUsers = Math.round(
          targets.activeUsers * easeOut
        )
        this.animatedStats.uptime =
          Math.round(targets.uptime * easeOut * 10) / 10
        this.animatedStats.mobileUsage = Math.round(
          targets.mobileUsage * easeOut
        )
        this.animatedStats.supportTickets = Math.round(
          targets.supportTickets * easeOut
        )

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
/* Statistics Grid */
.stats-grid {
  max-width: 1200px;
  margin: 0 auto;
}

.stat-card {
  @apply bg-white p-6 lg:p-8 rounded-3xl shadow-lg border border-gray-100 transition-all duration-500 cursor-pointer;
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(59, 130, 246, 0.05),
    rgba(139, 92, 246, 0.05)
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.stat-card:hover::before {
  opacity: 1;
}

.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

/* Stat Visual */
.stat-visual {
  position: relative;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.stat-icon {
  @apply absolute w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl z-10;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
  box-shadow: 0 8px 25px rgba(59, 130, 246, 0.3);
}

.satisfaction-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.speed-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.savings-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

/* Progress Rings */
.stat-progress {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.progress-ring {
  position: relative;
  width: 100px;
  height: 100px;
}

.progress-svg {
  position: absolute;
  inset: 0;
  transform: rotate(-90deg);
}

.progress-background {
  fill: none;
  stroke: #e5e7eb;
  stroke-width: 6;
}

.progress-foreground {
  fill: none;
  stroke-width: 6;
  stroke-linecap: round;
  transition: stroke-dashoffset 2s ease-out;
  transition-delay: 0.5s;
}

.workload-progress {
  stroke: #3b82f6;
}

.satisfaction-progress {
  stroke: #f59e0b;
}

.progress-center {
  @apply absolute inset-0 flex items-center justify-center;
}

.progress-number {
  @apply text-lg font-bold text-gray-800;
}

/* Speed Chart */
.stat-chart {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.speed-bars {
  display: flex;
  align-items: end;
  gap: 4px;
  height: 60px;
}

.speed-bar {
  width: 8px;
  background: linear-gradient(to top, #8b5cf6, #c084fc);
  border-radius: 4px 4px 0 0;
  transition: height 1s ease-out;
}

.bar-1 {
  transition-delay: 0.2s;
}
.bar-2 {
  transition-delay: 0.4s;
}
.bar-3 {
  transition-delay: 0.6s;
}
.bar-4 {
  transition-delay: 0.8s;
}

/* Savings Chart */
.savings-chart {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.savings-visual {
  position: relative;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.coin-stack {
  display: flex;
  flex-direction: column;
  gap: -4px;
}

.coin {
  width: 16px;
  height: 6px;
  background: linear-gradient(135deg, #fbbf24, #f59e0b);
  border-radius: 50%;
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.6s ease;
}

.coin.animate {
  opacity: 1;
  transform: translateY(0);
}

.coin-1 {
  transition-delay: 0.2s;
}
.coin-2 {
  transition-delay: 0.4s;
}
.coin-3 {
  transition-delay: 0.6s;
}

.savings-arrow {
  @apply text-green-500 text-lg;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.6s ease;
  transition-delay: 0.8s;
}

.savings-arrow.animate {
  opacity: 1;
  transform: translateY(0);
}

/* Stat Content */
.stat-title {
  @apply text-lg font-bold text-gray-800 mb-3;
}

.stat-description {
  @apply text-gray-600 text-sm leading-relaxed mb-4;
}

.stat-trend {
  @apply flex items-center justify-center gap-2 text-sm font-medium;
}

.trend-text {
  @apply text-gray-600;
}

/* Additional Metrics */
.additional-metrics {
  max-width: 800px;
  margin: 80px auto;
}

.metrics-container {
  animation: metrics-appear 1s ease-out;
  animation-delay: 1s;
  animation-fill-mode: both;
  opacity: 0;
}

@keyframes metrics-appear {
  to {
    opacity: 1;
  }
}

.metric-number {
  transition: all 0.3s ease;
}

.metric-item:hover .metric-number {
  transform: scale(1.1);
}

/* Production-Safe Gradients */
.badge-gradient-stats {
  background: linear-gradient(135deg, #dbeafe, #f3e8ff);
  background: -webkit-linear-gradient(135deg, #dbeafe, #f3e8ff);
  background: -moz-linear-gradient(135deg, #dbeafe, #f3e8ff);
}

.text-gradient-stats {
  background: linear-gradient(135deg, #2563eb, #9333ea);
  background: -webkit-linear-gradient(135deg, #2563eb, #9333ea);
  background: -moz-linear-gradient(135deg, #2563eb, #9333ea);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  /* Fallback color */
  color: #2563eb;
}

/* Ensure gradient works in all browsers */
@supports not (-webkit-background-clip: text) {
  .text-gradient-stats {
    color: #2563eb;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .stats-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }

  .metrics-grid {
    @apply grid-cols-2;
  }
}

@media screen and (max-width: 768px) {
  .stat-card {
    @apply p-6;
  }

  .stat-visual {
    height: 100px;
  }

  .progress-ring {
    width: 80px;
    height: 80px;
  }

  .stat-icon {
    @apply w-12 h-12 text-xl;
  }

  .metrics-container {
    @apply p-6;
  }

  .metrics-grid {
    @apply grid-cols-1 gap-6;
  }
}
</style>
