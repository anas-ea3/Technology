<template>
  <section 
    class="community-stats py-20 relative overflow-hidden"
    style="background: linear-gradient(135deg, #1e293b 0%, #334155 50%, #475569 100%) !important;"
  >
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-10">
      <div class="absolute inset-0" style="background-image: url('data:image/svg+xml,<svg width=\"80\" height=\"80\" viewBox=\"0 0 80 80\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fill-rule=\"evenodd\"><g fill=\"%23ffffff\" fill-opacity=\"0.05\"><path d=\"M20 20h40v40H20V20zm20 35a15 15 0 1 1 0-30 15 15 0 0 1 0 30z\"/></g></g></svg>'); background-size: 80px 80px;"></div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6">
          <font-awesome-icon 
            :icon="['fas', 'chart-bar']" 
            class="text-white mr-2"
          />
          <span class="text-white font-medium">Community Impact</span>
        </div>
        
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
          Powered by 
          <span 
            class="relative inline-block"
            style="background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%) !important; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;"
          >
            Active Community
          </span>
        </h2>
        
        <p class="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
          Join thousands of HR professionals making a real difference in the industry
        </p>
      </div>

      <!-- Stats Grid -->
      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <!-- Stat 1: Total Members -->
        <div class="stat-card bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20 group hover:bg-white/20 transition-all duration-300">
          <div class="mb-6">
            <div 
              class="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4"
              style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%) !important;"
            >
              <font-awesome-icon 
                :icon="['fas', 'users']" 
                class="text-white text-3xl"
              />
            </div>
            <div class="stat-number text-4xl lg:text-5xl font-bold text-white mb-2" data-target="15420">
              {{ animatedStats.members }}
            </div>
            <div class="text-white/80 font-medium">Active Members</div>
          </div>
          <div class="text-sm text-white/60">
            Growing by 150+ new members monthly
          </div>
        </div>

        <!-- Stat 2: Daily Discussions -->
        <div class="stat-card bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20 group hover:bg-white/20 transition-all duration-300">
          <div class="mb-6">
            <div 
              class="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4"
              style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
            >
              <font-awesome-icon 
                :icon="['fas', 'comments']" 
                class="text-white text-3xl"
              />
            </div>
            <div class="stat-number text-4xl lg:text-5xl font-bold text-white mb-2" data-target="1250">
              {{ animatedStats.discussions }}
            </div>
            <div class="text-white/80 font-medium">Daily Discussions</div>
          </div>
          <div class="text-sm text-white/60">
            24/7 active community engagement
          </div>
        </div>

        <!-- Stat 3: Solutions Shared -->
        <div class="stat-card bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20 group hover:bg-white/20 transition-all duration-300">
          <div class="mb-6">
            <div 
              class="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4"
              style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;"
            >
              <font-awesome-icon 
                :icon="['fas', 'lightbulb']" 
                class="text-white text-3xl"
              />
            </div>
            <div class="stat-number text-4xl lg:text-5xl font-bold text-white mb-2" data-target="8940">
              {{ animatedStats.solutions }}
            </div>
            <div class="text-white/80 font-medium">Solutions Shared</div>
          </div>
          <div class="text-sm text-white/60">
            Proven strategies and best practices
          </div>
        </div>

        <!-- Stat 4: Expert Contributors -->
        <div class="stat-card bg-white/10 backdrop-blur-sm rounded-2xl p-8 text-center border border-white/20 group hover:bg-white/20 transition-all duration-300">
          <div class="mb-6">
            <div 
              class="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center mb-4"
              style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;"
            >
              <font-awesome-icon 
                :icon="['fas', 'star']" 
                class="text-white text-3xl"
              />
            </div>
            <div class="stat-number text-4xl lg:text-5xl font-bold text-white mb-2" data-target="580">
              {{ animatedStats.experts }}
            </div>
            <div class="text-white/80 font-medium">Expert Contributors</div>
          </div>
          <div class="text-sm text-white/60">
            Industry leaders and certified professionals
          </div>
        </div>
      </div>

      <!-- Additional Metrics -->
      <div class="grid md:grid-cols-3 gap-8">
        <!-- Success Rate -->
        <div class="text-center">
          <div class="mb-4">
            <div class="stat-number text-6xl font-bold text-white mb-2" data-target="94">
              {{ animatedStats.successRate }}%
            </div>
            <div class="text-white/80 font-medium text-lg">Success Rate</div>
          </div>
          <p class="text-white/60">
            Questions resolved within 24 hours
          </p>
        </div>

        <!-- Response Time -->
        <div class="text-center">
          <div class="mb-4">
            <div class="stat-number text-6xl font-bold text-white mb-2" data-target="3.2">
              {{ animatedStats.responseTime }}h
            </div>
            <div class="text-white/80 font-medium text-lg">Avg Response Time</div>
          </div>
          <p class="text-white/60">
            Fast, helpful responses from experts
          </p>
        </div>

        <!-- Satisfaction Score -->
        <div class="text-center">
          <div class="mb-4">
            <div class="stat-number text-6xl font-bold text-white mb-2" data-target="4.8">
              {{ animatedStats.satisfaction }}/5
            </div>
            <div class="text-white/80 font-medium text-lg">Satisfaction Score</div>
          </div>
          <p class="text-white/60">
            Highly rated by community members
          </p>
        </div>
      </div>
    </div>

    <!-- Bottom Decorative Wave -->
    <div class="absolute bottom-0 left-0 right-0">
      <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" class="w-full h-20">
        <path d="M0 120L48 110C96 100 192 80 288 75C384 70 480 80 576 85C672 90 768 90 864 85C960 80 1056 70 1152 75C1248 80 1344 100 1392 110L1440 120V120H0V120Z" fill="white"/>
      </svg>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface AnimatedStats {
  members: number
  discussions: number
  solutions: number
  experts: number
  successRate: number
  responseTime: number
  satisfaction: number
}

interface ComponentData {
  isVisible: boolean
  animatedStats: AnimatedStats
}

export default Vue.extend({
  name: 'CommunityForumsStats',
  data(): ComponentData {
    return {
      isVisible: false,
      animatedStats: {
        members: 0,
        discussions: 0,
        solutions: 0,
        experts: 0,
        successRate: 0,
        responseTime: 0,
        satisfaction: 0,
      },
    }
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
        members: 15420,
        discussions: 1250,
        solutions: 8940,
        experts: 580,
        successRate: 94,
        responseTime: 3.2,
        satisfaction: 4.8,
      }

      const duration = 2500
      const startTime = Date.now()

      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        const easeOut = 1 - Math.pow(1 - progress, 3)

        this.animatedStats.members = Math.round(targets.members * easeOut)
        this.animatedStats.discussions = Math.round(targets.discussions * easeOut)
        this.animatedStats.solutions = Math.round(targets.solutions * easeOut)
        this.animatedStats.experts = Math.round(targets.experts * easeOut)
        this.animatedStats.successRate = Math.round(targets.successRate * easeOut)
        this.animatedStats.responseTime = Math.round(targets.responseTime * easeOut * 10) / 10
        this.animatedStats.satisfaction = Math.round(targets.satisfaction * easeOut * 10) / 10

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
.stat-card {
  position: relative;
  overflow: hidden;
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, #fbbf24, #f59e0b);
  transform: scaleX(0);
  transition: transform 0.3s ease;
}

.stat-card:hover::before {
  transform: scaleX(1);
}

.stat-number {
  font-variant-numeric: tabular-nums;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .stat-card {
    @apply p-6;
  }
  
  .stat-number {
    @apply text-3xl lg:text-4xl;
  }
}
</style>