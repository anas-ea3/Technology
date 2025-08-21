<template>
  <div class="customers-testimonials-section py-16 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="section-header text-center mb-12">
        <h2 class="section-title text-3xl lg:text-4xl font-bold text-gray-800 mb-4">
          What Our Customers Say
        </h2>
        <p class="section-description text-gray-600 max-w-2xl mx-auto text-lg">
          Hear directly from organizations who have transformed their HR operations with RadixHR
        </p>
      </div>

      <!-- Testimonials Grid -->
      <div class="testimonials-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Testimonial 1 -->
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="star-rating">
              <font-awesome-icon v-for="i in 5" :key="i" :icon="['fas', 'star']" class="star-icon" />
            </div>
            <div class="company-logo">
              <span class="logo-text">TechVision</span>
            </div>
          </div>
          <div class="testimonial-content">
            <p class="testimonial-text">
              "RadixHR completely transformed our HR processes. The AI-powered insights helped us reduce employee turnover by 40% and streamline our onboarding process."
            </p>
          </div>
          <div class="testimonial-footer">
            <div class="client-photo">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                alt="Khalid Al-Mahmoud"
                class="client-image"
              />
            </div>
            <div class="client-info">
              <div class="client-name">Khalid Al-Mahmoud</div>
              <div class="client-title">CTO, TechVision Solutions</div>
              <div class="client-industry">Information Technology</div>
            </div>
          </div>
        </div>

        <!-- Testimonial 2 -->
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="star-rating">
              <font-awesome-icon v-for="i in 5" :key="i" :icon="['fas', 'star']" class="star-icon" />
            </div>
            <div class="company-logo manufacturing">
              <span class="logo-text">EMC</span>
            </div>
          </div>
          <div class="testimonial-content">
            <p class="testimonial-text">
              "The payroll automation saved us 60 hours per month. Employee satisfaction increased dramatically after implementing the self-service portal."
            </p>
          </div>
          <div class="testimonial-footer">
            <div class="client-photo">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616b612b524?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                alt="Fatima Al-Zahra"
                class="client-image"
              />
            </div>
            <div class="client-info">
              <div class="client-name">Fatima Al-Zahra</div>
              <div class="client-title">HR Director, Emirates Manufacturing</div>
              <div class="client-industry">Manufacturing</div>
            </div>
          </div>
        </div>

        <!-- Testimonial 3 -->
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="star-rating">
              <font-awesome-icon v-for="i in 5" :key="i" :icon="['fas', 'star']" class="star-icon" />
            </div>
            <div class="company-logo healthcare">
              <span class="logo-text">MHG</span>
            </div>
          </div>
          <div class="testimonial-content">
            <p class="testimonial-text">
              "Staff scheduling became effortless with RadixHR. We achieved 99.5% attendance accuracy and reduced scheduling conflicts by 85%."
            </p>
          </div>
          <div class="testimonial-footer">
            <div class="client-photo">
              <img
                src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                alt="Dr. Ahmed Hassan"
                class="client-image"
              />
            </div>
            <div class="client-info">
              <div class="client-name">Dr. Ahmed Hassan</div>
              <div class="client-title">Operations Manager, Medical Health Group</div>
              <div class="client-industry">Healthcare</div>
            </div>
          </div>
        </div>

        <!-- Testimonial 4 -->
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="star-rating">
              <font-awesome-icon v-for="i in 5" :key="i" :icon="['fas', 'star']" class="star-icon" />
            </div>
            <div class="company-logo education">
              <span class="logo-text">EAU</span>
            </div>
          </div>
          <div class="testimonial-content">
            <p class="testimonial-text">
              "Managing 400+ faculty members became seamless. The compliance tracking features ensured we never missed any regulatory requirements."
            </p>
          </div>
          <div class="testimonial-footer">
            <div class="client-photo">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                alt="Prof. Omar Al-Rashid"
                class="client-image"
              />
            </div>
            <div class="client-info">
              <div class="client-name">Prof. Omar Al-Rashid</div>
              <div class="client-title">Dean of Administration, Emirates American University</div>
              <div class="client-industry">Education</div>
            </div>
          </div>
        </div>

        <!-- Testimonial 5 -->
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="star-rating">
              <font-awesome-icon v-for="i in 5" :key="i" :icon="['fas', 'star']" class="star-icon" />
            </div>
            <div class="company-logo retail">
              <span class="logo-text">GRG</span>
            </div>
          </div>
          <div class="testimonial-content">
            <p class="testimonial-text">
              "Multi-location management became a breeze. We can now track performance across 15 stores in real-time and manage seasonal staff efficiently."
            </p>
          </div>
          <div class="testimonial-footer">
            <div class="client-photo">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                alt="Mariam Al-Suwaidi"
                class="client-image"
              />
            </div>
            <div class="client-info">
              <div class="client-name">Mariam Al-Suwaidi</div>
              <div class="client-title">Regional HR Manager, Gulf Retail Group</div>
              <div class="client-industry">Retail</div>
            </div>
          </div>
        </div>

        <!-- Testimonial 6 -->
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="star-rating">
              <font-awesome-icon v-for="i in 5" :key="i" :icon="['fas', 'star']" class="star-icon" />
            </div>
            <div class="company-logo finance">
              <span class="logo-text">DIF</span>
            </div>
          </div>
          <div class="testimonial-content">
            <p class="testimonial-text">
              "Regulatory compliance became automated. RadixHR helped us maintain 100% compliance with financial sector regulations while improving efficiency."
            </p>
          </div>
          <div class="testimonial-footer">
            <div class="client-photo">
              <img
                src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                alt="Saeed Al-Maktoum"
                class="client-image"
              />
            </div>
            <div class="client-info">
              <div class="client-name">Saeed Al-Maktoum</div>
              <div class="client-title">Compliance Officer, Dubai Investment Fund</div>
              <div class="client-industry">Financial Services</div>
            </div>
          </div>
        </div>

        <!-- Testimonial 7 -->
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="star-rating">
              <font-awesome-icon v-for="i in 5" :key="i" :icon="['fas', 'star']" class="star-icon" />
            </div>
            <div class="company-logo construction">
              <span class="logo-text">UBC</span>
            </div>
          </div>
          <div class="testimonial-content">
            <p class="testimonial-text">
              "Project-based team management became effortless. Safety protocol tracking and equipment management features are exceptional."
            </p>
          </div>
          <div class="testimonial-footer">
            <div class="client-photo">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                alt="Ali Al-Mansouri"
                class="client-image"
              />
            </div>
            <div class="client-info">
              <div class="client-name">Ali Al-Mansouri</div>
              <div class="client-title">Project Manager, United Building Contractors</div>
              <div class="client-industry">Construction</div>
            </div>
          </div>
        </div>

        <!-- Testimonial 8 -->
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="star-rating">
              <font-awesome-icon v-for="i in 5" :key="i" :icon="['fas', 'star']" class="star-icon" />
            </div>
            <div class="company-logo nonprofit">
              <span class="logo-text">ECF</span>
            </div>
          </div>
          <div class="testimonial-content">
            <p class="testimonial-text">
              "Volunteer management and grant compliance tracking made our operations so much smoother. Impact reporting became automated and accurate."
            </p>
          </div>
          <div class="testimonial-footer">
            <div class="client-photo">
              <img
                src="https://images.unsplash.com/photo-1494790108755-2616b612b524?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                alt="Aisha Al-Qasimi"
                class="client-image"
              />
            </div>
            <div class="client-info">
              <div class="client-name">Aisha Al-Qasimi</div>
              <div class="client-title">Executive Director, Emirates Community Foundation</div>
              <div class="client-industry">Non-Profit</div>
            </div>
          </div>
        </div>

        <!-- Testimonial 9 -->
        <div class="testimonial-card">
          <div class="testimonial-header">
            <div class="star-rating">
              <font-awesome-icon v-for="i in 5" :key="i" :icon="['fas', 'star']" class="star-icon" />
            </div>
            <div class="company-logo tech">
              <span class="logo-text">ISG</span>
            </div>
          </div>
          <div class="testimonial-content">
            <p class="testimonial-text">
              "The analytics and reporting features provided insights we never had before. Performance management became data-driven and objective."
            </p>
          </div>
          <div class="testimonial-footer">
            <div class="client-photo">
              <img
                src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80"
                alt="Hassan Al-Redha"
                class="client-image"
              />
            </div>
            <div class="client-info">
              <div class="client-name">Hassan Al-Redha</div>
              <div class="client-title">VP of Operations, Innovation Software Group</div>
              <div class="client-industry">Information Technology</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Testimonial Summary -->
      <div class="testimonial-summary mt-16 text-center">
        <div class="summary-card bg-white rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
          <div class="summary-stats grid grid-cols-1 md:grid-cols-4 gap-6">
            <div class="summary-stat">
              <div class="summary-number">4.9/5</div>
              <div class="summary-label">Average Rating</div>
            </div>
            <div class="summary-stat">
              <div class="summary-number">98%</div>
              <div class="summary-label">Customer Satisfaction</div>
            </div>
            <div class="summary-stat">
              <div class="summary-number">95%</div>
              <div class="summary-label">Would Recommend</div>
            </div>
            <div class="summary-stat">
              <div class="summary-number">24/7</div>
              <div class="summary-label">Support Rating</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CustomersTestimonials',
})
</script>

<style lang="postcss" scoped>
/* Section Header */
.section-header {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

/* Testimonials Grid */
.testimonials-grid {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 0.2s;
}

.testimonial-card {
  @apply bg-white rounded-xl shadow-lg p-6 transition-all duration-300 hover:shadow-xl;
  border: 1px solid #f3f4f6;
  opacity: 0;
  transform: translateY(20px);
  animation: slideInUp 0.6s ease-out forwards;
}

.testimonial-card:nth-child(1) { animation-delay: 0.1s; }
.testimonial-card:nth-child(2) { animation-delay: 0.2s; }
.testimonial-card:nth-child(3) { animation-delay: 0.3s; }
.testimonial-card:nth-child(4) { animation-delay: 0.4s; }
.testimonial-card:nth-child(5) { animation-delay: 0.5s; }
.testimonial-card:nth-child(6) { animation-delay: 0.6s; }
.testimonial-card:nth-child(7) { animation-delay: 0.7s; }
.testimonial-card:nth-child(8) { animation-delay: 0.8s; }
.testimonial-card:nth-child(9) { animation-delay: 0.9s; }

.testimonial-card:hover {
  transform: translateY(-5px);
}

.testimonial-header {
  @apply flex items-center justify-between mb-4;
}

.star-rating {
  @apply flex space-x-1;
}

.star-icon {
  @apply text-yellow-400 text-sm;
}

.company-logo {
  @apply w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-sm;
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.company-logo.manufacturing {
  background: linear-gradient(135deg, #10b981, #059669) !important;
}

.company-logo.healthcare {
  background: linear-gradient(135deg, #ef4444, #dc2626) !important;
}

.company-logo.education {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;
}

.company-logo.retail {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
}

.company-logo.finance {
  background: linear-gradient(135deg, #06b6d4, #0891b2) !important;
}

.company-logo.construction {
  background: linear-gradient(135deg, #f97316, #ea580c) !important;
}

.company-logo.nonprofit {
  background: linear-gradient(135deg, #ec4899, #db2777) !important;
}

.company-logo.tech {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;
}

.logo-text {
  @apply text-sm font-bold;
}

.testimonial-content {
  @apply mb-6;
}

.testimonial-text {
  @apply text-gray-700 leading-relaxed italic;
}

.testimonial-footer {
  @apply flex items-center space-x-4;
}

.client-photo {
  @apply flex-shrink-0;
}

.client-image {
  @apply w-12 h-12 rounded-full object-cover border-2 border-gray-100;
}

.client-info {
  @apply flex-1;
}

.client-name {
  @apply font-semibold text-gray-800 text-sm;
}

.client-title {
  @apply text-sm text-gray-600;
}

.client-industry {
  @apply text-xs;
  color: #703a95;
}

/* Testimonial Summary */
.testimonial-summary {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
  animation-delay: 1.2s;
}

.summary-card {
  border: 1px solid #f3f4f6;
}

.summary-stat {
  @apply text-center;
}

.summary-number {
  @apply text-3xl font-bold mb-2;
  color: #703a95;
}

.summary-label {
  @apply text-sm font-medium text-gray-600;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .testimonials-grid {
    @apply grid-cols-1 gap-6;
  }

  .testimonial-card {
    @apply p-4;
  }

  .testimonial-header {
    @apply flex-col items-start space-y-2;
  }

  .company-logo {
    @apply w-10 h-10 text-xs;
  }

  .testimonial-footer {
    @apply space-x-3;
  }

  .client-image {
    @apply w-10 h-10;
  }

  .summary-stats {
    @apply grid-cols-2 gap-4;
  }

  .summary-number {
    @apply text-2xl;
  }

  .section-title {
    @apply text-2xl lg:text-3xl;
  }
}
</style>