<template>
  <div class="ai-testimonials-section py-20 bg-gradient-to-br from-gray-50 to-primary/5">
    <div class="container mx-auto px-4">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-block px-6 py-3 rounded-full bg-primary/10 border border-primary/20 mb-6">
          <span class="text-primary font-medium flex items-center">
            <font-awesome-icon :icon="['fas', 'users']" class="mr-2" />
            Customer Success Stories
          </span>
        </div>
        <h2 class="text-4xl lg:text-6xl font-bold mb-6 text-gray-900">
          Trusted by 
          <span class="bg-clip-text text-transparent" style="background: linear-gradient(135deg, #703a95 0%, #532b6e 100%) !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">Industry Leaders</span>
        </h2>
        <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
          See how organizations across industries are transforming their HR operations with AI Employee
        </p>
      </div>

      <!-- Featured Testimonial -->
      <div class="featured-testimonial bg-white rounded-3xl p-8 lg:p-12 mb-16 shadow-xl border border-primary/10">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div class="testimonial-content">
            <div class="quote-icon mb-6">
              <font-awesome-icon :icon="['fas', 'quote-left']" class="text-4xl text-primary/20" />
            </div>
            <blockquote class="text-2xl lg:text-3xl font-light text-gray-800 mb-8 leading-relaxed">
              "AI Employee has revolutionized our HR operations. We've reduced processing time by 90% and eliminated human errors completely. It's like having a super-powered HR team member who never sleeps."
            </blockquote>
            <div class="testimonial-author">
              <div class="author-info">
                <h4 class="author-name">Sarah Al-Mahmoud</h4>
                <p class="author-title">Head of People Operations</p>
                <p class="author-company">Emirates Technology Solutions</p>
              </div>
              <div class="company-logo">
                <div class="logo-placeholder">ETS</div>
              </div>
            </div>
            <div class="testimonial-stats mt-8">
              <div class="stat-item">
                <div class="stat-number">90%</div>
                <div class="stat-label">Time Saved</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">0</div>
                <div class="stat-label">Processing Errors</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">500+</div>
                <div class="stat-label">Employees</div>
              </div>
            </div>
          </div>
          
          <div class="testimonial-visual">
            <div class="results-dashboard">
              <div class="dashboard-header">
                <h4 class="dashboard-title">ETS Results Dashboard</h4>
                <span class="live-indicator">
                  <span class="live-dot"></span>
                  Live Data
                </span>
              </div>
              <div class="dashboard-content">
                <div class="metric-card">
                  <div class="metric-icon efficiency">
                    <font-awesome-icon :icon="['fas', 'shield']" />
                  </div>
                  <div class="metric-details">
                    <div class="metric-value">95%</div>
                    <div class="metric-name">Efficiency Gain</div>
                  </div>
                </div>
                <div class="metric-card">
                  <div class="metric-icon cost">
                    <font-awesome-icon :icon="['fas', 'chart-line']" />
                  </div>
                  <div class="metric-details">
                    <div class="metric-value">$75K</div>
                    <div class="metric-name">Annual Savings</div>
                  </div>
                </div>
                <div class="metric-card">
                  <div class="metric-icon satisfaction">
                    <font-awesome-icon :icon="['fas', 'heart']" />
                  </div>
                  <div class="metric-details">
                    <div class="metric-value">98%</div>
                    <div class="metric-name">Employee Satisfaction</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Testimonials Grid -->
      <div class="testimonials-grid grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div class="testimonial-card" v-for="testimonial in testimonials" :key="testimonial.id">
          <div class="card-header">
            <div class="rating">
              <font-awesome-icon 
                v-for="n in 5" 
                :key="n" 
                :icon="['fas', 'star']" 
                class="star"
              />
            </div>
            <div class="testimonial-text">{{ testimonial.text }}</div>
          </div>
          <div class="card-footer">
            <div class="author-avatar" :style="{ background: testimonial.avatarColor }">
              {{ testimonial.initials }}
            </div>
            <div class="author-details">
              <div class="author-name">{{ testimonial.name }}</div>
              <div class="author-role">{{ testimonial.role }}</div>
              <div class="company-name">{{ testimonial.company }}</div>
            </div>
            <div class="company-size">{{ testimonial.size }}</div>
          </div>
          <div class="impact-metrics">
            <div class="impact-item" v-for="metric in testimonial.metrics" :key="metric.label">
              <span class="impact-value">{{ metric.value }}</span>
              <span class="impact-label">{{ metric.label }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Industry Breakdown -->
      <div class="industry-section bg-white rounded-3xl p-8 lg:p-12 shadow-xl border border-primary/10">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-900 mb-4">Trusted Across Industries</h3>
          <p class="text-gray-600 max-w-2xl mx-auto">
            AI Employee adapts to the unique needs of every industry, delivering specialized solutions for diverse business requirements
          </p>
        </div>

        <div class="industry-grid">
          <div class="industry-item" v-for="industry in industries" :key="industry.name">
            <div class="industry-icon" :style="{ background: industry.gradient }">
              <font-awesome-icon :icon="industry.icon" />
            </div>
            <h4 class="industry-name">{{ industry.name }}</h4>
            <div class="industry-stats">
              <div class="industry-stat">
                <span class="stat-number">{{ industry.clients }}+</span>
                <span class="stat-label">Clients</span>
              </div>
              <div class="industry-stat">
                <span class="stat-number">{{ industry.satisfaction }}%</span>
                <span class="stat-label">Satisfaction</span>
              </div>
            </div>
            <div class="use-cases">
              <div class="use-case" v-for="useCase in industry.useCases" :key="useCase">
                {{ useCase }}
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Trust Indicators -->
      <div class="trust-indicators mt-16">
        <div class="text-center mb-12">
          <h3 class="text-2xl font-bold text-gray-900 mb-4">Recognized Excellence</h3>
        </div>
        <div class="awards-grid">
          <div class="award-item">
            <div class="award-icon">🏆</div>
            <div class="award-details">
              <div class="award-name">Best AI Innovation 2024</div>
              <div class="award-org">HR Tech Awards</div>
            </div>
          </div>
          <div class="award-item">
            <div class="award-icon">⭐</div>
            <div class="award-details">
              <div class="award-name">Top Rated HR Solution</div>
              <div class="award-org">G2 Reviews</div>
            </div>
          </div>
          <div class="award-item">
            <div class="award-icon">🔒</div>
            <div class="award-details">
              <div class="award-name">SOC 2 Certified</div>
              <div class="award-org">Security & Compliance</div>
            </div>
          </div>
          <div class="award-item">
            <div class="award-icon">🌟</div>
            <div class="award-details">
              <div class="award-name">Customer Choice 2024</div>
              <div class="award-org">Industry Excellence</div>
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
  name: 'AiEmployeeTestimonials',
  data() {
    return {
      testimonials: [
        {
          id: 1,
          text: "The AI Employee handles our entire leave management process. What used to take days now happens in minutes with perfect accuracy.",
          name: "Ahmed Hassan",
          role: "HR Director",
          company: "Dubai Financial Group",
          size: "800+ employees",
          initials: "AH",
          avatarColor: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
          metrics: [
            { value: "3 min", label: "Avg. Processing" },
            { value: "99.9%", label: "Accuracy" }
          ]
        },
        {
          id: 2,
          text: "Our recruitment process is now 5x faster. AI Employee screens candidates and schedules interviews automatically.",
          name: "Fatima Al-Zahra",
          role: "Talent Acquisition Lead",
          company: "Abu Dhabi Motors",
          size: "1200+ employees",
          initials: "FZ",
          avatarColor: "linear-gradient(135deg, #10b981, #059669)",
          metrics: [
            { value: "5x", label: "Faster Hiring" },
            { value: "85%", label: "Match Quality" }
          ]
        },
        {
          id: 3,
          text: "Employee queries are answered instantly 24/7. Our team satisfaction scores have never been higher.",
          name: "Michael Rodriguez",
          role: "People Operations Manager",
          company: "Global Tech Solutions",
          size: "500+ employees",
          initials: "MR",
          avatarColor: "linear-gradient(135deg, #f59e0b, #d97706)",
          metrics: [
            { value: "24/7", label: "Availability" },
            { value: "96%", label: "Satisfaction" }
          ]
        }
      ],
      industries: [
        {
          name: "Technology",
          icon: ['fas', 'laptop-code'],
          gradient: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
          clients: 150,
          satisfaction: 98,
          useCases: ["Agile HR", "Remote Work", "Talent Pipeline"]
        },
        {
          name: "Healthcare",
          icon: ['fas', 'heart'],
          gradient: "linear-gradient(135deg, #ef4444, #dc2626)",
          clients: 120,
          satisfaction: 97,
          useCases: ["Shift Management", "Compliance", "Staff Scheduling"]
        },
        {
          name: "Finance",
          icon: ['fas', 'chart-line'],
          gradient: "linear-gradient(135deg, #10b981, #059669)",
          clients: 90,
          satisfaction: 99,
          useCases: ["Risk Assessment", "Audit Trails", "Regulatory Compliance"]
        },
        {
          name: "Manufacturing",
          icon: ['fas', 'industry'],
          gradient: "linear-gradient(135deg, #f59e0b, #d97706)",
          clients: 80,
          satisfaction: 95,
          useCases: ["Safety Monitoring", "Skills Tracking", "Production Planning"]
        },
        {
          name: "Education",
          icon: ['fas', 'graduation-cap'],
          gradient: "linear-gradient(135deg, #8b5cf6, #7c3aed)",
          clients: 60,
          satisfaction: 96,
          useCases: ["Faculty Management", "Student Services", "Academic Planning"]
        },
        {
          name: "Retail",
          icon: ['fas', 'cart-shopping'],
          gradient: "linear-gradient(135deg, #ec4899, #be185d)",
          clients: 100,
          satisfaction: 94,
          useCases: ["Seasonal Staffing", "Customer Service", "Inventory Management"]
        }
      ]
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Featured Testimonial */
.featured-testimonial {
  position: relative;
  overflow: hidden;
}

.quote-icon {
  position: relative;
}

.testimonial-author {
  @apply flex items-center justify-between;
}

.author-info {
  @apply flex-1;
}

.author-name {
  @apply text-xl font-bold text-gray-900 mb-1;
}

.author-title {
  @apply text-primary font-semibold mb-1;
}

.author-company {
  @apply text-gray-600;
}

.company-logo {
  @apply ml-8;
}

.logo-placeholder {
  @apply w-16 h-16 rounded-xl flex items-center justify-center text-white font-bold text-lg;
  background: linear-gradient(135deg, var(--primary-color), var(--primary-dark));
}

.testimonial-stats {
  @apply flex gap-8 pt-8 border-t border-gray-200;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply text-3xl font-bold text-primary mb-1;
}

.stat-label {
  @apply text-gray-600 text-sm;
}

/* Results Dashboard */
.results-dashboard {
  @apply bg-gray-50 rounded-2xl p-6;
}

.dashboard-header {
  @apply flex items-center justify-between mb-6;
}

.dashboard-title {
  @apply font-bold text-gray-800;
}

.live-indicator {
  @apply flex items-center text-sm text-green-600;
}

.live-dot {
  @apply w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse;
}

.dashboard-content {
  @apply space-y-4;
}

.metric-card {
  @apply flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-200;
}

.metric-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
}

.efficiency {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.cost {
  background: linear-gradient(135deg, #10b981, #059669);
}

.satisfaction {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.metric-details {
  @apply flex-1;
}

.metric-value {
  @apply text-2xl font-bold text-gray-900;
}

.metric-name {
  @apply text-gray-600 text-sm;
}

/* Testimonials Grid */
.testimonial-card {
  @apply bg-white rounded-2xl p-6 shadow-lg border border-gray-100 transition-all duration-300;
}

.testimonial-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.card-header {
  @apply mb-6;
}

.rating {
  @apply flex gap-1 mb-4;
}

.star {
  @apply text-yellow-400;
}

.testimonial-text {
  @apply text-gray-700 leading-relaxed italic;
}

.card-footer {
  @apply flex items-center gap-4 pb-4 border-b border-gray-200;
}

.author-avatar {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold flex-shrink-0;
}

.author-details {
  @apply flex-1;
}

.author-name {
  @apply font-semibold text-gray-900 text-sm;
}

.author-role {
  @apply text-primary text-xs font-medium;
}

.company-name {
  @apply text-gray-600 text-xs;
}

.company-size {
  @apply text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded;
}

.impact-metrics {
  @apply flex gap-6 pt-4;
}

.impact-item {
  @apply text-center;
}

.impact-value {
  @apply block font-bold text-primary;
}

.impact-label {
  @apply text-xs text-gray-600;
}

/* Industry Section */
.industry-grid {
  @apply grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8;
}

.industry-item {
  @apply text-center p-6 rounded-2xl bg-gray-50 transition-all duration-300;
}

.industry-item:hover {
  @apply bg-white shadow-lg transform translate-y-2;
}

.industry-icon {
  @apply w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-2xl;
}

.industry-name {
  @apply text-xl font-bold text-gray-900 mb-4;
}

.industry-stats {
  @apply flex justify-center gap-6 mb-4;
}

.industry-stat {
  @apply text-center;
}

.stat-number {
  @apply block text-lg font-bold text-primary;
}

.stat-label {
  @apply text-xs text-gray-600;
}

.use-cases {
  @apply flex flex-wrap gap-2 justify-center;
}

.use-case {
  @apply text-xs text-primary px-2 py-1 rounded;
  background-color: rgba(112, 58, 149, 0.1);
}

/* Trust Indicators */
.awards-grid {
  @apply grid grid-cols-2 lg:grid-cols-4 gap-6;
}

.award-item {
  @apply flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-200 transition-all duration-300;
}

.award-item:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.1);
}

.award-icon {
  @apply text-3xl flex-shrink-0;
}

.award-details {
  @apply flex-1;
}

.award-name {
  @apply font-semibold text-gray-900 text-sm mb-1;
}

.award-org {
  @apply text-gray-600 text-xs;
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .grid.grid-cols-1.lg\\:grid-cols-2 {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 2rem;
  }
  
  .testimonial-stats {
    flex-wrap: wrap;
    gap: 1rem;
  }
  
  .industry-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media screen and (max-width: 768px) {
  .ai-testimonials-section h2 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
  
  .featured-testimonial {
    padding: 1rem;
  }
  
  .testimonial-author {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }
  
  .company-logo {
    margin-left: 0;
  }
  
  .testimonials-grid {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1.5rem;
  }
  
  .industry-grid {
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
  
  .awards-grid {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1rem;
  }
  
  .award-item {
    padding: 0.75rem;
  }
}
</style>