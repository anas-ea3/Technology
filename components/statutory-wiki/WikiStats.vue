<template>
  <section
    class="wiki-stats-section py-20 lg:py-32"
    style="
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
    "
  >
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white text-sm font-medium mb-6"
        >
          <font-awesome-icon :icon="['fas', 'chart-line']" class="mr-2" />
          Knowledge Base Statistics
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-white mb-6">
          Comprehensive Legal
          <span
            class="relative inline-block"
            style="
              background: linear-gradient(135deg, #fbbf24, #f59e0b) !important;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            "
          >
            Repository
          </span>
        </h2>
        <p class="text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
          Our statutory knowledge base continues to grow with expert-curated
          content, ensuring you have access to the most current and
          comprehensive legal information.
        </p>
      </div>

      <!-- Main Stats Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <!-- Total Articles Stat -->
        <div class="stat-card">
          <div class="stat-icon-wrapper">
            <div class="stat-icon articles-icon">
              <font-awesome-icon :icon="['fas', 'file-alt']" class="text-2xl" />
            </div>
          </div>
          <div class="stat-content">
            <div class="stat-number" ref="articlesCounter">500</div>
            <div class="stat-label">Total Articles</div>
            <div class="stat-description">
              Comprehensive legal guides and statutory information
            </div>
          </div>
          <div class="stat-trend">
            <font-awesome-icon
              :icon="['fas', 'arrow-up']"
              class="text-green-400 mr-1"
            />
            <span class="text-green-400 font-medium">+25 this month</span>
          </div>
        </div>

        <!-- Categories Stat -->
        <div class="stat-card">
          <div class="stat-icon-wrapper">
            <div class="stat-icon categories-icon">
              <font-awesome-icon :icon="['fas', 'bookmark']" class="text-2xl" />
            </div>
          </div>
          <div class="stat-content">
            <div class="stat-number" ref="categoriesCounter">15</div>
            <div class="stat-label">Legal Categories</div>
            <div class="stat-description">
              Organized by law types and business requirements
            </div>
          </div>
          <div class="stat-trend">
            <font-awesome-icon
              :icon="['fas', 'arrow-up']"
              class="text-green-400 mr-1"
            />
            <span class="text-green-400 font-medium">+2 new areas</span>
          </div>
        </div>

        <!-- Monthly Updates Stat -->
        <div class="stat-card">
          <div class="stat-icon-wrapper">
            <div class="stat-icon updates-icon">
              <font-awesome-icon :icon="['fas', 'sync-alt']" class="text-2xl" />
            </div>
          </div>
          <div class="stat-content">
            <div class="stat-number" ref="updatesCounter">147</div>
            <div class="stat-label">Recent Updates</div>
            <div class="stat-description">
              Content updates and regulatory changes this month
            </div>
          </div>
          <div class="stat-trend">
            <font-awesome-icon
              :icon="['fas', 'arrow-up']"
              class="text-green-400 mr-1"
            />
            <span class="text-green-400 font-medium">Real-time updates</span>
          </div>
        </div>

        <!-- Expert Contributors Stat -->
        <div class="stat-card">
          <div class="stat-icon-wrapper">
            <div class="stat-icon contributors-icon">
              <font-awesome-icon :icon="['fas', 'users']" class="text-2xl" />
            </div>
          </div>
          <div class="stat-content">
            <div class="stat-number" ref="contributorsCounter">38</div>
            <div class="stat-label">Expert Contributors</div>
            <div class="stat-description">
              Legal professionals and compliance experts
            </div>
          </div>
          <div class="stat-trend">
            <font-awesome-icon
              :icon="['fas', 'arrow-up']"
              class="text-green-400 mr-1"
            />
            <span class="text-green-400 font-medium">Growing team</span>
          </div>
        </div>
      </div>

      <!-- Usage Statistics -->
      <div class="usage-stats-container mb-16">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <!-- Usage Analytics -->
          <div class="usage-analytics-card">
            <h3 class="usage-title">Monthly Usage Analytics</h3>
            <div class="usage-metrics">
              <div class="usage-metric">
                <div class="metric-header">
                  <font-awesome-icon
                    :icon="['fas', 'eye']"
                    class="text-blue-400"
                  />
                  <span class="metric-label">Page Views</span>
                </div>
                <div class="metric-value">
                  <span class="metric-number" ref="pageViewsCounter"
                    >45,200</span
                  >
                  <span class="metric-trend">
                    <font-awesome-icon
                      :icon="['fas', 'arrow-up']"
                      class="text-green-400"
                    />
                    +18%
                  </span>
                </div>
              </div>

              <div class="usage-metric">
                <div class="metric-header">
                  <font-awesome-icon
                    :icon="['fas', 'search']"
                    class="text-purple-400"
                  />
                  <span class="metric-label">Searches</span>
                </div>
                <div class="metric-value">
                  <span class="metric-number" ref="searchesCounter"
                    >12,800</span
                  >
                  <span class="metric-trend">
                    <font-awesome-icon
                      :icon="['fas', 'arrow-up']"
                      class="text-green-400"
                    />
                    +22%
                  </span>
                </div>
              </div>

              <div class="usage-metric">
                <div class="metric-header">
                  <font-awesome-icon
                    :icon="['fas', 'download']"
                    class="text-emerald-400"
                  />
                  <span class="metric-label">Downloads</span>
                </div>
                <div class="metric-value">
                  <span class="metric-number" ref="downloadsCounter"
                    >8,900</span
                  >
                  <span class="metric-trend">
                    <font-awesome-icon
                      :icon="['fas', 'arrow-up']"
                      class="text-green-400"
                    />
                    +15%
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Top Categories -->
          <div class="top-categories-card">
            <h3 class="usage-title">Most Accessed Categories</h3>
            <div class="categories-list">
              <div class="category-item">
                <div class="category-info">
                  <div class="category-name">Labor Laws</div>
                  <div class="category-count">125 articles</div>
                </div>
                <div class="category-progress">
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: 85%"></div>
                  </div>
                  <span class="progress-text">85%</span>
                </div>
              </div>

              <div class="category-item">
                <div class="category-info">
                  <div class="category-name">Tax Regulations</div>
                  <div class="category-count">89 articles</div>
                </div>
                <div class="category-progress">
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: 72%"></div>
                  </div>
                  <span class="progress-text">72%</span>
                </div>
              </div>

              <div class="category-item">
                <div class="category-info">
                  <div class="category-name">HR Policies</div>
                  <div class="category-count">156 articles</div>
                </div>
                <div class="category-progress">
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: 68%"></div>
                  </div>
                  <span class="progress-text">68%</span>
                </div>
              </div>

              <div class="category-item">
                <div class="category-info">
                  <div class="category-name">Compliance</div>
                  <div class="category-count">94 articles</div>
                </div>
                <div class="category-progress">
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: 61%"></div>
                  </div>
                  <span class="progress-text">61%</span>
                </div>
              </div>

              <div class="category-item">
                <div class="category-info">
                  <div class="category-name">Employment Acts</div>
                  <div class="category-count">67 articles</div>
                </div>
                <div class="category-progress">
                  <div class="progress-bar">
                    <div class="progress-fill" style="width: 54%"></div>
                  </div>
                  <span class="progress-text">54%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Quality Metrics -->
      <div class="quality-metrics">
        <div
          class="bg-white/10 backdrop-blur-md rounded-3xl p-8 lg:p-12 border border-white/20"
          style="background: rgba(255, 255, 255, 0.1) !important"
        >
          <div class="text-center mb-8">
            <h3 class="text-3xl font-bold text-white mb-4">
              Content Quality & Accuracy
            </h3>
            <p class="text-white/80 max-w-2xl mx-auto">
              Our commitment to providing accurate, up-to-date, and reliable
              legal information.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <!-- Accuracy Score -->
            <div class="quality-metric-card">
              <div class="quality-icon accuracy-icon">
                <font-awesome-icon :icon="['fas', 'check-circle']" />
              </div>
              <div class="quality-score">98.5%</div>
              <div class="quality-label">Accuracy Rate</div>
              <div class="quality-description">
                Verified by legal experts and cross-referenced with official
                sources
              </div>
            </div>

            <!-- Freshness Score -->
            <div class="quality-metric-card">
              <div class="quality-icon freshness-icon">
                <font-awesome-icon :icon="['fas', 'calendar-check']" />
              </div>
              <div class="quality-score">30 days</div>
              <div class="quality-label">Average Update Cycle</div>
              <div class="quality-description">
                Regular content review and updates to reflect latest regulations
              </div>
            </div>

            <!-- Satisfaction Score -->
            <div class="quality-metric-card">
              <div class="quality-icon satisfaction-icon">
                <font-awesome-icon :icon="['fas', 'star']" />
              </div>
              <div class="quality-score">4.8/5</div>
              <div class="quality-label">User Satisfaction</div>
              <div class="quality-description">
                Based on user feedback and content usefulness ratings
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Decorative Elements -->
    <div
      class="absolute top-20 left-10 w-20 h-20 bg-white/10 rounded-full blur-xl"
    ></div>
    <div
      class="absolute bottom-20 right-10 w-32 h-32 bg-yellow-400/20 rounded-full blur-2xl"
    ></div>
    <div
      class="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-400/20 rounded-full blur-lg"
    ></div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'WikiStats',
  mounted(): void {
    this.startCounterAnimations()
  },
  methods: {
    startCounterAnimations(): void {
      // Counter animation for stats
      this.animateCounter('articlesCounter', 500, 2000)
      this.animateCounter('categoriesCounter', 15, 1000)
      this.animateCounter('updatesCounter', 147, 1500)
      this.animateCounter('contributorsCounter', 38, 1200)
      this.animateCounter('pageViewsCounter', 45200, 3000)
      this.animateCounter('searchesCounter', 12800, 2500)
      this.animateCounter('downloadsCounter', 8900, 2200)
    },
    animateCounter(refName: string, target: number, duration: number): void {
      const element = this.$refs[refName] as HTMLElement
      if (!element) return

      let current = 0
      const increment = target / (duration / 16) // 60fps

      const timer = setInterval(() => {
        current += increment
        if (current >= target) {
          element.textContent = target.toLocaleString()
          clearInterval(timer)
        } else {
          element.textContent = Math.floor(current).toLocaleString()
        }
      }, 16)
    },
  },
})
</script>

<style lang="postcss" scoped>
.wiki-stats-section {
  position: relative;
  overflow: hidden;
}

/* Stat Cards */
.stat-card {
  @apply bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 transition-all duration-300 hover:scale-105;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
}

.stat-card:hover {
  background: rgba(255, 255, 255, 0.15) !important;
}

.stat-icon-wrapper {
  @apply flex justify-center mb-4;
}

.stat-icon {
  @apply w-16 h-16 rounded-xl flex items-center justify-center text-white;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.articles-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.categories-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.updates-icon {
  background: linear-gradient(135deg, #059669, #047857) !important;
}

.contributors-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.stat-content {
  @apply text-center mb-4;
}

.stat-number {
  @apply text-4xl font-bold text-white mb-2;
}

.stat-label {
  @apply text-lg font-semibold text-white/90 mb-2;
}

.stat-description {
  @apply text-sm text-white/70 leading-relaxed;
}

.stat-trend {
  @apply flex items-center justify-center text-sm;
}

/* Usage Statistics */
.usage-stats-container {
  @apply space-y-8;
}

.usage-analytics-card,
.top-categories-card {
  @apply bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20;
}

.usage-title {
  @apply text-xl font-bold text-white mb-6 flex items-center;
}

.usage-metrics {
  @apply space-y-4;
}

.usage-metric {
  @apply flex items-center justify-between p-4 rounded-lg;
  background: rgba(255, 255, 255, 0.05);
}

.metric-header {
  @apply flex items-center space-x-3;
}

.metric-label {
  @apply text-white/90 font-medium;
}

.metric-value {
  @apply flex items-center space-x-2;
}

.metric-number {
  @apply text-2xl font-bold text-white;
}

.metric-trend {
  @apply text-sm font-medium;
}

/* Top Categories */
.categories-list {
  @apply space-y-4;
}

.category-item {
  @apply flex items-center justify-between p-4 rounded-lg;
  background: rgba(255, 255, 255, 0.05);
}

.category-info {
  @apply flex-1;
}

.category-name {
  @apply text-white font-semibold;
}

.category-count {
  @apply text-white/70 text-sm;
}

.category-progress {
  @apply flex items-center space-x-3;
}

.progress-bar {
  @apply w-24 h-2 rounded-full;
  background: rgba(255, 255, 255, 0.2);
}

.progress-fill {
  @apply h-full rounded-full;
  background: linear-gradient(135deg, #10b981, #059669) !important;
  animation: progressGrow 2s ease-out;
}

@keyframes progressGrow {
  from {
    width: 0;
  }
}

.progress-text {
  @apply text-white/80 text-sm font-medium;
}

/* Quality Metrics */
.quality-metric-card {
  @apply text-center;
}

.quality-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white mx-auto mb-4;
}

.accuracy-icon {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.freshness-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.satisfaction-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.quality-score {
  @apply text-3xl font-bold text-white mb-2;
}

.quality-label {
  @apply text-lg font-semibold text-white/90 mb-3;
}

.quality-description {
  @apply text-sm text-white/70 leading-relaxed;
}

/* Animation */
.stat-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.stat-card:nth-child(1) {
  animation-delay: 0.1s;
}
.stat-card:nth-child(2) {
  animation-delay: 0.2s;
}
.stat-card:nth-child(3) {
  animation-delay: 0.3s;
}
.stat-card:nth-child(4) {
  animation-delay: 0.4s;
}

.usage-analytics-card,
.top-categories-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.5s;
}

.quality-metric-card {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.quality-metric-card:nth-child(1) {
  animation-delay: 0.7s;
}
.quality-metric-card:nth-child(2) {
  animation-delay: 0.8s;
}
.quality-metric-card:nth-child(3) {
  animation-delay: 0.9s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media screen and (max-width: 768px) {
  .stat-card {
    @apply p-4;
  }

  .stat-icon {
    @apply w-12 h-12;
  }

  .stat-number {
    @apply text-3xl;
  }

  .usage-analytics-card,
  .top-categories-card {
    @apply p-4;
  }

  .usage-metric,
  .category-item {
    @apply flex-col space-y-2 items-start;
  }

  .category-progress {
    @apply w-full;
  }

  .progress-bar {
    @apply flex-1;
  }

  .quality-metric-card {
    @apply mb-8;
  }
}
</style>
