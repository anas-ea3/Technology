<template>
  <section class="marketplace-testimonials">
    <div class="testimonials-container">
      <!-- Section Header -->
      <div class="testimonials-header">
        <div class="trust-badge">
          <svg class="trust-icon" viewBox="0 0 24 24" fill="currentColor">
            <path
              d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z"
            />
          </svg>
          <span>{{ dynamicBadgeText }}</span>
        </div>

        <h2 class="testimonials-title">
          {{ dynamicTitle }}
          <span class="title-highlight">{{ highlightText }}</span>
        </h2>

        <p class="testimonials-description">
          {{ dynamicDescription }}
        </p>

        <!-- Trust Indicators -->
        <div class="trust-indicators">
          <div
            class="indicator"
            v-for="indicator in trustIndicators"
            :key="indicator.label"
          >
            <div class="indicator-icon">
              <component :is="indicator.icon" />
            </div>
            <div class="indicator-content">
              <span class="indicator-value">{{ indicator.value }}</span>
              <span class="indicator-label">{{ indicator.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Testimonials Grid with Glassmorphism Cards -->
      <div class="testimonials-grid">
        <!-- Featured Testimonial -->
        <div class="featured-testimonial">
          <div class="featured-card">
            <div class="card-glass-bg">
              <div class="glass-layer-1"></div>
              <div class="glass-layer-2"></div>
              <div class="glass-layer-3"></div>
            </div>

            <div class="featured-content">
              <div class="quote-icon">
                <svg viewBox="0 0 24 24" fill="currentColor">
                  <path d="M6 17h3l2-4V7H5v6h3zm8 0h3l2-4V7h-6v6h3z" />
                </svg>
              </div>

              <blockquote class="featured-quote">
                "{{ featuredTestimonial.quote }}"
              </blockquote>

              <div class="featured-author">
                <div class="author-avatar">
                  <img
                    :src="featuredTestimonial.avatar"
                    :alt="featuredTestimonial.name"
                  />
                  <div class="avatar-ring"></div>
                </div>

                <div class="author-info">
                  <h4 class="author-name">{{ featuredTestimonial.name }}</h4>
                  <p class="author-role">{{ featuredTestimonial.role }}</p>
                  <p class="author-company">
                    {{ featuredTestimonial.company }}
                  </p>
                </div>

                <div class="testimonial-metrics">
                  <div class="metric">
                    <span class="metric-value">{{
                      featuredTestimonial.improvement
                    }}</span>
                    <span class="metric-label">Efficiency Gain</span>
                  </div>
                  <div class="metric">
                    <span class="metric-value">{{
                      featuredTestimonial.satisfaction
                    }}</span>
                    <span class="metric-label">Satisfaction</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Floating Elements -->
            <div class="floating-elements">
              <div
                class="floating-dot"
                style="top: 15%; left: 10%; animation-delay: 0s"
              ></div>
              <div
                class="floating-dot"
                style="top: 25%; right: 15%; animation-delay: 1s"
              ></div>
              <div
                class="floating-dot"
                style="bottom: 30%; left: 20%; animation-delay: 2s"
              ></div>
              <div
                class="floating-square"
                style="top: 60%; right: 10%; animation-delay: 0.5s"
              ></div>
              <div
                class="floating-triangle"
                style="bottom: 15%; right: 25%; animation-delay: 1.5s"
              ></div>
            </div>
          </div>
        </div>

        <!-- Regular Testimonials Grid -->
        <div class="regular-testimonials">
          <div
            v-for="(testimonial, index) in regularTestimonials"
            :key="testimonial.id"
            :class="['testimonial-card', `card-${index % 3}`]"
            :style="{ animationDelay: `${index * 0.2}s` }"
          >
            <div class="card-glass">
              <div class="glass-surface"></div>
              <div class="glass-border"></div>
              <div class="glass-reflection"></div>
            </div>

            <div class="card-content">
              <div class="rating">
                <div class="stars">
                  <span
                    v-for="star in 5"
                    :key="star"
                    :class="['star', { filled: star <= testimonial.rating }]"
                  >
                    ★
                  </span>
                </div>
                <span class="rating-score">{{ testimonial.rating }}/5</span>
              </div>

              <blockquote class="testimonial-quote">
                "{{ testimonial.quote }}"
              </blockquote>

              <div class="testimonial-author">
                <div class="author-avatar-small">
                  <img :src="testimonial.avatar" :alt="testimonial.name" />
                </div>

                <div class="author-details">
                  <h4 class="author-name-small">{{ testimonial.name }}</h4>
                  <p class="author-position">{{ testimonial.role }}</p>
                  <p class="author-company-small">{{ testimonial.company }}</p>
                </div>
              </div>

              <div class="testimonial-tags">
                <span v-for="tag in testimonial.tags" :key="tag" class="tag">
                  {{ tag }}
                </span>
              </div>
            </div>

            <!-- Hover Effect Elements -->
            <div class="hover-glow"></div>
            <div class="corner-accent top-left"></div>
            <div class="corner-accent top-right"></div>
            <div class="corner-accent bottom-left"></div>
            <div class="corner-accent bottom-right"></div>
          </div>
        </div>
      </div>

      <!-- Interactive Elements -->
      <div class="interactive-section">
        <!-- Filter Tabs -->
        <div class="filter-tabs">
          <button
            v-for="filter in testimonialFilters"
            :key="filter.key"
            @click="setActiveFilter(filter.key)"
            :class="['filter-tab', { active: activeFilter === filter.key }]"
          >
            <component :is="filter.icon" />
            <span>{{ filter.label }}</span>
            <span class="tab-count">{{ filter.count }}</span>
          </button>
        </div>

        <!-- Testimonial Statistics -->
        <div class="testimonial-stats">
          <div class="stats-grid">
            <div
              class="stat-card"
              v-for="stat in testimonialStats"
              :key="stat.label"
            >
              <div class="stat-visual">
                <div class="stat-chart">
                  <div
                    class="chart-bar"
                    :style="{
                      height: `${stat.percentage}%`,
                      backgroundColor: stat.color,
                    }"
                  ></div>
                </div>
              </div>

              <div class="stat-info">
                <span class="stat-number">{{ stat.value }}</span>
                <span class="stat-description">{{ stat.label }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Video Testimonials Preview -->
        <div class="video-testimonials">
          <h3 class="video-title">Customer Success Stories</h3>

          <div class="video-grid">
            <div
              v-for="video in videoTestimonials"
              :key="video.id"
              class="video-card"
              @click="playVideo(video)"
            >
              <div class="video-thumbnail">
                <img :src="video.thumbnail" :alt="video.title" />
                <div class="play-overlay">
                  <div class="play-button">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
                <div class="video-duration">{{ video.duration }}</div>
              </div>

              <div class="video-info">
                <h4 class="video-title-text">{{ video.title }}</h4>
                <p class="video-company">{{ video.company }}</p>
                <div class="video-metrics">
                  <span class="views">{{ video.views }} views</span>
                  <span class="separator">•</span>
                  <span class="improvement"
                    >{{ video.improvement }} improvement</span
                  >
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Social Proof Section -->
      <div class="social-proof">
        <div class="proof-header">
          <h3>Join {{ customerCount }}+ Happy Customers</h3>
          <p>Companies worldwide trust our marketplace solutions</p>
        </div>

        <div class="proof-grid">
          <!-- Customer Logos -->
          <div class="customer-logos">
            <div class="logo-scroll">
              <div
                v-for="logo in customerLogos"
                :key="logo.id"
                class="customer-logo"
                :style="{ animationDelay: `${logo.id * 0.5}s` }"
              >
                <div
                  class="logo-placeholder"
                  :style="{ backgroundColor: logo.color }"
                >
                  {{ logo.name.substring(0, 2) }}
                </div>
                <span class="logo-name">{{ logo.name }}</span>
              </div>
            </div>
          </div>

          <!-- Live Activity Feed -->
          <div class="live-activity">
            <div class="activity-header">
              <h4>Live Activity</h4>
              <div class="live-indicator">
                <div class="pulse-dot"></div>
                <span>Live</span>
              </div>
            </div>

            <div class="activity-feed">
              <div
                v-for="activity in liveActivities"
                :key="activity.id"
                class="activity-item"
                :style="{ animationDelay: `${activity.id * 0.3}s` }"
              >
                <div
                  class="activity-avatar"
                  :style="{ backgroundColor: activity.color }"
                >
                  {{ activity.company.substring(0, 1) }}
                </div>
                <div class="activity-content">
                  <span class="activity-text">{{ activity.text }}</span>
                  <span class="activity-time">{{ activity.timeAgo }}</span>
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

interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  quote: string
  rating: number
  avatar: string
  tags: string[]
  improvement?: string
  satisfaction?: string
}

interface VideoTestimonial {
  id: string
  title: string
  company: string
  thumbnail: string
  duration: string
  views: string
  improvement: string
}

// Auto-generate testimonials data
const generateTestimonials = () => {
  const companies = [
    'TechCorp Solutions',
    'DataFlow Inc',
    'CloudSync Ltd',
    'InnovateLabs',
    'NextGen Systems',
    'GlobalTech',
    'SmartWork Co',
    'FutureFirst',
    'DigitalEdge',
    'ProActive Solutions',
    'AgileForce',
    'ThinkForward',
  ]

  const roles = [
    'HR Director',
    'Chief People Officer',
    'Talent Manager',
    'Operations Manager',
    'VP of Human Resources',
    'People Operations Lead',
    'Workforce Analytics Manager',
    'Employee Experience Manager',
    'Recruitment Director',
    'Learning & Development Head',
  ]

  const quoteTemplates = [
    'RadixHR marketplace transformed our HR operations completely. The integration capabilities are outstanding.',
    'Implementation was seamless and the results exceeded our expectations. Highly recommended for any growing company.',
    'The platform saved us countless hours and improved our employee satisfaction significantly.',
    'Best investment we made this year. The analytics and reporting features are game-changing.',
    'Incredible support team and feature-rich platform. Our productivity increased dramatically.',
    'User-friendly interface with powerful capabilities. Perfect solution for modern HR teams.',
    'Integration with our existing tools was flawless. The platform delivers exceptional value.',
    'Outstanding platform that grows with your business. The marketplace ecosystem is unmatched.',
  ]

  const tags = [
    ['Onboarding', 'Analytics', 'Integration'],
    ['Performance', 'Engagement', 'Reporting'],
    ['Recruitment', 'AI-Powered', 'Automation'],
    ['Learning', 'Development', 'Growth'],
    ['Compliance', 'Security', 'Scalable'],
    ['Mobile-First', 'User-Friendly', 'Support'],
  ]

  return Array.from({ length: 8 }, (_, index) => ({
    id: `testimonial-${index + 1}`,
    name: `${
      ['Sarah', 'Michael', 'Emma', 'David', 'Lisa', 'James', 'Anna', 'Robert'][
        index
      ]
    } ${
      [
        'Johnson',
        'Chen',
        'Williams',
        'Brown',
        'Davis',
        'Miller',
        'Wilson',
        'Moore',
      ][index]
    }`,
    role: roles[index % roles.length],
    company: companies[index % companies.length],
    quote: quoteTemplates[index % quoteTemplates.length],
    rating: Math.floor(Math.random() * 2) + 4, // 4-5 stars
    avatar: `https://images.unsplash.com/photo-${
      1494790108755 + index
    }?w=64&h=64&fit=crop&crop=face`,
    tags: tags[index % tags.length],
  }))
}

export default Vue.extend({
  name: 'MarketplaceTestimonials',
  data() {
    const currentHour = new Date().getHours()
    const isBusinessHours = currentHour >= 9 && currentHour <= 17

    return {
      // Dynamic content
      dynamicBadgeText: isBusinessHours
        ? 'Customer Success'
        : 'Trusted Globally',
      dynamicTitle: isBusinessHours
        ? 'Real Results from Real Customers'
        : 'What Our Customers Say',
      highlightText: new Date().getFullYear().toString(),
      dynamicDescription: `${
        isBusinessHours ? 'See how companies' : 'Discover how organizations'
      } worldwide are transforming their HR operations with our marketplace solutions.`,

      // Trust indicators
      trustIndicators: [
        { icon: 'UsersIcon', label: 'Active Users', value: '50K+' },
        { icon: 'StarIcon', label: 'Avg Rating', value: '4.9/5' },
        { icon: 'TrendingUpIcon', label: 'Success Rate', value: '98%' },
        { icon: 'ShieldCheckIcon', label: 'Uptime', value: '99.9%' },
      ],

      // Featured testimonial
      featuredTestimonial: {
        name: 'Sarah Mitchell',
        role: 'Chief People Officer',
        company: 'TechCorp Solutions',
        quote:
          'RadixHR marketplace completely revolutionized our HR operations. The seamless integrations and powerful analytics helped us reduce administrative time by 60% while improving employee satisfaction scores across all departments.',
        avatar:
          'https://images.unsplash.com/photo-1494790108755-2616b0d9d2a3?w=80&h=80&fit=crop&crop=face',
        improvement: '+60%',
        satisfaction: '4.9/5',
      },

      // Regular testimonials
      regularTestimonials: generateTestimonials(),

      // Filter state
      testimonialFilters: [
        { key: 'all', label: 'All Reviews', icon: 'AllIcon', count: 847 },
        { key: 'hr', label: 'HR Teams', icon: 'UsersIcon', count: 342 },
        {
          key: 'managers',
          label: 'Managers',
          icon: 'BriefcaseIcon',
          count: 255,
        },
        {
          key: 'executives',
          label: 'Executives',
          icon: 'CrownIcon',
          count: 183,
        },
        { key: 'it', label: 'IT Teams', icon: 'CodeIcon', count: 67 },
      ],
      activeFilter: 'all',

      // Statistics
      testimonialStats: [
        {
          label: 'Implementation Speed',
          value: '5x Faster',
          percentage: 90,
          color: '#10b981',
        },
        {
          label: 'Cost Reduction',
          value: '40% Less',
          percentage: 75,
          color: '#3b82f6',
        },
        {
          label: 'User Adoption',
          value: '95% Rate',
          percentage: 95,
          color: '#8b5cf6',
        },
        {
          label: 'ROI Achievement',
          value: '300% ROI',
          percentage: 85,
          color: '#f59e0b',
        },
      ],

      // Video testimonials
      videoTestimonials: [
        {
          id: 'video-1',
          title: 'How TechCorp Reduced HR Admin by 60%',
          company: 'TechCorp Solutions',
          thumbnail:
            'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=320&h=180&fit=crop',
          duration: '3:24',
          views: '2.1K',
          improvement: '60%',
        },
        {
          id: 'video-2',
          title: "DataFlow's Digital Transformation Journey",
          company: 'DataFlow Inc',
          thumbnail:
            'https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=320&h=180&fit=crop',
          duration: '4:12',
          views: '1.8K',
          improvement: '45%',
        },
        {
          id: 'video-3',
          title: 'Scaling HR Operations at CloudSync',
          company: 'CloudSync Ltd',
          thumbnail:
            'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=320&h=180&fit=crop',
          duration: '2:56',
          views: '3.2K',
          improvement: '70%',
        },
      ],

      // Social proof data
      customerCount: '2,500',
      customerLogos: Array.from({ length: 12 }, (_, index) => ({
        id: index,
        name: `Company ${index + 1}`,
        color: `hsl(${index * 30}, 60%, 50%)`,
      })),

      // Live activity
      liveActivities: [
        {
          id: 1,
          company: 'TechFlow',
          text: 'just integrated with Slack',
          timeAgo: '2 min ago',
          color: '#6366f1',
        },
        {
          id: 2,
          company: 'DataCorp',
          text: 'completed onboarding setup',
          timeAgo: '5 min ago',
          color: '#10b981',
        },
        {
          id: 3,
          company: 'CloudBase',
          text: 'launched performance module',
          timeAgo: '8 min ago',
          color: '#f59e0b',
        },
        {
          id: 4,
          company: 'NextGen',
          text: 'connected analytics dashboard',
          timeAgo: '12 min ago',
          color: '#ef4444',
        },
        {
          id: 5,
          company: 'SmartOps',
          text: 'activated AI recommendations',
          timeAgo: '15 min ago',
          color: '#8b5cf6',
        },
      ],
    }
  },

  methods: {
    setActiveFilter(filterKey: string) {
      this.activeFilter = filterKey
      // In a real app, this would filter the testimonials
      console.log('Filtering testimonials by:', filterKey)
    },

    playVideo(video: VideoTestimonial) {
      console.log('Playing video:', video.title)
      this.$emit('play-video', video)
    },
  },
})
</script>

<style lang="postcss" scoped>
.marketplace-testimonials {
  @apply py-20 relative overflow-hidden;
  background: linear-gradient(
    135deg,
    #f8fafc 0%,
    #e2e8f0 25%,
    #f1f5f9 50%,
    #e2e8f0 75%,
    #f8fafc 100%
  );
}

.marketplace-testimonials::before {
  content: '';
  position: absolute;
  top: -40%;
  right: -30%;
  width: 120%;
  height: 180%;
  background: radial-gradient(
    ellipse,
    rgba(99, 102, 241, 0.1) 0%,
    rgba(139, 92, 246, 0.05) 40%,
    transparent 70%
  );
  animation: float 25s ease-in-out infinite;
}

.testimonials-container {
  @apply max-w-7xl mx-auto px-4;
  position: relative;
  z-index: 1;
}

/* Header Section */
.testimonials-header {
  @apply text-center mb-16;
}

.trust-badge {
  @apply inline-flex items-center gap-2 px-4 py-2 mb-6;
  background: rgba(16, 185, 129, 0.1);
  border: 1px solid rgba(16, 185, 129, 0.2);
  border-radius: 2rem;
  color: #10b981;
  font-weight: 600;
  font-size: 0.875rem;
}

.trust-icon {
  @apply w-4 h-4;
}

.testimonials-title {
  @apply text-4xl lg:text-6xl font-bold mb-6;
  background: linear-gradient(135deg, #1e293b 0%, #10b981 50%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
}

.title-highlight {
  @apply block mt-2;
  background: linear-gradient(135deg, #10b981 0%, #06b6d4 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  animation: shimmer 3s ease-in-out infinite;
}

.testimonials-description {
  @apply text-lg text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed;
}

.trust-indicators {
  @apply grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto;
}

.indicator {
  @apply flex items-center gap-4 p-4 rounded-xl;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
}

.indicator:hover {
  transform: translateY(-3px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
}

.indicator-icon {
  @apply w-10 h-10 rounded-lg flex items-center justify-center;
  background: linear-gradient(135deg, #10b981 0%, #06b6d4 100%);
  color: white;
}

.indicator-content {
  @apply flex flex-col;
}

.indicator-value {
  @apply text-lg font-bold text-gray-900;
}

.indicator-label {
  @apply text-sm text-gray-600 font-medium;
}

/* Testimonials Grid */
.testimonials-grid {
  @apply grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16;
}

/* Featured Testimonial */
.featured-testimonial {
  @apply lg:col-span-2;
}

.featured-card {
  @apply relative p-8 rounded-3xl overflow-hidden;
  min-height: 400px;
  position: relative;
}

.card-glass-bg {
  @apply absolute inset-0;
}

.glass-layer-1 {
  @apply absolute inset-0;
  background: rgba(255, 255, 255, 0.25);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.18);
}

.glass-layer-2 {
  @apply absolute inset-2;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 1.5rem;
  backdrop-filter: blur(5px);
}

.glass-layer-3 {
  @apply absolute inset-4;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 1.25rem;
  backdrop-filter: blur(2px);
}

.featured-content {
  @apply relative z-10 h-full flex flex-col justify-between;
}

.quote-icon {
  @apply w-12 h-12 mb-6;
  color: rgba(16, 185, 129, 0.6);
}

.quote-icon svg {
  @apply w-full h-full;
}

.featured-quote {
  @apply text-xl lg:text-2xl font-medium text-gray-800 leading-relaxed mb-8;
  font-style: italic;
}

.featured-author {
  @apply flex items-center gap-6;
}

.author-avatar {
  @apply relative;
}

.author-avatar img {
  @apply w-16 h-16 rounded-full object-cover;
}

.avatar-ring {
  @apply absolute inset-0 rounded-full;
  border: 3px solid rgba(16, 185, 129, 0.3);
  animation: pulse 2s ease-in-out infinite;
}

.author-info {
  @apply flex-1;
}

.author-name {
  @apply text-lg font-bold text-gray-900 mb-1;
}

.author-role {
  @apply text-sm text-gray-600 font-medium mb-1;
}

.author-company {
  @apply text-sm text-indigo-600 font-semibold;
}

.testimonial-metrics {
  @apply flex flex-col gap-3;
}

.metric {
  @apply text-center;
}

.metric-value {
  @apply block text-2xl font-bold text-green-600;
}

.metric-label {
  @apply text-xs text-gray-500 font-medium;
}

/* Floating Elements */
.floating-elements {
  @apply absolute inset-0 pointer-events-none;
}

.floating-dot {
  @apply absolute w-3 h-3 rounded-full;
  background: rgba(16, 185, 129, 0.3);
  animation: float 6s ease-in-out infinite;
}

.floating-square {
  @apply absolute w-4 h-4;
  background: rgba(6, 182, 212, 0.2);
  transform: rotate(45deg);
  animation: float 8s ease-in-out infinite reverse;
}

.floating-triangle {
  @apply absolute w-0 h-0;
  border-left: 8px solid transparent;
  border-right: 8px solid transparent;
  border-bottom: 12px solid rgba(139, 92, 246, 0.2);
  animation: float 7s ease-in-out infinite;
}

/* Regular Testimonials */
.regular-testimonials {
  @apply space-y-6;
}

.testimonial-card {
  @apply relative p-6 rounded-2xl overflow-hidden;
  transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  animation: fadeInUp 0.6s ease-out forwards;
  opacity: 0;
  transform: translateY(30px);
}

.testimonial-card:hover {
  transform: translateY(-8px) scale(1.02);
}

.card-glass {
  @apply absolute inset-0;
}

.glass-surface {
  @apply absolute inset-0;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  border-radius: 1rem;
}

.glass-border {
  @apply absolute inset-0;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: 1rem;
}

.glass-reflection {
  @apply absolute inset-0;
  background: linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.4) 0%,
    transparent 50%
  );
  border-radius: 1rem;
}

.card-content {
  @apply relative z-10;
}

.rating {
  @apply flex items-center justify-between mb-4;
}

.stars {
  @apply flex gap-1;
}

.star {
  @apply text-gray-300 text-lg;
  transition: color 0.2s;
}

.star.filled {
  color: #fbbf24;
}

.rating-score {
  @apply text-sm text-gray-600 font-medium;
}

.testimonial-quote {
  @apply text-gray-700 mb-6 leading-relaxed;
  font-style: italic;
}

.testimonial-author {
  @apply flex items-center gap-3 mb-4;
}

.author-avatar-small {
  @apply w-10 h-10 rounded-full overflow-hidden;
}

.author-avatar-small img {
  @apply w-full h-full object-cover;
}

.author-details {
  @apply flex-1;
}

.author-name-small {
  @apply font-semibold text-gray-900 text-sm;
}

.author-position {
  @apply text-xs text-gray-600;
}

.author-company-small {
  @apply text-xs text-indigo-600 font-medium;
}

.testimonial-tags {
  @apply flex flex-wrap gap-2;
}

.tag {
  @apply px-2 py-1 text-xs bg-gray-100 text-gray-700 rounded-md font-medium;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(5px);
}

/* Hover Effects */
.hover-glow {
  @apply absolute inset-0 opacity-0 transition-opacity duration-300;
  background: radial-gradient(
    circle at center,
    rgba(16, 185, 129, 0.1) 0%,
    transparent 70%
  );
}

.testimonial-card:hover .hover-glow {
  opacity: 1;
}

.corner-accent {
  @apply absolute w-4 h-4 opacity-0 transition-all duration-300;
  border: 2px solid #10b981;
}

.corner-accent.top-left {
  @apply top-2 left-2;
  border-right: none;
  border-bottom: none;
}

.corner-accent.top-right {
  @apply top-2 right-2;
  border-left: none;
  border-bottom: none;
}

.corner-accent.bottom-left {
  @apply bottom-2 left-2;
  border-right: none;
  border-top: none;
}

.corner-accent.bottom-right {
  @apply bottom-2 right-2;
  border-left: none;
  border-top: none;
}

.testimonial-card:hover .corner-accent {
  opacity: 1;
}

/* Card Variants */
.card-0 .glass-surface {
  background: rgba(16, 185, 129, 0.1);
}
.card-1 .glass-surface {
  background: rgba(59, 130, 246, 0.1);
}
.card-2 .glass-surface {
  background: rgba(139, 92, 246, 0.1);
}

/* Interactive Section */
.interactive-section {
  @apply space-y-12;
}

.filter-tabs {
  @apply flex flex-wrap justify-center gap-3 mb-8;
}

.filter-tab {
  @apply flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300;
  background: rgba(255, 255, 255, 0.6);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
  color: #6b7280;
}

.filter-tab.active {
  background: linear-gradient(135deg, #10b981 0%, #06b6d4 100%);
  border-color: transparent;
  color: white;
  transform: scale(1.05);
}

.filter-tab:hover:not(.active) {
  background: rgba(255, 255, 255, 0.8);
  transform: translateY(-2px);
}

.tab-count {
  @apply px-2 py-1 text-xs rounded-full;
  background: rgba(0, 0, 0, 0.1);
}

.filter-tab.active .tab-count {
  background: rgba(255, 255, 255, 0.2);
}

/* Testimonial Statistics */
.testimonial-stats {
  @apply mb-12;
}

.stats-grid {
  @apply grid grid-cols-2 lg:grid-cols-4 gap-6;
}

.stat-card {
  @apply flex items-center gap-4 p-6 rounded-xl;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
}

.stat-visual {
  @apply w-12 h-12;
}

.stat-chart {
  @apply w-full h-full bg-gray-200 rounded-lg overflow-hidden relative;
}

.chart-bar {
  @apply absolute bottom-0 left-0 w-full transition-all duration-1000 ease-out;
  border-radius: 0.5rem 0.5rem 0 0;
}

.stat-info {
  @apply flex flex-col;
}

.stat-number {
  @apply text-lg font-bold text-gray-900;
}

.stat-description {
  @apply text-sm text-gray-600 font-medium;
}

/* Video Testimonials */
.video-testimonials {
  @apply mb-12;
}

.video-title {
  @apply text-2xl font-bold text-gray-900 mb-8 text-center;
}

.video-grid {
  @apply grid grid-cols-1 md:grid-cols-3 gap-6;
}

.video-card {
  @apply rounded-xl overflow-hidden cursor-pointer transition-all duration-300;
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(10px);
}

.video-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.video-thumbnail {
  @apply relative;
}

.video-thumbnail img {
  @apply w-full h-40 object-cover;
}

.play-overlay {
  @apply absolute inset-0 flex items-center justify-center bg-black bg-opacity-30 transition-opacity duration-300;
}

.play-button {
  @apply w-16 h-16 rounded-full flex items-center justify-center;
  background: rgba(255, 255, 255, 0.9);
  color: #10b981;
  transition: all 0.3s ease;
}

.video-card:hover .play-button {
  transform: scale(1.1);
  background: #10b981;
  color: white;
}

.play-button svg {
  @apply w-6 h-6 ml-1;
}

.video-duration {
  @apply absolute bottom-2 right-2 px-2 py-1 text-xs font-semibold rounded;
  background: rgba(0, 0, 0, 0.7);
  color: white;
}

.video-info {
  @apply p-4;
}

.video-title-text {
  @apply font-semibold text-gray-900 mb-2;
}

.video-company {
  @apply text-sm text-gray-600 mb-2;
}

.video-metrics {
  @apply flex items-center gap-2 text-xs text-gray-500;
}

.separator {
  @apply text-gray-400;
}

/* Social Proof */
.social-proof {
  @apply rounded-3xl p-8;
  background: rgba(255, 255, 255, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(15px);
}

.proof-header {
  @apply text-center mb-8;
}

.proof-header h3 {
  @apply text-2xl font-bold text-gray-900 mb-2;
}

.proof-header p {
  @apply text-gray-600;
}

.proof-grid {
  @apply grid grid-cols-1 lg:grid-cols-2 gap-8;
}

.customer-logos {
  @apply overflow-hidden;
}

.logo-scroll {
  @apply flex gap-6;
  animation: scroll 20s linear infinite;
}

.customer-logo {
  @apply flex flex-col items-center gap-2 min-w-max;
  animation: fadeIn 0.6s ease-out forwards;
}

.logo-placeholder {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-sm;
}

.logo-name {
  @apply text-xs text-gray-600 font-medium;
}

.live-activity {
  @apply space-y-4;
}

.activity-header {
  @apply flex items-center justify-between mb-4;
}

.activity-header h4 {
  @apply text-lg font-bold text-gray-900;
}

.live-indicator {
  @apply flex items-center gap-2 text-sm text-green-600 font-medium;
}

.pulse-dot {
  @apply w-2 h-2 rounded-full bg-green-500;
  animation: pulse 2s ease-in-out infinite;
}

.activity-feed {
  @apply space-y-3;
}

.activity-item {
  @apply flex items-center gap-3;
  animation: slideInLeft 0.6s ease-out forwards;
}

.activity-avatar {
  @apply w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-xs;
}

.activity-content {
  @apply flex flex-col;
}

.activity-text {
  @apply text-sm text-gray-900 font-medium;
}

.activity-time {
  @apply text-xs text-gray-500;
}

/* Animations */
@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-10px) rotate(2deg);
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

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeIn {
  to {
    opacity: 1;
  }
}

@keyframes slideInLeft {
  from {
    transform: translateX(-30px);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.7;
    transform: scale(0.9);
  }
}

/* Responsive Design */
@media (max-width: 768px) {
  .testimonials-title {
    @apply text-3xl;
  }

  .trust-indicators {
    @apply grid-cols-2;
  }

  .testimonials-grid {
    @apply grid-cols-1;
  }

  .featured-testimonial {
    @apply lg:col-span-1;
  }

  .stats-grid {
    @apply grid-cols-2;
  }

  .video-grid {
    @apply grid-cols-1;
  }

  .proof-grid {
    @apply grid-cols-1;
  }

  .filter-tabs {
    @apply flex-col items-center;
  }
}

/* Dark mode support */
@media (prefers-color-scheme: dark) {
  .marketplace-testimonials {
    @apply bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900;
  }

  .testimonials-description {
    @apply text-gray-300;
  }

  .featured-quote,
  .testimonial-quote {
    @apply text-gray-200;
  }

  .author-name,
  .author-name-small {
    @apply text-white;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  .testimonial-card {
    animation: none;
    opacity: 1;
    transform: none;
  }

  .floating-dot,
  .floating-square,
  .floating-triangle {
    animation: none;
  }

  .pulse-dot {
    animation: none;
  }

  .logo-scroll {
    animation: none;
  }
}

/* High contrast mode */
@media (prefers-contrast: high) {
  .glass-surface {
    background: rgba(255, 255, 255, 0.8) !important;
    border: 2px solid #000;
  }

  .filter-tab.active {
    border: 2px solid #000;
  }
}
</style>
