<template>
  <div class="testimonials">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="text-center mb-16">
        <h2 class="text-lg font-medium text-purple-600 mb-2">Client Testimonials</h2>
        <h1 class="text-4xl font-medium text-gray-800 mb-4">
          What Our Clients Say About Their Success
        </h1>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Real feedback from real clients who have transformed their HR operations with RadixHR. These testimonials reflect the genuine impact we've made on their businesses.
        </p>
      </div>

      <div class="testimonials-grid">
        <div
          v-for="(testimonial, index) in testimonials"
          :key="testimonial.id"
          class="testimonial-card"
          :class="'testimonial-' + (index + 1)"
        >
          <!-- Star Rating -->
          <div class="rating-section">
            <div class="stars">
              <font-awesome-icon
                v-for="star in 5"
                :key="star"
                :icon="['fas', 'star']"
                class="star"
                :class="star <= testimonial.rating ? 'filled' : 'empty'"
              />
            </div>
            <span class="rating-text">{{ testimonial.rating }}/5</span>
          </div>

          <!-- Testimonial Quote -->
          <blockquote class="testimonial-quote">
            <font-awesome-icon :icon="['fas', 'quote-left']" class="quote-icon" />
            <p>{{ testimonial.quote }}</p>
          </blockquote>

          <!-- Client Information -->
          <div class="client-info">
            <div class="client-avatar">
              <img :src="testimonial.avatar" :alt="testimonial.name" />
            </div>
            <div class="client-details">
              <h3 class="client-name">{{ testimonial.name }}</h3>
              <p class="client-position">{{ testimonial.position }}</p>
              <p class="client-company">{{ testimonial.company }}</p>
            </div>
            <div class="company-logo">
              <img :src="testimonial.companyLogo" :alt="testimonial.company + ' logo'" />
            </div>
          </div>

          <!-- Case Study Link -->
          <div class="case-study-link">
            <NuxtLink :to="testimonial.caseStudyUrl" class="view-case-study">
              <font-awesome-icon :icon="['fas', 'file-alt']" class="mr-2" />
              View Full Case Study
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </NuxtLink>
          </div>

          <!-- Success Metrics Highlight -->
          <!-- <div class="success-highlight">
            <div class="success-metric">
              <span class="metric-value">{{ testimonial.keyMetric.value }}</span>
              <span class="metric-label">{{ testimonial.keyMetric.label }}</span>
            </div>
          </div> -->
        </div>
      </div>

      <!-- Overall Satisfaction Stats -->
      <div class="satisfaction-stats">
        <div class="stats-container">
          <div class="stat-item">
            <div class="stat-number">98%</div>
            <div class="stat-label">Client Satisfaction</div>
            <div class="stat-description">Based on 50+ reviews</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">4.9</div>
            <div class="stat-label">Average Rating</div>
            <div class="stat-description">Out of 5 stars</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">95%</div>
            <div class="stat-label">Would Recommend</div>
            <div class="stat-description">To other businesses</div>
          </div>
          <div class="stat-item">
            <div class="stat-number">24</div>
            <div class="stat-label">Months Average</div>
            <div class="stat-description">Client relationship</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  data() {
    return {
      testimonials: [
        {
          id: 1,
          name: 'Ahmed Al-Rashid',
          position: 'CEO & Founder',
          company: 'TechFlow Solutions',
          quote: 'RadixHR transformed our HR operations completely. The automation saved us countless hours and the compliance features gave us peace of mind. We scaled from 50 to 300 employees seamlessly with their platform.',
          rating: 5,
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&w=100&h=100&fit=crop&crop=face',
          companyLogo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&w=80&h=80&fit=crop',
          caseStudyUrl: '/case-studies/techflow-solutions',
          keyMetric: { value: '70%', label: 'Time Saved' },
        },
        {
          id: 2,
          name: 'Sarah Johnson',
          position: 'HR Director',
          company: 'Al Barakat Manufacturing',
          quote: 'The payroll system is incredible. We went from spending 3 days on payroll to just 3 hours. Zero errors, 100% compliance, and our employees love the self-service portal. Best investment we\'ve made.',
          rating: 5,
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b047?ixlib=rb-4.0.3&w=100&h=100&fit=crop&crop=face',
          companyLogo: 'https://images.unsplash.com/photo-1541746972996-4e0b0f93e586?ixlib=rb-4.0.3&w=80&h=80&fit=crop',
          caseStudyUrl: '/case-studies/al-barakat-manufacturing',
          keyMetric: { value: '80%', label: 'Faster Processing' },
        },
        {
          id: 3,
          name: 'Dr. Fatima Hassan',
          position: 'Operations Manager',
          company: 'HealthCare Plus Clinic',
          quote: 'Going digital with RadixHR was the best decision for our clinic. The certification tracking, schedule management, and compliance features are exactly what healthcare businesses need.',
          rating: 5,
          avatar: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&w=100&h=100&fit=crop&crop=face',
          companyLogo: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&w=80&h=80&fit=crop',
          caseStudyUrl: '/case-studies/healthcare-plus-clinic',
          keyMetric: { value: '95%', label: 'Efficiency Gain' },
        },
        {
          id: 4,
          name: 'Mohammad Khalil',
          position: 'General Manager',
          company: 'RetailMax Stores',
          quote: 'Managing 15 locations was a nightmare before RadixHR. Now we have complete visibility, standardized processes, and our regional managers can focus on business growth instead of HR admin.',
          rating: 5,
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&w=100&h=100&fit=crop&crop=face',
          companyLogo: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&w=80&h=80&fit=crop',
          caseStudyUrl: '/case-studies/retailmax-stores',
          keyMetric: { value: '60%', label: 'Admin Time Saved' },
        },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
.testimonials {
  background: #f8fafc;
  padding: 100px 0;
}

.testimonials h2 {
  color: var(--primary-color);
  font-weight: 500;
}

.testimonials h1 {
  font-weight: 500;
  max-width: 600px;
  margin: 0 auto;
}

/* Testimonials Grid */
.testimonials-grid {
  @apply grid grid-cols-1 md:grid-cols-2 gap-8 mb-16;
}

.testimonial-card {
  @apply bg-white rounded-2xl p-8 shadow-lg border border-gray-100 transition-all duration-300 relative overflow-hidden;
  position: relative;
}

.testimonial-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(to right, var(--primary-color), #9333ea) !important;
}

.testimonial-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

/* Rating Section */
.rating-section {
  @apply flex items-center justify-between mb-6;
}

.stars {
  @apply flex;
}

.star {
  @apply text-lg mr-1;
}

.star.filled {
  color: #fbbf24;
}

.star.empty {
  color: #e5e7eb;
}

.rating-text {
  @apply text-sm font-semibold text-gray-600;
}

/* Testimonial Quote */
.testimonial-quote {
  @apply relative mb-8;
}

.quote-icon {
  @apply absolute -top-2 -left-2 text-3xl opacity-20;
  color: var(--primary-color);
}

.testimonial-quote p {
  @apply text-gray-700 leading-relaxed text-lg italic font-medium pl-8;
  line-height: 1.7;
}

/* Client Info */
.client-info {
  @apply flex items-center gap-4 mb-6;
}

.client-avatar {
  @apply w-16 h-16 rounded-full overflow-hidden;
}

.client-avatar img {
  @apply w-full h-full object-cover;
}

.client-details {
  @apply flex-1;
}

.client-name {
  @apply text-lg font-semibold text-gray-800 mb-1;
}

.client-position {
  @apply text-sm font-medium mb-1;
  color: #703a95;
}

.client-company {
  @apply text-sm text-gray-600;
}

.company-logo {
  @apply w-12 h-12 rounded-lg overflow-hidden bg-gray-50 flex items-center justify-center;
}

.company-logo img {
  @apply w-full h-full object-cover;
}

/* Case Study Link */
.case-study-link {
  @apply mb-6;
}

.view-case-study {
  @apply inline-flex items-center px-4 py-2 rounded-full text-sm font-medium text-white transition-all duration-300;
  background: linear-gradient(to right, var(--primary-color), #9333ea) !important;
}

.view-case-study:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(112, 58, 149, 0.3);
}

/* Success Highlight */
.success-highlight {
  @apply absolute top-4 right-4;
}

.success-metric {
  @apply flex flex-col items-center px-4 py-3 rounded-lg text-center;
  background: linear-gradient(135deg, #faf5ff, #ede9fe) !important;
  border: 1px solid #d8b4fe;
}

.metric-value {
  @apply text-2xl font-bold;
  color: #703a95;
}

.metric-label {
  @apply text-xs font-medium;
  color: #5b2d75;
}

/* Animation for testimonials */
.testimonial-1 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.1s;
  opacity: 0;
  transform: translateY(30px);
}

.testimonial-2 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.2s;
  opacity: 0;
  transform: translateY(30px);
}

.testimonial-3 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.3s;
  opacity: 0;
  transform: translateY(30px);
}

.testimonial-4 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.4s;
  opacity: 0;
  transform: translateY(30px);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Satisfaction Stats */
.satisfaction-stats {
  @apply bg-white rounded-2xl p-8 shadow-lg border border-gray-100;
}

.stats-container {
  @apply grid grid-cols-2 lg:grid-cols-4 gap-8;
}

.stat-item {
  @apply text-center;
}

.satisfaction-stats .stat-number {
  @apply text-4xl font-bold mb-2;
  color: #703a95 !important;
  background: none !important;
  background-image: none !important;
  -webkit-background-clip: initial !important;
  background-clip: initial !important;
  -webkit-text-fill-color: #703a95 !important;
  text-shadow: none !important;
}

/* Additional specificity for stat numbers */
.stat-item .stat-number {
  color: #703a95 !important;
  background: transparent !important;
  background-image: none !important;
  -webkit-text-fill-color: #703a95 !important;
}

.stats-container .stat-item .stat-number {
  color: #703a95 !important;
  background: transparent !important;
  background-image: none !important;
  -webkit-text-fill-color: #703a95 !important;
}

.stat-label {
  @apply text-lg font-semibold text-gray-800 mb-1;
}

.stat-description {
  @apply text-sm text-gray-600;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .testimonials {
    padding: 80px 0;
  }

  .testimonials h1 {
    font-size: 2rem;
  }

  .testimonials-grid {
    @apply grid-cols-1 gap-6;
  }

  .testimonial-card {
    @apply p-6;
  }

  .testimonial-quote p {
    @apply text-base pl-6;
  }

  .quote-icon {
    @apply text-2xl;
  }

  .client-info {
    @apply flex-col text-center gap-3;
  }

  .client-avatar {
    @apply w-12 h-12 mx-auto;
  }

  .success-highlight {
    @apply relative top-0 right-0 mt-4;
  }

  .success-metric {
    @apply w-full;
  }

  .stats-container {
    @apply grid-cols-1 gap-6;
  }

  .stat-number {
    @apply text-3xl;
  }
}

/* Force number visibility with maximum specificity */
div[class*="stat-number"],
span[class*="stat-number"],
.testimonials .stat-number,
.testimonials .satisfaction-stats .stat-number {
  color: #703a95 !important;
  background: none !important;
  background-image: none !important;
  background-clip: initial !important;
  -webkit-background-clip: initial !important;
  -webkit-text-fill-color: #703a95 !important;
}

@media screen and (max-width: 640px) {
  .testimonial-card {
    @apply p-4;
  }

  .rating-section {
    @apply flex-col gap-2;
  }

  .stats-container {
    @apply grid-cols-2 gap-4;
  }

  .stat-number {
    @apply text-2xl;
  }

  .stat-label {
    @apply text-base;
  }
}
</style>