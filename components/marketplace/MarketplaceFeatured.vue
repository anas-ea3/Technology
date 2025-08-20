<template>
  <section class="marketplace-featured">
    <div class="featured-container">
      <!-- Section Header with Auto-Generated Content -->
      <div class="featured-header">
        <div class="header-content">
          <div class="trending-badge">
            <svg class="trending-icon" viewBox="0 0 24 24" fill="currentColor">
              <path
                d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"
              />
            </svg>
            <span>{{ trendingLabel }}</span>
          </div>

          <h2 class="featured-title">
            {{ dynamicTitle }}
            <span class="title-highlight">{{ highlightText }}</span>
          </h2>

          <p class="featured-description">
            {{ dynamicDescription }}
          </p>

          <div class="stats-preview">
            <div
              class="stat-item"
              v-for="stat in featuredStats"
              :key="stat.label"
            >
              <span class="stat-number">{{ stat.value }}</span>
              <span class="stat-label">{{ stat.label }}</span>
            </div>
          </div>
        </div>

        <!-- Floating Elements -->
        <div class="floating-elements">
          <div
            class="floating-card"
            v-for="(card, index) in floatingCards"
            :key="index"
            :style="{ animationDelay: `${index * 0.5}s` }"
          >
            <div class="card-icon">
              <component :is="card.icon" />
            </div>
            <span class="card-text">{{ card.text }}</span>
          </div>
        </div>
      </div>

      <!-- Interactive Carousel -->
      <div class="carousel-section">
        <!-- Carousel Controls -->
        <div class="carousel-controls">
          <div class="view-toggles">
            <button
              v-for="view in viewModes"
              :key="view.mode"
              @click="setViewMode(view.mode)"
              :class="[
                'view-toggle',
                { active: currentViewMode === view.mode },
              ]"
            >
              <component :is="view.icon" />
              <span>{{ view.label }}</span>
            </button>
          </div>

          <div class="navigation-controls">
            <button
              @click="previousSlide"
              class="nav-btn"
              :disabled="!canNavigate"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
              </svg>
            </button>

            <div class="slide-indicators">
              <span class="current-slide">{{ currentSlide + 1 }}</span>
              <span class="slide-separator">/</span>
              <span class="total-slides">{{ totalSlides }}</span>
            </div>

            <button @click="nextSlide" class="nav-btn" :disabled="!canNavigate">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M8.59 16.59L10 18l6-6-6-6-1.41 1.41L13.17 12z" />
              </svg>
            </button>
          </div>

          <div class="carousel-actions">
            <button @click="toggleAutoPlay" class="action-btn">
              <svg v-if="isAutoPlaying" viewBox="0 0 24 24" fill="currentColor">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="currentColor">
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>

            <button @click="shuffleSolutions" class="action-btn">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path
                  d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z"
                />
              </svg>
            </button>
          </div>
        </div>

        <!-- Featured Solutions Carousel -->
        <div class="carousel-container" ref="carouselContainer">
          <div
            class="carousel-track"
            :style="{ transform: `translateX(-${currentSlide * slideWidth}%)` }"
            @touchstart="handleTouchStart"
            @touchmove="handleTouchMove"
            @touchend="handleTouchEnd"
          >
            <div
              v-for="(solution, index) in currentSolutions"
              :key="solution.id"
              :class="[
                'solution-card',
                {
                  active: index === currentSlide,
                  next: index === currentSlide + 1,
                  prev: index === currentSlide - 1,
                },
              ]"
            >
              <!-- Solution Card Content -->
              <div class="card-header">
                <div
                  class="solution-badge"
                  :class="solution.category.toLowerCase()"
                >
                  <span class="badge-text">{{ solution.category }}</span>
                  <div class="badge-glow"></div>
                </div>

                <div class="solution-rating">
                  <div class="stars">
                    <span
                      v-for="star in 5"
                      :key="star"
                      :class="['star', { filled: star <= solution.rating }]"
                    >
                      ★
                    </span>
                  </div>
                  <span class="rating-score">{{ solution.rating }}/5</span>
                </div>
              </div>

              <div class="card-visual">
                <div
                  class="solution-preview"
                  :style="{ background: solution.gradient }"
                >
                  <div class="preview-elements">
                    <div
                      v-for="element in solution.previewElements"
                      :key="element.type"
                      :class="['preview-element', element.type]"
                      :style="element.style"
                    ></div>
                  </div>

                  <div class="solution-logo">
                    <div
                      class="logo-placeholder"
                      :style="{ backgroundColor: solution.primaryColor }"
                    >
                      {{ solution.name.substring(0, 2) }}
                    </div>
                  </div>
                </div>

                <div class="solution-metrics">
                  <div
                    class="metric"
                    v-for="metric in solution.metrics"
                    :key="metric.label"
                  >
                    <span class="metric-value">{{ metric.value }}</span>
                    <span class="metric-label">{{ metric.label }}</span>
                  </div>
                </div>
              </div>

              <div class="card-content">
                <h3 class="solution-name">{{ solution.name }}</h3>
                <p class="solution-description">{{ solution.description }}</p>

                <div class="solution-features">
                  <div class="feature-tags">
                    <span
                      v-for="feature in solution.keyFeatures.slice(0, 3)"
                      :key="feature"
                      class="feature-tag"
                    >
                      {{ feature }}
                    </span>
                  </div>
                </div>

                <div class="solution-pricing">
                  <div class="price-info">
                    <span class="price">{{ solution.pricing.display }}</span>
                    <span class="price-period">{{
                      solution.pricing.period
                    }}</span>
                  </div>

                  <div class="integration-info">
                    <svg
                      class="integration-icon"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path
                        d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"
                      />
                    </svg>
                    <span>{{ solution.integrationCount }}+ integrations</span>
                  </div>
                </div>
              </div>

              <div class="card-actions">
                <button
                  @click="viewSolutionDetails(solution)"
                  class="primary-btn"
                >
                  <span>Explore Solution</span>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"
                    />
                  </svg>
                </button>

                <button @click="startFreeTrial(solution)" class="secondary-btn">
                  <span>Start Free Trial</span>
                </button>

                <button
                  @click="toggleFavorite(solution)"
                  :class="['favorite-btn', { favorited: solution.isFavorited }]"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path
                      d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          <!-- Carousel Progress -->
          <div class="carousel-progress">
            <div class="progress-bar">
              <div
                class="progress-fill"
                :style="{
                  width: `${((currentSlide + 1) / totalSlides) * 100}%`,
                }"
              ></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface Solution {
  id: string
  name: string
  category: string
  rating: number
  description: string
  gradient: string
  primaryColor: string
  keyFeatures: string[]
  pricing: {
    display: string
    period: string
    value: number
  }
  integrationCount: number
  metrics: Array<{ label: string; value: string }>
  previewElements: Array<{ type: string; style: any }>
  isFavorited: boolean
}

// Auto-generate dynamic solutions data
const generateFeaturedSolutions = (): Solution[] => {
  const categories = [
    'AI & Automation',
    'Analytics',
    'Engagement',
    'Performance',
    'Learning',
    'Recruitment',
    'Compliance',
    'Benefits',
  ]
  const solutionNames = [
    'SmartRecruit AI',
    'EngageFlow',
    'TalentAnalytics Pro',
    'PerformanceMax',
    'LearningSuite',
    'ComplianceGuard',
    'BenefitsHub',
    'WorkforceInsights',
    'SkillBuilder',
    'TeamSync',
    'CareerPath',
    'WellnessTracker',
  ]

  const descriptions = [
    'Transform your recruitment process with AI-powered candidate matching and automated workflows.',
    'Boost employee engagement through real-time feedback loops and recognition programs.',
    'Gain deep insights into your workforce with advanced analytics and predictive modeling.',
    'Streamline performance management with goal tracking and continuous feedback systems.',
    'Accelerate employee development with personalized learning paths and skill assessments.',
    'Ensure regulatory compliance with automated tracking and reporting capabilities.',
    'Simplify benefits administration with self-service portals and automated enrollment.',
    'Make data-driven HR decisions with comprehensive workforce analytics dashboards.',
  ]

  return Array.from({ length: 12 }, (_, index) => ({
    id: `solution-${index + 1}`,
    name: solutionNames[index % solutionNames.length],
    category: categories[index % categories.length],
    rating: Math.floor(Math.random() * 2) + 4, // 4-5 stars
    description: descriptions[index % descriptions.length],
    gradient: `linear-gradient(135deg, hsl(${
      (index * 30) % 360
    }, 70%, 60%) 0%, hsl(${(index * 30 + 60) % 360}, 70%, 70%) 100%)`,
    primaryColor: `hsl(${(index * 30) % 360}, 70%, 60%)`,
    keyFeatures: [
      'Real-time Analytics',
      'AI-Powered Insights',
      'Mobile App',
      'API Integration',
      '24/7 Support',
    ].slice(0, Math.floor(Math.random() * 3) + 3),
    pricing: {
      display: index % 4 === 0 ? 'Free' : `$${(index + 1) * 29}/month`,
      period: index % 4 === 0 ? '' : 'per user',
      value: index % 4 === 0 ? 0 : (index + 1) * 29,
    },
    integrationCount: Math.floor(Math.random() * 50) + 20,
    metrics: [
      { label: 'Users', value: `${Math.floor(Math.random() * 50) + 10}k` },
      {
        label: 'Satisfaction',
        value: `${Math.floor(Math.random() * 20) + 80}%`,
      },
      { label: 'ROI', value: `${Math.floor(Math.random() * 200) + 100}%` },
    ],
    previewElements: [
      {
        type: 'chart',
        style: { top: '20%', left: '10%', width: '30px', height: '20px' },
      },
      {
        type: 'bar',
        style: { top: '50%', right: '15%', width: '25px', height: '15px' },
      },
      {
        type: 'dot',
        style: { bottom: '30%', left: '20%', width: '8px', height: '8px' },
      },
    ],
    isFavorited: Math.random() > 0.7,
  }))
}

export default Vue.extend({
  name: 'MarketplaceFeatured',
  data() {
    const currentHour = new Date().getHours()
    const isBusinessHours = currentHour >= 9 && currentHour <= 17

    return {
      // Dynamic content generation
      trendingLabel: isBusinessHours ? 'Hot This Week' : 'Most Popular',
      dynamicTitle: isBusinessHours
        ? 'Trending Solutions'
        : 'Featured Solutions',
      highlightText: new Date().getFullYear().toString(),
      dynamicDescription: `Discover the ${
        isBusinessHours ? 'most adopted' : 'highest-rated'
      } HR solutions chosen by ${
        Math.floor(Math.random() * 500) + 1000
      }+ companies worldwide.`,

      // Featured statistics
      featuredStats: [
        { label: 'Active Solutions', value: '150+' },
        { label: 'Avg Rating', value: '4.8★' },
        { label: 'Success Rate', value: '94%' },
      ],

      // Floating elements
      floatingCards: [
        { icon: 'TrendingUpIcon', text: '+25% efficiency' },
        { icon: 'user', text: '50K+ users' },
        { icon: 'AwardIcon', text: 'Top rated' },
      ],

      // Carousel state
      allSolutions: generateFeaturedSolutions(),
      currentSolutions: [] as Solution[],
      currentSlide: 0,
      slideWidth: 100,
      isAutoPlaying: true,
      autoPlayInterval: null as ReturnType<typeof setInterval> | null,
      canNavigate: true,

      // View modes
      viewModes: [
        { mode: 'grid', label: 'Grid', icon: 'GridIcon' },
        { mode: 'list', label: 'List', icon: 'ListIcon' },
        { mode: 'compact', label: 'Compact', icon: 'CompactIcon' },
      ],
      currentViewMode: 'grid',

      // Filtering
      selectedCategory: '' as string,
      selectedPricing: '' as string,
      selectedRating: '' as string,

      // Touch handling for mobile
      touchStartX: 0,
      touchEndX: 0,

      // Animation states
      isTransitioning: false,
    }
  },
  computed: {
    totalSlides(): number {
      return this.currentSolutions.length
    },

    availableCategories(): string[] {
      return [...new Set(this.allSolutions.map((s: Solution) => s.category))]
    },

    hasActiveFilters(): boolean {
      return !!(
        this.selectedCategory ||
        this.selectedPricing ||
        this.selectedRating
      )
    },

    filteredCount(): number {
      return this.currentSolutions.length
    },
  },

  mounted() {
    this.initializeCarousel()
    this.startAutoPlay()
    this.setupKeyboardNavigation()
  },

  beforeDestroy() {
    this.stopAutoPlay()
    this.removeKeyboardNavigation()
  },

  methods: {
    // Carousel initialization
    initializeCarousel() {
      this.currentSolutions = [...this.allSolutions]
      this.updateSlideWidth()
      window.addEventListener('resize', this.updateSlideWidth)
    },

    updateSlideWidth() {
      const container = this.$refs.carouselContainer as HTMLElement
      if (container) {
        const containerWidth = container.offsetWidth
        this.slideWidth =
          containerWidth > 768 ? 33.333 : containerWidth > 480 ? 50 : 100
      }
    },

    // Navigation methods
    nextSlide() {
      if (!this.canNavigate || this.isTransitioning) return

      this.isTransitioning = true
      this.currentSlide = (this.currentSlide + 1) % this.totalSlides

      setTimeout(() => {
        this.isTransitioning = false
      }, 300)
    },

    previousSlide() {
      if (!this.canNavigate || this.isTransitioning) return

      this.isTransitioning = true
      this.currentSlide =
        this.currentSlide === 0 ? this.totalSlides - 1 : this.currentSlide - 1

      setTimeout(() => {
        this.isTransitioning = false
      }, 300)
    },

    goToSlide(index: number) {
      if (index >= 0 && index < this.totalSlides && !this.isTransitioning) {
        this.isTransitioning = true
        this.currentSlide = index

        setTimeout(() => {
          this.isTransitioning = false
        }, 300)
      }
    },

    // Auto-play functionality
    startAutoPlay() {
      if (this.isAutoPlaying) {
        this.autoPlayInterval = setInterval(() => {
          this.nextSlide()
        }, 5000)
      }
    },

    stopAutoPlay() {
      if (this.autoPlayInterval) {
        clearInterval(this.autoPlayInterval)
        this.autoPlayInterval = null
      }
    },

    toggleAutoPlay() {
      this.isAutoPlaying = !this.isAutoPlaying
      if (this.isAutoPlaying) {
        this.startAutoPlay()
      } else {
        this.stopAutoPlay()
      }
    },

    // Touch handling for mobile
    handleTouchStart(event: TouchEvent) {
      this.touchStartX = event.touches[0].clientX
    },

    handleTouchMove(event: TouchEvent) {
      event.preventDefault()
    },

    handleTouchEnd(event: TouchEvent) {
      this.touchEndX = event.changedTouches[0].clientX
      this.handleSwipe()
    },

    handleSwipe() {
      const swipeThreshold = 50
      const diff = this.touchStartX - this.touchEndX

      if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
          this.nextSlide()
        } else {
          this.previousSlide()
        }
      }
    },

    // View mode management
    setViewMode(mode: string) {
      this.currentViewMode = mode
      this.updateSlideWidth()
    },

    // Filtering functionality
    filterSolutions() {
      let filtered = [...this.allSolutions]

      if (this.selectedCategory) {
        filtered = filtered.filter((s) => s.category === this.selectedCategory)
      }

      if (this.selectedPricing) {
        filtered = filtered.filter((s) => {
          if (this.selectedPricing === 'free') return s.pricing.value === 0
          if (this.selectedPricing === 'premium')
            return s.pricing.value > 0 && s.pricing.value < 100
          if (this.selectedPricing === 'enterprise')
            return s.pricing.value >= 100
          return true
        })
      }

      if (this.selectedRating) {
        const minRating = parseInt(this.selectedRating)
        filtered = filtered.filter((s) => s.rating >= minRating)
      }

      this.currentSolutions = filtered
      this.currentSlide = 0
    },

    clearFilters() {
      this.selectedCategory = ''
      this.selectedPricing = ''
      this.selectedRating = ''
      this.filterSolutions()
    },

    // Solution actions
    viewSolutionDetails(solution: Solution) {
      // Simulate navigation to solution details
      console.log('Viewing solution:', solution.name)
      this.$emit('view-solution', solution)
    },

    startFreeTrial(solution: Solution) {
      // Simulate starting free trial
      console.log('Starting free trial for:', solution.name)
      this.$emit('start-trial', solution)
    },

    toggleFavorite(solution: Solution) {
      solution.isFavorited = !solution.isFavorited
      this.$emit('toggle-favorite', solution)
    },

    shuffleSolutions() {
      this.currentSolutions = this.currentSolutions.sort(
        () => Math.random() - 0.5
      )
      this.currentSlide = 0
    },

    // Keyboard navigation
    setupKeyboardNavigation() {
      document.addEventListener('keydown', this.handleKeydown)
    },

    removeKeyboardNavigation() {
      document.removeEventListener('keydown', this.handleKeydown)
    },

    handleKeydown(event: KeyboardEvent) {
      if (event.target !== document.body) return

      switch (event.key) {
        case 'ArrowLeft':
          event.preventDefault()
          this.previousSlide()
          break
        case 'ArrowRight':
          event.preventDefault()
          this.nextSlide()
          break
        case ' ':
          event.preventDefault()
          this.toggleAutoPlay()
          break
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
.marketplace-featured {
  @apply py-20 bg-gradient-to-br from-indigo-50 via-white to-purple-50;
  position: relative;
  overflow: hidden;
}

.marketplace-featured::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -30%;
  width: 150%;
  height: 200%;
  background: radial-gradient(
    circle,
    rgba(99, 102, 241, 0.1) 0%,
    transparent 70%
  );
  animation: float 20s ease-in-out infinite;
}

.featured-container {
  @apply max-w-7xl mx-auto px-4;
  position: relative;
  z-index: 1;
}

/* Header Section */
.featured-header {
  @apply text-center mb-16 relative;
}

.header-content {
  @apply relative z-10;
}

.trending-badge {
  @apply inline-flex items-center gap-2 px-4 py-2 mb-6;
  background: linear-gradient(
    135deg,
    rgba(99, 102, 241, 0.1) 0%,
    rgba(139, 92, 246, 0.1) 100%
  );
  border: 1px solid rgba(99, 102, 241, 0.2);
  border-radius: 2rem;
  backdrop-filter: blur(10px);
  color: #6366f1;
  font-weight: 600;
  font-size: 0.875rem;
  animation: pulse 2s ease-in-out infinite;
}

.trending-icon {
  @apply w-4 h-4;
}

.featured-title {
  @apply text-4xl lg:text-6xl font-bold mb-6;
  background: linear-gradient(135deg, #1e293b 0%, #6366f1 50%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
}

.title-highlight {
  @apply block;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 3s ease-in-out infinite;
}

.featured-description {
  @apply text-lg text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed;
}

.stats-preview {
  @apply flex justify-center gap-8 mb-8;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply block text-2xl font-bold text-indigo-600;
}

.stat-label {
  @apply text-sm text-gray-500 font-medium;
}

/* Floating Elements */
.floating-elements {
  @apply absolute inset-0 pointer-events-none;
}

.floating-card {
  @apply absolute flex items-center gap-2 px-3 py-2 text-sm font-medium;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 1rem;
  backdrop-filter: blur(10px);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  animation: float 6s ease-in-out infinite;
}

.floating-card:nth-child(1) {
  top: 20%;
  left: 10%;
  color: #10b981;
}

.floating-card:nth-child(2) {
  top: 30%;
  right: 15%;
  color: #6366f1;
  animation-delay: 2s;
}

.floating-card:nth-child(3) {
  bottom: 40%;
  left: 20%;
  color: #f59e0b;
  animation-delay: 4s;
}

.card-icon {
  @apply w-4 h-4;
}

/* Carousel Section */
.carousel-section {
  @apply space-y-8;
}

.carousel-controls {
  @apply flex flex-col lg:flex-row justify-between items-center gap-6 mb-8;
}

.view-toggles {
  @apply flex gap-2;
}

.view-toggle {
  @apply flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: #6b7280;
}

.view-toggle.active {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  border-color: transparent;
  color: white;
  transform: scale(1.05);
}

.view-toggle:hover:not(.active) {
  background: rgba(255, 255, 255, 0.8);
  transform: translateY(-2px);
}

.navigation-controls {
  @apply flex items-center gap-4;
}

.nav-btn {
  @apply w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(99, 102, 241, 0.2);
  color: #6366f1;
}

.nav-btn:hover:not(:disabled) {
  background: #6366f1;
  color: white;
  transform: scale(1.1);
}

.nav-btn:disabled {
  @apply opacity-50 cursor-not-allowed;
}

.nav-btn svg {
  @apply w-6 h-6;
}

.slide-indicators {
  @apply flex items-center gap-2 text-lg font-medium;
}

.current-slide {
  @apply text-indigo-600 font-bold;
}

.slide-separator {
  @apply text-gray-400;
}

.total-slides {
  @apply text-gray-600;
}

.carousel-actions {
  @apply flex gap-2;
}

.action-btn {
  @apply w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(99, 102, 241, 0.2);
  color: #6366f1;
}

.action-btn:hover {
  background: #6366f1;
  color: white;
  transform: scale(1.1);
}

.action-btn svg {
  @apply w-5 h-5;
}

/* Carousel Container */
.carousel-container {
  @apply relative overflow-hidden rounded-2xl;
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
}

.carousel-track {
  @apply flex transition-transform duration-500 ease-out;
  touch-action: pan-y;
}

.solution-card {
  @apply flex-none w-full lg:w-1/3 p-6;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
}

.solution-card.active {
  transform: scale(1.05);
  z-index: 2;
}

.solution-card.next,
.solution-card.prev {
  transform: scale(0.95);
  opacity: 0.7;
}

/* Solution Card Content */
.card-header {
  @apply flex justify-between items-center mb-4;
}

.solution-badge {
  @apply relative px-3 py-1 text-xs font-bold rounded-full;
  color: white;
  overflow: hidden;
}

.solution-badge.ai {
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
}
.solution-badge.analytics {
  background: linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%);
}
.solution-badge.engagement {
  background: linear-gradient(135deg, #10b981 0%, #059669 100%);
}
.solution-badge.performance {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
}
.solution-badge.learning {
  background: linear-gradient(135deg, #8b5cf6 0%, #a855f7 100%);
}
.solution-badge.recruitment {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
}
.solution-badge.compliance {
  background: linear-gradient(135deg, #6b7280 0%, #4b5563 100%);
}
.solution-badge.benefits {
  background: linear-gradient(135deg, #14b8a6 0%, #0d9488 100%);
}

.badge-glow {
  @apply absolute inset-0 opacity-0;
  background: rgba(255, 255, 255, 0.3);
  animation: glow 2s ease-in-out infinite;
}

.solution-rating {
  @apply flex items-center gap-2;
}

.stars {
  @apply flex gap-1;
}

.star {
  @apply text-yellow-400;
  transition: color 0.2s;
}

.star.filled {
  color: #fbbf24;
}

.rating-score {
  @apply text-sm text-gray-600 font-medium;
}

.card-visual {
  @apply mb-6;
}

.solution-preview {
  @apply relative rounded-xl p-6 mb-4 overflow-hidden;
  height: 120px;
  background-size: cover;
  background-position: center;
}

.preview-elements {
  @apply absolute inset-0;
}

.preview-element {
  @apply absolute rounded opacity-70;
  background: rgba(255, 255, 255, 0.3);
  animation: pulse 2s ease-in-out infinite;
}

.preview-element.chart {
  border-radius: 4px;
}

.preview-element.bar {
  border-radius: 2px;
  animation-delay: 0.5s;
}

.preview-element.dot {
  border-radius: 50%;
  animation-delay: 1s;
}

.solution-logo {
  @apply absolute bottom-4 right-4;
}

.logo-placeholder {
  @apply w-12 h-12 rounded-lg flex items-center justify-center text-white font-bold text-lg;
}

.solution-metrics {
  @apply flex justify-between gap-4;
}

.metric {
  @apply text-center flex-1 py-3 rounded-lg;
  background: rgba(255, 255, 255, 0.7);
  border: 1px solid rgba(255, 255, 255, 0.5);
}

.metric-value {
  @apply block text-lg font-bold text-gray-900;
}

.metric-label {
  @apply text-xs text-gray-600 font-medium;
}

.card-content {
  @apply mb-6;
}

.solution-name {
  @apply text-xl font-bold text-gray-900 mb-2;
}

.solution-description {
  @apply text-gray-600 mb-4 leading-relaxed;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.solution-features {
  @apply mb-4;
}

.feature-tags {
  @apply flex flex-wrap gap-2;
}

.feature-tag {
  @apply px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md font-medium;
}

.solution-pricing {
  @apply flex justify-between items-center;
}

.price-info {
  @apply flex items-baseline gap-2;
}

.price {
  @apply text-2xl font-bold text-indigo-600;
}

.price-period {
  @apply text-sm text-gray-500;
}

.integration-info {
  @apply flex items-center gap-1 text-sm text-gray-600;
}

.integration-icon {
  @apply w-4 h-4;
}

/* Card Actions */
.card-actions {
  @apply flex gap-3;
}

.primary-btn {
  @apply flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-semibold transition-all duration-300;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
  color: white;
}

.primary-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(99, 102, 241, 0.4);
}

.primary-btn svg {
  @apply w-4 h-4;
}

.secondary-btn {
  @apply flex-1 py-3 px-4 rounded-lg font-semibold transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(99, 102, 241, 0.3);
  color: #6366f1;
}

.secondary-btn:hover {
  background: rgba(99, 102, 241, 0.1);
  transform: translateY(-2px);
}

.favorite-btn {
  @apply w-12 h-12 rounded-lg flex items-center justify-center transition-all duration-300;
  background: rgba(255, 255, 255, 0.9);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #ef4444;
}

.favorite-btn.favorited {
  background: #ef4444;
  color: white;
  transform: scale(1.1);
}

.favorite-btn:hover {
  transform: scale(1.1);
}

.favorite-btn svg {
  @apply w-5 h-5;
}

/* Carousel Progress */
.carousel-progress {
  @apply mt-6 px-6 pb-6;
}

.progress-bar {
  @apply w-full h-2 bg-gray-200 rounded-full overflow-hidden;
}

.progress-fill {
  @apply h-full rounded-full transition-all duration-500;
  background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
}

/* Quick Filters */
.quick-filters {
  @apply flex flex-col lg:flex-row justify-between items-center gap-6 pt-8 border-t border-gray-200;
}

.filter-group {
  @apply flex items-center gap-4;
}

.filter-label {
  @apply text-sm font-semibold text-gray-700;
}

.filter-select {
  @apply px-3 py-2 border border-gray-300 rounded-lg text-sm;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
}

.filter-select:focus {
  @apply outline-none ring-2 ring-indigo-500;
}

.active-filters {
  @apply flex items-center gap-4;
}

.filter-count {
  @apply text-sm text-gray-600 font-medium;
}

.clear-filters {
  @apply flex items-center gap-2 px-3 py-1 text-sm font-medium text-red-600 border border-red-200 rounded-lg transition-colors;
}

.clear-filters:hover {
  @apply bg-red-50;
}

.clear-filters svg {
  @apply w-4 h-4;
}

/* Animations */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-10px) rotate(1deg);
  }
  66% {
    transform: translateY(-5px) rotate(-1deg);
  }
}

@keyframes shimmer {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

@keyframes glow {
  0%,
  100% {
    opacity: 0;
  }
  50% {
    opacity: 1;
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

/* Responsive Design */
@media (max-width: 1024px) {
  .featured-container {
    @apply px-6;
  }
  
  .floating-elements {
    @apply hidden;
  }
  
  .carousel-controls {
    @apply flex-col gap-4;
  }
  
  .view-toggles {
    @apply flex-wrap justify-center;
  }
  
  .solution-card {
    @apply w-full lg:w-1/2;
  }
}

@media (max-width: 768px) {
  .marketplace-featured {
    @apply py-12;
  }
  
  .featured-container {
    @apply px-4;
  }

  .featured-header {
    @apply mb-8;
  }

  .trending-badge {
    @apply text-xs px-3 py-2 mb-4;
  }

  .featured-title {
    @apply text-2xl mb-4 leading-tight;
  }
  
  .featured-description {
    @apply text-base mb-6;
  }

  .stats-preview {
    @apply grid grid-cols-3 gap-3 mb-6;
  }
  
  .stat-item {
    @apply text-center;
  }
  
  .stat-number {
    @apply text-lg;
  }
  
  .stat-label {
    @apply text-xs;
  }

  .carousel-controls {
    @apply flex-col gap-3;
  }
  
  .view-toggles {
    @apply hidden;
  }
  
  .navigation-controls {
    @apply justify-between w-full;
  }
  
  .nav-btn {
    @apply w-10 h-10;
  }
  
  .nav-btn svg {
    @apply w-5 h-5;
  }
  
  .slide-indicators {
    @apply text-base;
  }
  
  .carousel-actions {
    @apply hidden;
  }

  .solution-card {
    @apply w-full px-4 py-4;
  }
  
  .card-header {
    @apply flex-col items-start gap-2 mb-3;
  }
  
  .solution-badge {
    @apply self-start;
  }
  
  .solution-rating {
    @apply self-start;
  }

  .solution-preview {
    height: 100px;
    @apply p-4 mb-3;
  }
  
  .solution-logo .logo-placeholder {
    @apply w-8 h-8 text-sm;
  }

  .solution-metrics {
    @apply gap-2;
  }
  
  .metric {
    @apply py-2;
  }
  
  .metric-value {
    @apply text-base;
  }
  
  .metric-label {
    @apply text-xs;
  }

  .solution-name {
    @apply text-lg mb-2;
  }
  
  .solution-description {
    @apply text-sm mb-3 line-clamp-3;
  }
  
  .feature-tags {
    @apply gap-1;
  }
  
  .feature-tag {
    @apply text-xs px-2 py-1;
  }
  
  .solution-pricing {
    @apply flex-col items-start gap-2 mb-4;
  }
  
  .price {
    @apply text-xl;
  }
  
  .integration-info {
    @apply text-xs;
  }

  .card-actions {
    @apply flex-col gap-2;
  }
  
  .primary-btn {
    @apply py-3 text-sm;
  }
  
  .secondary-btn {
    @apply py-3 text-sm;
  }
  
  .favorite-btn {
    @apply w-10 h-10 self-center;
  }

  .carousel-progress {
    @apply px-4 pb-4;
  }

  .quick-filters {
    @apply flex-col gap-3 pt-4;
  }

  .filter-group {
    @apply flex-col items-start gap-2 w-full;
  }
  
  .filter-select {
    @apply w-full;
  }
}

@media (max-width: 480px) {
  .marketplace-featured {
    @apply py-8;
  }
  
  .featured-container {
    @apply px-3;
  }

  .featured-title {
    @apply text-xl mb-3;
  }
  
  .stats-preview {
    @apply grid-cols-1 gap-2 mb-4;
  }

  .navigation-controls {
    @apply gap-2;
  }
  
  .slide-indicators {
    @apply text-sm;
  }

  .solution-card {
    @apply px-3 py-3;
  }
  
  .solution-preview {
    height: 80px;
    @apply p-3 mb-2;
  }
  
  .solution-metrics {
    @apply grid grid-cols-3 gap-1;
  }
  
  .solution-name {
    @apply text-base mb-1;
  }
  
  .solution-description {
    @apply text-xs mb-2;
  }
  
  .solution-pricing {
    @apply mb-3;
  }
  
  .card-actions {
    @apply gap-1;
  }
  
  .primary-btn,
  .secondary-btn {
    @apply py-2 text-xs;
  }
  
  .favorite-btn {
    @apply w-8 h-8;
  }
  
  .favorite-btn svg {
    @apply w-4 h-4;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .marketplace-featured {
    @apply bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900;
  }

  .featured-description {
    @apply text-gray-300;
  }

  .solution-card {
    background: rgba(0, 0, 0, 0.3);
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .solution-name {
    @apply text-white;
  }

  .solution-description {
    @apply text-gray-300;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .solution-badge {
    border: 2px solid currentColor;
  }

  .primary-btn {
    border: 2px solid #6366f1;
  }

  .secondary-btn {
    border: 2px solid #6366f1;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .solution-card {
    transition: none;
  }

  .carousel-track {
    transition: none;
  }

  .floating-card {
    animation: none;
  }

  .preview-element {
    animation: none;
  }
}
</style>
