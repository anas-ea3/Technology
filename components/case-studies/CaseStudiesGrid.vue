<template>
  <div class="case-study-grid">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Grid of Case Study Cards -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div
          v-for="(caseStudy, index) in caseStudies"
          :key="caseStudy.id"
          class="case-study-card"
          :class="'card-' + (index + 1)"
        >
          <!-- Company Logo -->
          <div class="card-header">
            <div class="company-logo">
              <img :src="caseStudy.logo" :alt="caseStudy.company + ' logo'" />
            </div>
            <div class="card-badges">
              <span class="industry-badge" :class="caseStudy.industryClass">
                <font-awesome-icon :icon="caseStudy.industryIcon" class="mr-1" />
                {{ caseStudy.industry }}
              </span>
              <span class="size-badge" :class="caseStudy.sizeClass">
                {{ caseStudy.size }}
              </span>
            </div>
          </div>

          <!-- Case Study Content -->
          <div class="card-content">
            <h3 class="case-title">{{ caseStudy.title }}</h3>
            <p class="company-info">
              <font-awesome-icon :icon="['fas', 'building']" class="mr-2" />
              {{ caseStudy.company }} • {{ caseStudy.location }}
            </p>

            <!-- Challenge & Solution Summary -->
            <div class="challenge-solution">
              <div class="challenge">
                <h4>Challenge</h4>
                <p>{{ caseStudy.challenge }}</p>
              </div>
              <div class="solution">
                <h4>Solution</h4>
                <p>{{ caseStudy.solution }}</p>
              </div>
            </div>

            <!-- Key Results -->
            <div class="results-section">
              <h4>Key Results</h4>
              <div class="results-grid">
                <div
                  v-for="result in caseStudy.results"
                  :key="result.metric"
                  class="result-item"
                >
                  <div class="result-number">{{ result.value }}</div>
                  <div class="result-label">{{ result.metric }}</div>
                </div>
              </div>
            </div>
          </div>

          <!-- Card Footer -->
          <div class="card-footer">
            <div class="read-time">
              <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
              {{ caseStudy.readTime }} min read
            </div>
            <button class="read-study-btn">
              <span>Read Full Study</span>
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </button>
          </div>

          <!-- Hover Overlay -->
          <div class="card-overlay">
            <div class="overlay-content">
              <h4>{{ caseStudy.company }}</h4>
              <p>{{ caseStudy.summary }}</p>
              <button class="overlay-btn">
                <font-awesome-icon :icon="['fas', 'external-link-alt']" class="mr-2" />
                View Details
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Load More Section -->
      <div class="load-more-section">
        <p class="showing-count">
          Showing {{ caseStudies.length }} of 50+ case studies
        </p>
        <button class="load-more-btn">
          <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
          Load More Case Studies
        </button>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CaseStudiesGrid',
  data() {
    return {
      caseStudies: [
        {
          id: 1,
          company: 'TechFlow Solutions',
          title: 'Scaling HR Operations from 50 to 300 Employees',
          industry: 'Technology',
          industryClass: 'tech',
          industryIcon: ['fas', 'laptop-code'],
          size: 'Mid-Market',
          sizeClass: 'medium',
          location: 'Dubai, UAE',
          challenge: 'Manual HR processes causing delays and compliance issues during rapid growth phase.',
          solution: 'Implemented RadixHR\'s automated workflows and compliance tracking system.',
          summary: 'Achieved 70% reduction in HR processing time while maintaining 100% compliance during 6x growth.',
          results: [
            { value: '70%', metric: 'Time Saved' },
            { value: '100%', metric: 'Compliance' },
            { value: '6x', metric: 'Growth Scale' },
          ],
          readTime: 5,
          logo: 'https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&w=100&h=100&fit=crop',
        },
        {
          id: 2,
          company: 'Al Barakat Manufacturing',
          title: 'Streamlining Payroll for 500+ Factory Workers',
          industry: 'Manufacturing',
          industryClass: 'manufacturing',
          industryIcon: ['fas', 'industry'],
          size: 'Enterprise',
          sizeClass: 'large',
          location: 'Abu Dhabi, UAE',
          challenge: 'Complex shift patterns and overtime calculations causing payroll errors and delays.',
          solution: 'Deployed RadixHR\'s advanced payroll system with shift management and automated calculations.',
          summary: 'Eliminated payroll errors and reduced processing time by 80% for 500+ employees.',
          results: [
            { value: '0', metric: 'Payroll Errors' },
            { value: '80%', metric: 'Faster Processing' },
            { value: '500+', metric: 'Employees' },
          ],
          readTime: 7,
          logo: 'https://images.unsplash.com/photo-1541746972996-4e0b0f93e586?ixlib=rb-4.0.3&w=100&h=100&fit=crop',
        },
        {
          id: 3,
          company: 'HealthCare Plus Clinic',
          title: 'Digital Transformation of HR Operations',
          industry: 'Healthcare',
          industryClass: 'healthcare',
          industryIcon: ['fas', 'hospital'],
          size: 'Small Business',
          sizeClass: 'small',
          location: 'Sharjah, UAE',
          challenge: 'Paper-based HR processes inefficient for managing medical staff schedules and certifications.',
          solution: 'Digitized HR operations with RadixHR\'s healthcare-specific modules and certification tracking.',
          summary: 'Went fully digital with 95% improvement in efficiency and automated compliance tracking.',
          results: [
            { value: '95%', metric: 'Efficiency Gain' },
            { value: '100%', metric: 'Digital' },
            { value: '24/7', metric: 'Access' },
          ],
          readTime: 4,
          logo: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?ixlib=rb-4.0.3&w=100&h=100&fit=crop',
        },
        {
          id: 4,
          company: 'RetailMax Stores',
          title: 'Multi-Location Employee Management Success',
          industry: 'Retail',
          industryClass: 'retail',
          industryIcon: ['fas', 'shopping-cart'],
          size: 'Mid-Market',
          sizeClass: 'medium',
          location: 'Dubai, UAE',
          challenge: 'Managing employees across 15 retail locations with inconsistent HR practices.',
          solution: 'Centralized HR operations using RadixHR\'s multi-location management system.',
          summary: 'Unified HR across 15 locations with real-time visibility and standardized processes.',
          results: [
            { value: '15', metric: 'Locations' },
            { value: '60%', metric: 'Admin Time Saved' },
            { value: '98%', metric: 'Staff Satisfaction' },
          ],
          readTime: 6,
          logo: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?ixlib=rb-4.0.3&w=100&h=100&fit=crop',
        },
        {
          id: 5,
          company: 'StartupHub Incubator',
          title: 'HR Setup for Growing Startup Portfolio',
          industry: 'Technology',
          industryClass: 'tech',
          industryIcon: ['fas', 'laptop-code'],
          size: 'Small Business',
          sizeClass: 'small',
          location: 'Dubai, UAE',
          challenge: 'Multiple startups needing quick HR setup without heavy infrastructure costs.',
          solution: 'Rapid deployment of RadixHR\'s scalable HR solution for startup ecosystem.',
          summary: 'Enabled 20+ startups to establish professional HR operations within days, not months.',
          results: [
            { value: '20+', metric: 'Startups' },
            { value: '3', metric: 'Days Setup' },
            { value: '40%', metric: 'Cost Savings' },
          ],
          readTime: 4,
          logo: 'https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&w=100&h=100&fit=crop',
        },
        {
          id: 6,
          company: 'Global Logistics Corp',
          title: 'Enterprise-Scale HR Transformation',
          industry: 'Logistics',
          industryClass: 'logistics',
          industryIcon: ['fas', 'truck'],
          size: 'Enterprise',
          sizeClass: 'large',
          location: 'Dubai, UAE',
          challenge: 'Legacy HR systems unable to handle complex logistics workforce and regulations.',
          solution: 'Complete HR system overhaul with RadixHR\'s enterprise platform and custom integrations.',
          summary: 'Transformed HR for 1000+ employees with advanced analytics and seamless integrations.',
          results: [
            { value: '1000+', metric: 'Employees' },
            { value: '50%', metric: 'Process Efficiency' },
            { value: '99.9%', metric: 'System Uptime' },
          ],
          readTime: 8,
          logo: 'https://images.unsplash.com/photo-1566492031773-4f4e44671d66?ixlib=rb-4.0.3&w=100&h=100&fit=crop',
        },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
.case-study-grid {
  background: white;
  padding: 80px 0;
}

/* Case Study Cards */
.case-study-card {
  @apply relative bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-all duration-300;
  @apply flex flex-col;
  background: white;
  border-radius: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  border: 1px solid #f3f4f6;
  overflow: hidden;
  transition: all 0.3s ease;
  position: relative;
  min-height: 700px;
}

/* Removed hover effects for better readability */

/* Card Header */
.card-header {
  @apply p-6 pb-4 flex items-start justify-between;
}

.company-logo {
  @apply w-16 h-16 rounded-full overflow-hidden bg-gray-100 flex items-center justify-center;
}

.company-logo img {
  @apply w-full h-full object-cover;
}

.card-badges {
  @apply flex flex-col gap-2;
}

.industry-badge {
  @apply px-3 py-1 rounded-full text-xs font-medium flex items-center;
}

.industry-badge.tech {
  @apply bg-blue-100 text-blue-700;
}

.industry-badge.manufacturing {
  @apply bg-orange-100 text-orange-700;
}

.industry-badge.healthcare {
  @apply bg-green-100 text-green-700;
}

.industry-badge.retail {
  @apply bg-purple-100 text-purple-700;
}

.industry-badge.logistics {
  @apply bg-gray-100 text-gray-700;
}

.size-badge {
  @apply px-3 py-1 rounded-full text-xs font-medium text-center;
}

.size-badge.small {
  @apply bg-green-50 text-green-600 border border-green-200;
}

.size-badge.medium {
  @apply bg-blue-50 text-blue-600 border border-blue-200;
}

.size-badge.large {
  @apply bg-purple-50 text-purple-600 border border-purple-200;
}

/* Card Content */
.card-content {
  @apply px-6 pb-4 flex-1 flex flex-col;
}

.case-title {
  @apply text-xl font-semibold text-gray-800 mb-3 leading-tight;
}

.company-info {
  @apply text-sm text-gray-600 mb-4 flex items-center;
}

.challenge-solution {
  @apply mb-6 space-y-4;
}

.challenge,
.solution {
  @apply p-4 rounded-lg;
}

.challenge {
  @apply bg-red-50 border-l-4 border-red-400;
}

.solution {
  @apply bg-green-50 border-l-4 border-green-400;
}

.challenge h4,
.solution h4 {
  @apply text-sm font-semibold mb-2;
}

.challenge h4 {
  @apply text-red-700;
}

.solution h4 {
  @apply text-green-700;
}

.challenge p,
.solution p {
  @apply text-sm text-gray-600 leading-relaxed;
}

/* Results Section */
.results-section {
  @apply mb-4 mt-auto;
}

.results-section h4 {
  @apply text-sm font-semibold text-gray-800 mb-3;
}

.results-grid {
  @apply grid grid-cols-3 gap-4;
}

.result-item {
  @apply text-center p-3 rounded-lg;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9) !important;
  border: 1px solid #e2e8f0;
}

.case-study-card .result-number {
  @apply text-2xl font-bold mb-1;
  color: #703a95 !important;
  background: none !important;
  background-image: none !important;
  -webkit-background-clip: initial !important;
  background-clip: initial !important;
  -webkit-text-fill-color: #703a95 !important;
  text-shadow: none !important;
}

/* Additional specificity for result numbers */
.result-number {
  color: #703a95 !important;
  background: transparent !important;
  background-image: none !important;
  -webkit-text-fill-color: #703a95 !important;
}

.result-item .result-number {
  color: #703a95 !important;
  background: transparent !important;
  background-image: none !important;
  -webkit-text-fill-color: #703a95 !important;
}

.result-label {
  @apply text-xs text-gray-600 font-medium;
}

/* Card Footer */
.card-footer {
  @apply px-6 py-4 bg-gray-50 flex items-center justify-between border-t border-gray-100 mt-auto;
}

.read-time {
  @apply text-xs text-gray-500 flex items-center;
}

.read-study-btn {
  @apply px-4 py-2 rounded-full text-sm font-medium text-white transition-all duration-300 flex items-center;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
}

.read-study-btn:hover {
  background: rgba(112, 58, 149, 0.8) !important;
  transform: translateY(-2px);
}

/* Card Overlay - Disabled for better readability */
.card-overlay {
  display: none;
}

.overlay-content {
  @apply text-center text-white;
}

.overlay-content h4 {
  @apply text-xl font-bold mb-3;
}

.overlay-content p {
  @apply text-sm text-gray-200 mb-6 leading-relaxed;
}

.overlay-btn {
  @apply px-6 py-3 bg-white text-purple-700 rounded-full font-semibold text-sm transition-all duration-300 flex items-center mx-auto;
}

.overlay-btn:hover {
  background: rgba(255, 255, 255, 0.9) !important;
}

.overlay-btn:hover {
  transform: scale(1.05);
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.3);
}

/* Load More Section */
.load-more-section {
  @apply text-center mt-16;
}

.showing-count {
  @apply text-gray-600 mb-6;
}

.load-more-btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 flex items-center mx-auto;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
  color: white;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.3);
}

.load-more-btn:hover {
  background: rgba(112, 58, 149, 0.8) !important;
  transform: translateY(-2px);
}

/* Card Animation Delays */
.card-1 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.1s;
  opacity: 0;
  transform: translateY(30px);
}

.card-2 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.2s;
  opacity: 0;
  transform: translateY(30px);
}

.card-3 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.3s;
  opacity: 0;
  transform: translateY(30px);
}

.card-4 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.4s;
  opacity: 0;
  transform: translateY(30px);
}

.card-5 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.5s;
  opacity: 0;
  transform: translateY(30px);
}

.card-6 {
  animation: fadeInUp 0.6s ease-out forwards;
  animation-delay: 0.6s;
  opacity: 0;
  transform: translateY(30px);
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
/* Force number visibility with maximum specificity */
div[class*="result-number"],
span[class*="result-number"],
.case-study-grid .result-number,
.results-grid .result-number {
  color: #703a95 !important;
  background: none !important;
  background-image: none !important;
  background-clip: initial !important;
  -webkit-background-clip: initial !important;
  -webkit-text-fill-color: #703a95 !important;
}

@media screen and (max-width: 768px) {
  .case-study-grid {
    padding: 60px 0;
  }

  .case-study-card {
    margin-bottom: 1.5rem;
  }

  .card-header {
    @apply flex-col gap-4;
  }

  .card-badges {
    @apply flex-row gap-2;
  }

  .results-grid {
    @apply grid-cols-1 gap-2;
  }

  .result-item {
    @apply p-2;
  }

  .result-number {
    @apply text-lg;
  }

  .card-footer {
    @apply flex-col gap-3;
  }

  .read-study-btn {
    @apply w-full justify-center;
  }

  .case-title {
    @apply text-lg;
  }

  .challenge-solution {
    @apply space-y-3;
  }

  .challenge,
  .solution {
    @apply p-3;
  }
}

@media screen and (max-width: 640px) {
  .card-content {
    @apply px-4;
  }

  .card-header {
    @apply p-4;
  }

  .card-footer {
    @apply px-4;
  }

  .company-logo {
    @apply w-12 h-12;
  }

  .case-title {
    @apply text-base;
  }
}
</style>