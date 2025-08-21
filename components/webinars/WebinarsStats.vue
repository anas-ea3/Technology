<template>
  <div class="stats-section py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Statistics Display -->
      <div class="stats-container mb-16">
        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'video']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.totalWebinars }}+</div>
            <div class="stat-label">Total Webinars</div>
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'users']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.participantsTrained }}+</div>
            <div class="stat-label">Participants Trained</div>
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'star']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.averageRating }}</div>
            <div class="stat-label">Average Rating</div>
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'building']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.companiesServed }}+</div>
            <div class="stat-label">Companies Served</div>
          </div>
        </div>

        <div class="stat-item">
          <div class="stat-icon">
            <font-awesome-icon :icon="['fas', 'certificate']" />
          </div>
          <div class="stat-content">
            <div class="stat-number">{{ globalStats.certificatesIssued }}+</div>
            <div class="stat-label">Certificates Issued</div>
          </div>
        </div>
      </div>

      <!-- Social Proof Section -->
      <div class="social-proof-section">
        <div class="section-header text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            Trusted by HR Professionals Worldwide
          </h3>
          <p class="text-lg text-gray-600">
            Join thousands of HR professionals who have advanced their careers through our webinars
          </p>
        </div>

        <!-- Testimonials -->
        <div class="testimonials-grid">
          <div
            class="testimonial-card"
            v-for="testimonial in testimonials"
            :key="testimonial.id"
          >
            <div class="testimonial-content">
              <div class="quote-mark">
                <font-awesome-icon :icon="['fas', 'quote-left']" />
              </div>
              <p class="testimonial-text">{{ testimonial.text }}</p>
            </div>
            <div class="testimonial-author">
              <div class="author-avatar">
                <img :src="testimonial.avatar" :alt="testimonial.name" />
              </div>
              <div class="author-info">
                <div class="author-name">{{ testimonial.name }}</div>
                <div class="author-title">{{ testimonial.title }}</div>
                <div class="author-company">{{ testimonial.company }}</div>
              </div>
              <div class="testimonial-rating">
                <div class="stars">
                  <font-awesome-icon
                    :icon="['fas', 'star']"
                    v-for="star in testimonial.rating"
                    :key="star"
                    class="star active"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Company Logos -->
        <div class="company-logos mt-16">
          <h4 class="logos-title">Organizations That Trust Our Training</h4>
          <div class="logos-grid">
            <div
              class="logo-item"
              v-for="company in companies"
              :key="company.id"
            >
              <img :src="company.logo" :alt="company.name" />
            </div>
          </div>
        </div>

        <!-- Impact Metrics -->
        <div class="impact-metrics mt-16">
          <div class="metrics-header text-center mb-12">
            <h3 class="text-3xl font-bold text-gray-800 mb-4">
              Our Impact on HR Excellence
            </h3>
          </div>
          
          <div class="metrics-grid">
            <div class="metric-card">
              <div class="metric-icon success-icon">
                <font-awesome-icon :icon="['fas', 'chart-line']" />
              </div>
              <div class="metric-content">
                <div class="metric-number">{{ impactMetrics.performanceImprovement }}%</div>
                <div class="metric-label">Performance Improvement</div>
                <div class="metric-description">
                  Average improvement in HR performance metrics after training
                </div>
              </div>
            </div>

            <div class="metric-card">
              <div class="metric-icon retention-icon">
                <font-awesome-icon :icon="['fas', 'user-check']" />
              </div>
              <div class="metric-content">
                <div class="metric-number">{{ impactMetrics.retentionRate }}%</div>
                <div class="metric-label">Employee Retention</div>
                <div class="metric-description">
                  Improved employee retention in organizations using our training
                </div>
              </div>
            </div>

            <div class="metric-card">
              <div class="metric-icon satisfaction-icon">
                <font-awesome-icon :icon="['fas', 'thumbs-up']" />
              </div>
              <div class="metric-content">
                <div class="metric-number">{{ impactMetrics.satisfactionScore }}%</div>
                <div class="metric-label">Satisfaction Score</div>
                <div class="metric-description">
                  Participant satisfaction with training quality and content
                </div>
              </div>
            </div>

            <div class="metric-card">
              <div class="metric-icon growth-icon">
                <font-awesome-icon :icon="['fas', 'rocket']" />
              </div>
              <div class="metric-content">
                <div class="metric-number">{{ impactMetrics.careerGrowth }}%</div>
                <div class="metric-label">Career Advancement</div>
                <div class="metric-description">
                  Participants who received promotions within 12 months
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface Testimonial {
  id: number
  text: string
  name: string
  title: string
  company: string
  avatar: string
  rating: number
}

interface Company {
  id: number
  name: string
  logo: string
}

export default Vue.extend({
  name: 'WebinarsStats',
  data() {
    return {
      globalStats: {
        totalWebinars: 250,
        participantsTrained: 15000,
        averageRating: 4.8,
        companiesServed: 500,
        certificatesIssued: 8500
      },
      
      impactMetrics: {
        performanceImprovement: 85,
        retentionRate: 92,
        satisfactionScore: 96,
        careerGrowth: 73
      },
      
      testimonials: [
        {
          id: 1,
          text: "The webinars have transformed how we approach HR in our organization. The practical insights and expert guidance helped us implement better policies and improve employee satisfaction significantly.",
          name: "Fatima Al-Zahra",
          title: "HR Director",
          company: "Emirates Technology Solutions",
          avatar: "/images/testimonials/fatima-al-zahra.jpg",
          rating: 5
        },
        {
          id: 2,
          text: "As a new HR professional, these learning paths gave me the confidence and knowledge I needed. The structured approach and expert speakers made complex topics easy to understand and apply.",
          name: "Ahmed Hassan",
          title: "HR Specialist",
          company: "Dubai Financial Services",
          avatar: "/images/testimonials/ahmed-hassan.jpg",
          rating: 5
        },
        {
          id: 3,
          text: "The compliance training was exactly what we needed to ensure our practices align with UAE labor laws. The speakers are true experts and the content is always up-to-date and relevant.",
          name: "Sarah Johnson",
          title: "Compliance Manager",
          company: "International Business Group",
          avatar: "/images/testimonials/sarah-johnson.jpg",
          rating: 5
        }
      ] as Testimonial[],
      
      companies: [
        {
          id: 1,
          name: "Emirates Airlines",
          logo: "/images/companies/emirates.png"
        },
        {
          id: 2,
          name: "ADNOC",
          logo: "/images/companies/adnoc.png"
        },
        {
          id: 3,
          name: "Dubai Holdings",
          logo: "/images/companies/dubai-holdings.png"
        },
        {
          id: 4,
          name: "Etisalat",
          logo: "/images/companies/etisalat.png"
        },
        {
          id: 5,
          name: "DEWA",
          logo: "/images/companies/dewa.png"
        },
        {
          id: 6,
          name: "Abu Dhabi Investment Authority",
          logo: "/images/companies/adia.png"
        }
      ] as Company[]
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Statistics Container */
.stats-container {
  @apply flex flex-wrap items-center justify-center gap-8 lg:gap-16;
}

.stat-item {
  @apply flex items-center space-x-4;
}

.stat-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
  background: linear-gradient(135deg, #8b5cf6, #3b82f6);
}

.stat-content {
  @apply text-center lg:text-left;
}

.stat-number {
  @apply text-3xl font-bold;
  color: #374151 !important;
}

.stat-label {
  @apply text-sm text-gray-600;
}

/* Testimonials */
.testimonials-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.testimonial-card {
  @apply bg-white rounded-2xl shadow-lg border border-gray-200 p-6;
  @apply transition-all duration-300 hover:shadow-xl flex flex-col;
}

.testimonial-content {
  @apply mb-6;
}

.quote-mark {
  @apply text-purple-600 text-2xl mb-4;
}

.testimonial-text {
  @apply text-gray-700 leading-relaxed italic;
}

.testimonial-author {
  @apply flex items-center space-x-4 mt-auto;
}

.author-avatar {
  @apply w-12 h-12 rounded-full overflow-hidden bg-gray-200;
}

.author-avatar img {
  @apply w-full h-full object-cover;
}

.author-info {
  @apply flex-1;
}

.author-name {
  @apply font-semibold text-gray-800;
}

.author-title {
  @apply text-sm text-gray-600;
}

.author-company {
  @apply text-xs text-gray-500;
}

.testimonial-rating {
  @apply flex;
}

.stars {
  @apply flex space-x-1;
}

.star {
  @apply text-yellow-400;
}

/* Company Logos */
.company-logos {
  @apply text-center;
}

.logos-title {
  @apply text-lg font-semibold text-gray-700 mb-8;
}

.logos-grid {
  @apply grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center;
}

.logo-item {
  @apply flex items-center justify-center p-4;
  @apply grayscale hover:grayscale-0 transition-all duration-300;
}

.logo-item img {
  @apply h-12 w-auto object-contain;
}

/* Impact Metrics */
.metrics-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8;
}

.metric-card {
  @apply bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-lg border border-gray-200 p-6;
  @apply text-center transition-all duration-300 hover:shadow-xl flex flex-col;
}

.metric-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mx-auto mb-4;
}

.success-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.retention-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.satisfaction-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.growth-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.metric-number {
  @apply text-4xl font-bold mb-2;
  color: #374151 !important;
}

.metric-label {
  @apply text-lg font-semibold text-gray-700 mb-2;
}

.metric-description {
  @apply text-sm text-gray-600 leading-relaxed;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .stats-container {
    @apply grid grid-cols-2 gap-4;
  }
  
  .testimonials-grid {
    @apply grid-cols-1;
  }
  
  .logos-grid {
    @apply grid-cols-2;
  }
  
  .metrics-grid {
    @apply grid-cols-1 md:grid-cols-2;
  }
}

@media screen and (max-width: 480px) {
  .stats-container {
    @apply grid-cols-1;
  }
  
  .testimonial-author {
    @apply flex-col items-start space-x-0 space-y-2;
  }
  
  .metric-card {
    @apply p-4;
  }
  
  .metric-number {
    @apply text-3xl;
  }
}
</style>