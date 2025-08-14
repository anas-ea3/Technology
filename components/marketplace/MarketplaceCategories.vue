<template>
  <section
    class="marketplace-categories py-20 bg-gradient-to-br from-white via-indigo-50 to-purple-50 relative overflow-hidden"
  >
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-30">
      <div class="categories-background">
        <div class="hexagon-pattern"></div>
        <div class="floating-icons">
          <div class="category-float float-1">🎯</div>
          <div class="category-float float-2">📊</div>
          <div class="category-float float-3">🚀</div>
          <div class="category-float float-4">💼</div>
          <div class="category-float float-5">⚡</div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-indigo-100 text-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'layer-group']"
              class="mr-2 text-purple-500"
            />
            <span class="font-medium">Solution Categories</span>
          </div>
        </div>

        <h2
          class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6"
        >
          Explore HR Solutions by
          <span
            class="text-gradient-safe bg-gradient-to-r from-purple-600 to-indigo-600 bg-clip-text text-transparent"
          >
            Category
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Discover comprehensive HR technology solutions across all key business
          areas. From recruitment to retirement, find the perfect tools for
          every stage of the employee lifecycle.
        </p>
      </div>

      <!-- Dynamic Stats Bar -->
      <div class="stats-bar glassmorphism mb-12">
        <div class="stats-container">
          <div class="stats-grid grid grid-cols-2 md:grid-cols-4 gap-4">
            <div class="stat-item">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'cubes']" />
              </div>
              <div class="stat-content">
                <div class="stat-number" ref="categoriesCounter">
                  {{ animatedStats.categories }}
                </div>
                <div class="stat-label">Categories</div>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'puzzle-piece']" />
              </div>
              <div class="stat-content">
                <div class="stat-number" ref="solutionsCounter">
                  {{ animatedStats.solutions }}+
                </div>
                <div class="stat-label">Solutions</div>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'fire']" />
              </div>
              <div class="stat-content">
                <div class="stat-number" ref="trendingCounter">
                  {{ animatedStats.trending }}
                </div>
                <div class="stat-label">Trending Now</div>
              </div>
            </div>
            <div class="stat-item">
              <div class="stat-icon">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <div class="stat-content">
                <div class="stat-number" ref="newCounter">
                  {{ animatedStats.newThisWeek }}+
                </div>
                <div class="stat-label">New This Week</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Categories Grid -->
      <div class="categories-grid">
        <!-- Main Categories -->
        <div
          class="main-categories grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12"
        >
          <div
            v-for="(category, index) in mainCategories"
            :key="category.id"
            class="category-card main-card group"
            @click="exploreCategory(category)"
            :style="{ animationDelay: `${index * 0.1}s` }"
          >
            <div class="card-background"></div>

            <div class="card-header">
              <div class="category-icon-wrapper">
                <div
                  class="category-icon"
                  :style="{ background: category.gradient }"
                >
                  <font-awesome-icon :icon="category.icon" />
                </div>
                <div
                  class="icon-glow"
                  :style="{ background: category.gradient }"
                ></div>
              </div>

              <div class="category-stats">
                <div class="solution-count">
                  {{ category.count }}+ Solutions
                </div>
                <div class="trending-badge" v-if="category.trending">
                  <font-awesome-icon :icon="['fas', 'fire']" />
                  Trending
                </div>
              </div>
            </div>

            <div class="card-content">
              <h3 class="category-title">{{ category.name }}</h3>
              <p class="category-description">{{ category.description }}</p>

              <div class="category-features">
                <div class="features-grid">
                  <div
                    v-for="feature in category.features"
                    :key="feature"
                    class="feature-tag"
                  >
                    {{ feature }}
                  </div>
                </div>
              </div>

              <div class="popular-solutions">
                <div class="solutions-label">Popular Solutions:</div>
                <div class="solutions-list">
                  <div
                    v-for="solution in category.popularSolutions"
                    :key="solution"
                    class="solution-chip"
                  >
                    {{ solution }}
                  </div>
                </div>
              </div>
            </div>

            <div class="card-footer">
              <button class="explore-btn">
                <span>Explore {{ category.name }}</span>
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="arrow-icon"
                />
              </button>

              <div class="category-metrics ml-2">
                <div class="metric">
                  <font-awesome-icon :icon="['fas', 'star']" />
                  {{ category.avgRating }}
                </div>
                <div class="metric">
                  <font-awesome-icon :icon="['fas', 'download']" />
                  {{ category.installations }}K
                </div>
              </div>
            </div>

            <!-- Hover Effects -->
            <div class="hover-overlay"></div>
            <div class="shine-effect"></div>
          </div>
        </div>

        <!-- Specialized Categories -->
        <div class="specialized-section mt-8">
          <div class="section-header text-center mb-8">
            <h3 class="text-2xl font-bold text-gray-800 mb-2">
              Specialized Solutions
            </h3>
            <p class="text-gray-600">
              Advanced and niche HR technology for specific needs
            </p>
          </div>

          <div
            class="specialized-grid grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4"
          >
            <div
              v-for="(category, index) in specializedCategories"
              :key="category.id"
              class="specialized-card"
              @click="exploreCategory(category)"
              :style="{ animationDelay: `${index * 0.05}s` }"
            >
              <div
                class="specialized-icon"
                :style="{ background: category.gradient }"
              >
                <font-awesome-icon :icon="category.icon" />
              </div>
              <div class="specialized-content">
                <div class="specialized-name">{{ category.name }}</div>
                <div class="specialized-count">{{ category.count }}</div>
              </div>
              <div class="specialized-badge" v-if="category.new">New</div>
            </div>
          </div>
        </div>

        <!-- Industry-Specific Categories -->
        <div class="industry-section mt-16">
          <div class="section-header text-center mb-8">
            <h3 class="text-2xl font-bold text-gray-800 mb-2">
              Industry-Specific Solutions
            </h3>
            <p class="text-gray-600">
              Tailored HR solutions for specific industries and sectors
            </p>
          </div>

          <div
            class="industry-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            <div
              v-for="(industry, index) in industryCategories"
              :key="industry.id"
              class="industry-card glassmorphism"
              @click="exploreIndustry(industry)"
              :style="{ animationDelay: `${index * 0.1}s` }"
            >
              <div class="industry-header">
                <div
                  class="industry-icon"
                  :style="{ background: industry.gradient }"
                >
                  <font-awesome-icon :icon="industry.icon" />
                </div>
                <div class="industry-info">
                  <div class="industry-name">{{ industry.name }}</div>
                  <div class="industry-count">
                    {{ industry.solutions }} Solutions
                  </div>
                </div>
              </div>

              <div class="industry-features">
                <div
                  v-for="feature in industry.keyFeatures"
                  :key="feature"
                  class="industry-feature"
                >
                  <font-awesome-icon :icon="['fas', 'check']" />
                  {{ feature }}
                </div>
              </div>

              <div class="industry-stats">
                <div class="stat">
                  <span class="stat-value">{{ industry.avgRating }}</span>
                  <span class="stat-label">Avg Rating</span>
                </div>
                <div class="stat">
                  <span class="stat-value">{{ industry.companies }}+</span>
                  <span class="stat-label">Companies</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Quick Access Toolbar -->
        <div class="quick-access-toolbar glassmorphism mt-12">
          <div class="toolbar-content">
            <div class="toolbar-header">
              <div class="header-info">
                <h4 class="toolbar-title">Quick Access</h4>
                <p class="toolbar-subtitle">Jump to specific solution types</p>
              </div>
              <div class="view-toggle">
                <button
                  class="toggle-btn"
                  :class="{ active: viewMode === 'grid' }"
                  @click="setViewMode('grid')"
                >
                  <font-awesome-icon :icon="['fas', 'th']" />
                </button>
                <button
                  class="toggle-btn"
                  :class="{ active: viewMode === 'list' }"
                  @click="setViewMode('list')"
                >
                  <font-awesome-icon :icon="['fas', 'list']" />
                </button>
              </div>
            </div>

            <div class="quick-filters">
              <button
                v-for="filter in quickFilters"
                :key="filter.id"
                class="quick-filter-btn"
                :class="{ active: activeQuickFilter === filter.id }"
                @click="applyQuickFilter(filter)"
              >
                <font-awesome-icon :icon="filter.icon" />
                {{ filter.name }}
                <span class="filter-count">({{ filter.count }})</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'MarketplaceCategories',
  data() {
    return {
      viewMode: 'grid' as 'grid' | 'list',
      activeQuickFilter: null as number | null,
      animatedStats: {
        categories: 0,
        solutions: 0,
        trending: 0,
        newThisWeek: 0,
      },

      targetStats: {
        categories: 28,
        solutions: 523,
        trending: 15,
        newThisWeek: 12,
      },

      mainCategories: [
        {
          id: 1,
          name: 'Recruitment & Talent Acquisition',
          description:
            'End-to-end recruitment solutions powered by AI and automation to find, attract, and hire the best talent.',
          icon: ['fas', 'user-plus'],
          gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          count: 94,
          trending: true,
          avgRating: 4.8,
          installations: 125,
          features: [
            'AI Screening',
            'Video Interviews',
            'Candidate Tracking',
            'Job Board Integration',
          ],
          popularSolutions: ['TalentFlow AI', 'RecruitBot Pro', 'HireGenius'],
        },
        {
          id: 2,
          name: 'Payroll & Compensation',
          description:
            'Automated payroll processing, benefits administration, and compensation management for global teams.',
          icon: ['fas', 'dollar-sign'],
          gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
          count: 76,
          trending: false,
          avgRating: 4.9,
          installations: 198,
          features: [
            'Global Payroll',
            'Tax Automation',
            'Benefits Admin',
            'Compliance',
          ],
          popularSolutions: ['PayrollPlus', 'GlobalPay Pro', 'CompensateNow'],
        },
        {
          id: 3,
          name: 'Performance Management',
          description:
            'Continuous performance tracking, goal setting, and 360-degree feedback systems for improved productivity.',
          icon: ['fas', 'chart-line'],
          gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
          count: 68,
          trending: true,
          avgRating: 4.7,
          installations: 89,
          features: [
            'Goal Tracking',
            '360 Reviews',
            'Real-time Feedback',
            'Analytics',
          ],
          popularSolutions: ['PerformancePro', 'GoalTracker', 'FeedbackLoop'],
        },
        {
          id: 4,
          name: 'Employee Engagement',
          description:
            'Pulse surveys, sentiment analysis, and engagement programs to build a thriving workplace culture.',
          icon: ['fas', 'heart'],
          gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
          count: 85,
          trending: true,
          avgRating: 4.6,
          installations: 156,
          features: [
            'Pulse Surveys',
            'Sentiment Analysis',
            'Action Plans',
            'Culture Analytics',
          ],
          popularSolutions: ['EngageMeter', 'CulturePulse', 'MoodTracker'],
        },
        {
          id: 5,
          name: 'Learning & Development',
          description:
            'Comprehensive training platforms, skill assessments, and career development tools for continuous growth.',
          icon: ['fas', 'graduation-cap'],
          gradient: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
          count: 91,
          trending: false,
          avgRating: 4.8,
          installations: 134,
          features: [
            'LMS Integration',
            'Skill Tracking',
            'Certifications',
            'Career Paths',
          ],
          popularSolutions: ['LearnFlow', 'SkillBuilder', 'CareerPath Pro'],
        },
        {
          id: 6,
          name: 'HR Analytics & Reporting',
          description:
            'Advanced analytics, predictive insights, and comprehensive reporting for data-driven HR decisions.',
          icon: ['fas', 'chart-bar'],
          gradient: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
          count: 57,
          trending: true,
          avgRating: 4.9,
          installations: 78,
          features: [
            'Predictive Analytics',
            'Custom Reports',
            'Dashboards',
            'AI Insights',
          ],
          popularSolutions: ['DataHR Pro', 'InsightEngine', 'AnalyticsHub'],
        },
      ],

      specializedCategories: [
        {
          id: 7,
          name: 'Time & Attendance',
          icon: ['fas', 'clock'],
          gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
          count: 42,
          new: false,
        },
        {
          id: 8,
          name: 'Benefits Admin',
          icon: ['fas', 'gift'],
          gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
          count: 38,
          new: false,
        },
        {
          id: 9,
          name: 'Compliance',
          icon: ['fas', 'shield-halved'],
          gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
          count: 29,
          new: true,
        },
        {
          id: 10,
          name: 'Onboarding',
          icon: ['fas', 'user-check'],
          gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
          count: 34,
          new: false,
        },
        {
          id: 11,
          name: 'Offboarding',
          icon: ['fas', 'user-minus'],
          gradient: 'linear-gradient(135deg, #a8edea, #fed6e3)',
          count: 18,
          new: true,
        },
        {
          id: 12,
          name: 'HRIS Systems',
          icon: ['fas', 'database'],
          gradient: 'linear-gradient(135deg, #ffecd2, #fcb69f)',
          count: 56,
          new: false,
        },
      ],

      industryCategories: [
        {
          id: 13,
          name: 'Healthcare',
          icon: ['fas', 'notes-medical'],
          gradient: 'linear-gradient(135deg, #667eea, #764ba2)',
          solutions: 89,
          avgRating: 4.7,
          companies: 245,
          keyFeatures: [
            'Compliance Tracking',
            'Shift Management',
            'Credential Verification',
          ],
        },
        {
          id: 14,
          name: 'Technology',
          icon: ['fas', 'laptop-code'],
          gradient: 'linear-gradient(135deg, #f093fb, #f5576c)',
          solutions: 156,
          avgRating: 4.8,
          companies: 892,
          keyFeatures: [
            'Remote Team Management',
            'Skill Assessment',
            'Innovation Tracking',
          ],
        },
        {
          id: 15,
          name: 'Manufacturing',
          icon: ['fas', 'industry'],
          gradient: 'linear-gradient(135deg, #4facfe, #00f2fe)',
          solutions: 67,
          avgRating: 4.6,
          companies: 178,
          keyFeatures: [
            'Safety Management',
            'Shift Scheduling',
            'Production Analytics',
          ],
        },
        {
          id: 16,
          name: 'Financial Services',
          icon: ['fas', 'chart-pie'],
          gradient: 'linear-gradient(135deg, #fa709a, #fee140)',
          solutions: 124,
          avgRating: 4.9,
          companies: 567,
          keyFeatures: [
            'Risk Management',
            'Regulatory Compliance',
            'Performance Incentives',
          ],
        },
      ],

      quickFilters: [
        { id: 1, name: 'AI-Powered', icon: ['fas', 'robot'], count: 156 },
        {
          id: 2,
          name: 'Mobile-First',
          icon: ['fas', 'mobile-alt'],
          count: 234,
        },
        { id: 3, name: 'Integration-Ready', icon: ['fas', 'plug'], count: 198 },
        { id: 4, name: 'Cloud-Based', icon: ['fas', 'cloud'], count: 387 },
        { id: 5, name: 'Real-time', icon: ['fas', 'bolt'], count: 145 },
      ],
    }
  },

  mounted() {
    this.animateStats()
    this.animateOnScroll()
  },

  methods: {
    animateStats() {
      const duration = 2000
      const steps = 60
      const interval = duration / steps

      let currentStep = 0

      const timer = setInterval(() => {
        currentStep++
        const progress = currentStep / steps

        this.animatedStats.categories = Math.floor(
          this.targetStats.categories * progress
        )
        this.animatedStats.solutions = Math.floor(
          this.targetStats.solutions * progress
        )
        this.animatedStats.trending = Math.floor(
          this.targetStats.trending * progress
        )
        this.animatedStats.newThisWeek = Math.floor(
          this.targetStats.newThisWeek * progress
        )

        if (currentStep >= steps) {
          clearInterval(timer)
          this.animatedStats = { ...this.targetStats }
        }
      }, interval)
    },

    animateOnScroll() {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate')
            }
          })
        },
        { threshold: 0.1 }
      )

      const animatedElements = document.querySelectorAll(
        '.category-card, .specialized-card, .industry-card'
      )
      animatedElements.forEach((element) => observer.observe(element))
    },

    exploreCategory(category: any) {
      console.log('Exploring category:', category)
      // Navigate to category-specific page or filter results
    },

    exploreIndustry(industry: any) {
      console.log('Exploring industry:', industry)
      // Navigate to industry-specific solutions
    },

    setViewMode(mode: 'grid' | 'list') {
      this.viewMode = mode
    },

    applyQuickFilter(filter: any) {
      this.activeQuickFilter =
        this.activeQuickFilter === filter.id ? null : filter.id
      console.log('Applied quick filter:', filter)
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for marketplace colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #7c3aed, #4f46e5);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #7c3aed; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #7c3aed !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #7c3aed !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #7c3aed !important;
  background: linear-gradient(135deg, #7c3aed, #4f46e5) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Background Pattern */
.categories-background {
  position: absolute;
  inset: 0;
}

.hexagon-pattern {
  background-image: radial-gradient(
      circle at 50% 50%,
      rgba(99, 102, 241, 0.1) 0%,
      transparent 70%
    ),
    radial-gradient(
      circle at 20% 20%,
      rgba(139, 92, 246, 0.08) 0%,
      transparent 70%
    ),
    radial-gradient(
      circle at 80% 80%,
      rgba(168, 85, 247, 0.06) 0%,
      transparent 70%
    );
  background-size: 400px 400px, 300px 300px, 500px 500px;
  background-position: 0 0, 100% 100%, 50% 50%;
  animation: hexagonMove 25s ease-in-out infinite;
}

@keyframes hexagonMove {
  0%,
  100% {
    transform: translate(0px, 0px) rotate(0deg);
  }
  33% {
    transform: translate(40px, -40px) rotate(1deg);
  }
  66% {
    transform: translate(-30px, 30px) rotate(-1deg);
  }
}

.floating-icons {
  position: absolute;
  inset: 0;
}

.category-float {
  position: absolute;
  font-size: 2rem;
  animation: iconFloat 8s ease-in-out infinite;
  opacity: 0.6;
}

.float-1 {
  top: 15%;
  left: 10%;
  animation-delay: 0s;
}

.float-2 {
  top: 25%;
  right: 15%;
  animation-delay: 1.5s;
}

.float-3 {
  bottom: 30%;
  left: 20%;
  animation-delay: 3s;
}

.float-4 {
  bottom: 20%;
  right: 25%;
  animation-delay: 4.5s;
}

.float-5 {
  top: 60%;
  left: 60%;
  animation-delay: 6s;
}

@keyframes iconFloat {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  50% {
    transform: translateY(-30px) rotate(10deg);
  }
}

/* Glassmorphism */
.glassmorphism {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

/* Stats Bar */
.stats-bar {
  border-radius: 2rem;
  padding: 1.5rem;
  margin-bottom: 3rem;
  animation: fadeInUp 0.8s ease-out;
}

.stats-container {
  max-width: 800px;
  margin: 0 auto;
}

.stat-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-align: left;
}

.stat-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.stat-number {
  font-size: 1.75rem;
  font-weight: bold;
  color: #374151;
  font-family: 'JetBrains Mono', monospace;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.875rem;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Main Categories */
.main-categories {
  max-width: 1200px;
  margin: 0 auto;
}

.category-card {
  background: white;
  border-radius: 2rem;
  padding: 2rem;
  position: relative;
  overflow: hidden;
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  cursor: pointer;
  border: 1px solid #e5e7eb;
  opacity: 0;
  transform: translateY(50px);
  animation: cardFadeIn 0.8s ease-out forwards;
}

@keyframes cardFadeIn {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.category-card:hover {
  transform: translateY(-12px) scale(1.02);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  border-color: rgba(99, 102, 241, 0.3);
}

.card-background {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.1),
    rgba(255, 255, 255, 0.05)
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.category-card:hover .card-background {
  opacity: 1;
}

/* Card Header */
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1.5rem;
}

.category-icon-wrapper {
  position: relative;
}

.category-icon {
  width: 60px;
  height: 60px;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  position: relative;
  z-index: 10;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.icon-glow {
  position: absolute;
  inset: -10px;
  border-radius: 1.5rem;
  opacity: 0;
  filter: blur(15px);
  transition: opacity 0.3s ease;
}

.category-card:hover .icon-glow {
  opacity: 0.3;
}

.category-stats {
  text-align: right;
}

.solution-count {
  font-size: 0.875rem;
  font-weight: 600;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.trending-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.25rem;
  background: #ef4444;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 600;
  animation: pulse 2s infinite;
}

/* Card Content */
.category-title {
  font-size: 1.5rem;
  font-weight: bold;
  color: #374151;
  margin-bottom: 1rem;
  line-height: 1.3;
}

.category-description {
  color: #6b7280;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.category-features {
  margin-bottom: 1.5rem;
}

.features-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.feature-tag {
  background: #f3f4f6;
  color: #6b7280;
  padding: 0.375rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 500;
  transition: all 0.3s ease;
}

.category-card:hover .feature-tag {
  background: rgba(99, 102, 241, 0.1);
  color: #6366f1;
}

.popular-solutions {
  margin-bottom: 1.5rem;
}

.solutions-label {
  font-size: 0.875rem;
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
}

.solutions-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.solution-chip {
  background: #e0e7ff;
  color: #6366f1;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.75rem;
  font-weight: 500;
}

/* Card Footer */
.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 1rem;
  border-top: 1px solid #f3f4f6;
}

.explore-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, #6366f1, #8b5cf6);
  color: white;
  padding: 0.75rem 1.5rem;
  border-radius: 2rem;
  font-weight: 600;
  font-size: 0.875rem;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
}

.explore-btn:hover {
  background: linear-gradient(135deg, #5b5af5, #7c3aed);
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.4);
}

.arrow-icon {
  transition: transform 0.3s ease;
}

.explore-btn:hover .arrow-icon {
  transform: translateX(4px);
}

.category-metrics {
  display: flex;
  gap: 1rem;
}

.metric {
  display: flex;
  align-items: center;
  gap: 0.25rem;
  font-size: 0.875rem;
  color: #6b7280;
  font-weight: 500;
}

/* Hover Effects */
.hover-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.05),
    rgba(139, 92, 246, 0.05)
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.category-card:hover .hover-overlay {
  opacity: 1;
}

.shine-effect {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(
    90deg,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
  transition: left 0.6s ease;
}

.category-card:hover .shine-effect {
  left: 100%;
}

/* Specialized Categories */
.specialized-section {
  margin-bottom: 3rem;
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.specialized-grid {
  max-width: 900px;
  margin: 0 auto;
}

.specialized-card {
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 1rem;
  padding: 1.5rem;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  position: relative;
  opacity: 0;
  transform: translateY(30px);
  animation: cardFadeIn 0.6s ease-out forwards;
}

.specialized-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 15px 30px rgba(0, 0, 0, 0.1);
  border-color: rgba(99, 102, 241, 0.3);
}

.specialized-icon {
  width: 50px;
  height: 50px;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
  margin: 0 auto 1rem;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.specialized-name {
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.5rem;
}

.specialized-count {
  font-size: 0.875rem;
  color: #6b7280;
}

.specialized-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: #10b981;
  color: white;
  padding: 0.25rem 0.5rem;
  border-radius: 0.5rem;
  font-size: 0.625rem;
  font-weight: 600;
}

/* Industry Categories */
.industry-section {
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

.industry-grid {
  max-width: 1000px;
  margin: 0 auto;
}

.industry-card {
  border-radius: 1.5rem;
  padding: 1.5rem;
  cursor: pointer;
  transition: all 0.5s ease;
  border: 1px solid rgba(255, 255, 255, 0.3);
  opacity: 0;
  transform: translateY(30px);
  animation: cardFadeIn 0.8s ease-out forwards;
}

.industry-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.industry-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1rem;
}

.industry-icon {
  width: 50px;
  height: 50px;
  border-radius: 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.industry-name {
  font-weight: 600;
  color: #374151;
  margin-bottom: 0.25rem;
}

.industry-count {
  font-size: 0.875rem;
  color: #6b7280;
}

.industry-features {
  margin-bottom: 1rem;
}

.industry-feature {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.875rem;
  color: #6b7280;
  margin-bottom: 0.5rem;
}

.industry-feature svg {
  color: #10b981;
  font-size: 0.75rem;
}

.industry-stats {
  display: flex;
  justify-content: space-between;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.3);
}

.stat {
  text-align: center;
}

.stat-value {
  display: block;
  font-weight: bold;
  color: #374151;
  margin-bottom: 0.25rem;
}

.stat-label {
  font-size: 0.75rem;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

/* Quick Access Toolbar */
.quick-access-toolbar {
  border-radius: 1.5rem;
  padding: 1.5rem;
  animation: fadeInUp 0.8s ease-out 0.8s both;
}

.toolbar-content {
  max-width: 1000px;
  margin: 0 auto;
}

.toolbar-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.toolbar-title {
  font-size: 1.25rem;
  font-weight: bold;
  color: #374151;
  margin-bottom: 0.25rem;
}

.toolbar-subtitle {
  font-size: 0.875rem;
  color: #6b7280;
}

.view-toggle {
  display: flex;
  gap: 0.5rem;
}

.toggle-btn {
  width: 40px;
  height: 40px;
  border-radius: 0.5rem;
  background: #f3f4f6;
  border: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #6b7280;
}

.toggle-btn.active,
.toggle-btn:hover {
  background: #6366f1;
  color: white;
  border-color: #6366f1;
}

.quick-filters {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
}

.quick-filter-btn {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: white;
  border: 1px solid #e5e7eb;
  border-radius: 2rem;
  padding: 0.75rem 1rem;
  font-weight: 500;
  color: #374151;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: 0.875rem;
}

.quick-filter-btn:hover,
.quick-filter-btn.active {
  background: #6366f1;
  color: white;
  border-color: #6366f1;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(99, 102, 241, 0.3);
}

.filter-count {
  font-size: 0.75rem;
  opacity: 0.8;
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

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.7;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .main-categories {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  .specialized-grid {
    grid-template-columns: repeat(3, 1fr);
  }

  .industry-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .stats-bar .stats-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media screen and (max-width: 768px) {
  .main-categories {
    grid-template-columns: 1fr;
  }

  .specialized-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .industry-grid {
    grid-template-columns: 1fr;
  }

  .stats-bar .stats-grid {
    grid-template-columns: 1fr;
    gap: 1rem;
  }

  .category-card {
    padding: 1.5rem;
  }

  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .category-stats {
    text-align: left;
  }

  .card-footer {
    flex-direction: column;
    gap: 1rem;
    align-items: stretch;
  }

  .category-metrics {
    justify-content: center;
  }

  .toolbar-header {
    flex-direction: column;
    gap: 1rem;
    align-items: flex-start;
  }

  .quick-filters {
    justify-content: center;
  }

  .quick-filter-btn {
    flex: 1;
    min-width: 120px;
    justify-content: center;
  }
}
</style>
