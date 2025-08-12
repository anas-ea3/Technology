<template>
  <section class="self-service-testimonials py-20 bg-gradient-to-b from-gray-50 to-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-amber-100 to-orange-100 text-amber-600 px-6 py-3 rounded-full inline-block mb-6 border border-amber-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'star']"
              class="mr-2 text-amber-500"
            />
            <span class="font-medium">Customer Success</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          What Our Clients Say About
          <span
            class="text-gradient bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent"
          >
            Self-Service
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Real testimonials from companies that transformed their HR operations 
          with RadixHR's Self-Service Portal.
        </p>
      </div>

      <!-- Featured Testimonial -->
      <div class="featured-testimonial mb-16">
        <div class="testimonial-container bg-white rounded-3xl shadow-xl border border-gray-100 p-8 lg:p-12 relative overflow-hidden">
          <!-- Background Pattern -->
          <div class="absolute inset-0 opacity-5">
            <div class="absolute top-0 right-0 w-64 h-64">
              <svg viewBox="0 0 100 100" class="w-full h-full">
                <defs>
                  <pattern id="testimonial-pattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="2" fill="currentColor" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#testimonial-pattern)" />
              </svg>
            </div>
          </div>

          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
            <!-- Testimonial Content -->
            <div class="testimonial-content">
              <!-- Quote Icon -->
              <div class="quote-icon w-16 h-16 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6">
                <font-awesome-icon :icon="['fas', 'quote-left']" class="text-white text-2xl" />
              </div>

              <!-- Testimonial Text -->
              <blockquote class="testimonial-text text-2xl lg:text-3xl font-light text-gray-800 leading-relaxed mb-8 italic">
                "RadixHR's Self-Service Portal transformed our HR operations completely. 
                Our employees love the 24/7 access, and we've reduced HR inquiries by 
                <span class="font-bold text-amber-600">85%</span> while improving 
                satisfaction scores to <span class="font-bold text-amber-600">94%</span>."
              </blockquote>

              <!-- Author Info -->
              <div class="author-info flex items-center">
                <div class="author-avatar w-16 h-16 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-bold text-xl mr-4">
                  SA
                </div>
                <div class="author-details">
                  <div class="author-name text-xl font-semibold text-gray-800">Sarah Al-Mahmoud</div>
                  <div class="author-title text-amber-600 font-medium mb-1">HR Director</div>
                  <div class="company-name text-gray-600">Emirates Tech Solutions</div>
                </div>
              </div>
            </div>

            <!-- Impact Stats -->
            <div class="impact-stats">
              <div class="stats-grid grid grid-cols-1 gap-6">
                <div class="stat-card bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-200">
                  <div class="stat-icon w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-4 text-white">
                    <font-awesome-icon :icon="['fas', 'clock']" />
                  </div>
                  <div class="stat-number text-3xl font-bold text-gray-800 mb-2">{{ animatedStats.timeSaved }}%</div>
                  <div class="stat-label text-gray-600 font-medium mb-2">Time Saved</div>
                  <div class="stat-description text-sm text-gray-500">On routine HR processes and requests</div>
                </div>

                <div class="stat-card bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200">
                  <div class="stat-icon w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center mb-4 text-white">
                    <font-awesome-icon :icon="['fas', 'heart']" />
                  </div>
                  <div class="stat-number text-3xl font-bold text-gray-800 mb-2">{{ animatedStats.satisfaction }}%</div>
                  <div class="stat-label text-gray-600 font-medium mb-2">Satisfaction</div>
                  <div class="stat-description text-sm text-gray-500">Employee satisfaction improvement</div>
                </div>

                <div class="stat-card bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-2xl border border-blue-200">
                  <div class="stat-icon w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center mb-4 text-white">
                    <font-awesome-icon :icon="['fas', 'users']" />
                  </div>
                  <div class="stat-number text-3xl font-bold text-gray-800 mb-2">{{ animatedStats.adoption }}%</div>
                  <div class="stat-label text-gray-600 font-medium mb-2">Adoption Rate</div>
                  <div class="stat-description text-sm text-gray-500">Employees actively using portal</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Testimonial Grid -->
      <div class="testimonials-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <div 
          v-for="(testimonial, index) in testimonials" 
          :key="index"
          class="testimonial-card bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transition-all duration-500"
          :class="{ 'animate-in': isVisible }"
          :style="{ '--delay': (index * 0.2) + 's' }"
        >
          <!-- Company Logo/Initial -->
          <div class="company-header flex items-center mb-6">
            <div class="company-logo w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold mr-4"
                 :class="testimonial.logoColor">
              {{ testimonial.companyInitial }}
            </div>
            <div class="company-info">
              <div class="company-name font-semibold text-gray-800">{{ testimonial.company }}</div>
              <div class="company-size text-sm text-gray-500">{{ testimonial.employees }} employees</div>
            </div>
          </div>

          <!-- Rating -->
          <div class="rating flex items-center mb-4">
            <div class="stars flex mr-3">
              <font-awesome-icon
                v-for="star in 5"
                :key="star"
                :icon="['fas', 'star']"
                class="text-amber-400 text-sm"
              />
            </div>
            <span class="rating-text text-sm text-gray-600">5.0 out of 5</span>
          </div>

          <!-- Testimonial Quote -->
          <blockquote class="testimonial-quote text-gray-700 mb-6 leading-relaxed">
            "{{ testimonial.quote }}"
          </blockquote>

          <!-- Key Benefit -->
          <div class="key-benefit bg-gradient-to-r from-gray-50 to-gray-100 p-4 rounded-xl mb-6">
            <div class="benefit-label text-xs text-gray-500 uppercase tracking-wide font-semibold mb-2">
              Key Improvement
            </div>
            <div class="benefit-metric flex items-center">
              <div class="metric-icon w-8 h-8 rounded-lg flex items-center justify-center mr-3"
                   :class="testimonial.metricColor">
                <font-awesome-icon :icon="testimonial.metricIcon" class="text-white text-sm" />
              </div>
              <div>
                <div class="metric-value text-lg font-bold text-gray-800">{{ testimonial.metricValue }}</div>
                <div class="metric-label text-sm text-gray-600">{{ testimonial.metricLabel }}</div>
              </div>
            </div>
          </div>

          <!-- Author -->
          <div class="author-section border-t border-gray-100 pt-6">
            <div class="author-name font-semibold text-gray-800">{{ testimonial.author }}</div>
            <div class="author-role text-sm text-gray-500">{{ testimonial.role }}</div>
          </div>
        </div>
      </div>

      <!-- Trust Indicators -->
      <div class="trust-indicators">
        <div class="text-center mb-12">
          <h3 class="text-3xl font-bold text-gray-800 mb-4">
            Trusted by Leading Companies
          </h3>
          <p class="text-lg text-gray-600">
            Join hundreds of companies that have transformed their HR operations
          </p>
        </div>

        <div class="indicators-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          <div class="indicator-card text-center">
            <div class="indicator-number text-4xl font-bold text-amber-600 mb-2">500+</div>
            <div class="indicator-label text-gray-700 font-semibold mb-2">Active Companies</div>
            <div class="indicator-description text-sm text-gray-500">
              Across UAE, Saudi Arabia, and GCC region
            </div>
          </div>

          <div class="indicator-card text-center">
            <div class="indicator-number text-4xl font-bold text-green-600 mb-2">98%</div>
            <div class="indicator-label text-gray-700 font-semibold mb-2">Customer Retention</div>
            <div class="indicator-description text-sm text-gray-500">
              Clients continue using our platform year after year
            </div>
          </div>

          <div class="indicator-card text-center">
            <div class="indicator-number text-4xl font-bold text-blue-600 mb-2">24/7</div>
            <div class="indicator-label text-gray-700 font-semibold mb-2">Support Available</div>
            <div class="indicator-description text-sm text-gray-500">
              Dedicated support team ready to help anytime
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
  company: string
  companyInitial: string
  logoColor: string
  employees: string
  quote: string
  author: string
  role: string
  metricValue: string
  metricLabel: string
  metricIcon: string[]
  metricColor: string
}

interface AnimatedStats {
  timeSaved: number
  satisfaction: number
  adoption: number
}

export default Vue.extend({
  name: 'SelfServiceTestimonials',
  data() {
    return {
      isVisible: false,
      animatedStats: {
        timeSaved: 0,
        satisfaction: 0,
        adoption: 0
      } as AnimatedStats,
      testimonials: [
        {
          company: 'Dubai Healthcare City',
          companyInitial: 'DHC',
          logoColor: 'bg-gradient-to-br from-blue-500 to-indigo-600',
          employees: '850',
          quote: 'The self-service portal eliminated countless hours of manual work. Our employees can now access everything they need instantly, from payslips to leave requests.',
          author: 'Ahmed Al-Rashid',
          role: 'Chief Human Resources Officer',
          metricValue: '75%',
          metricLabel: 'Reduction in HR tickets',
          metricIcon: ['fas', 'ticket-alt'],
          metricColor: 'bg-blue-500'
        },
        {
          company: 'Gulf Construction Ltd',
          companyInitial: 'GCL',
          logoColor: 'bg-gradient-to-br from-orange-500 to-red-600',
          employees: '320',
          quote: 'Our remote workforce loves being able to manage their HR needs from anywhere. The mobile experience is exceptional and saves our HR team significant time.',
          author: 'Fatima Al-Zahra',
          role: 'HR Manager',
          metricValue: '90%',
          metricLabel: 'Mobile usage adoption',
          metricIcon: ['fas', 'mobile-alt'],
          metricColor: 'bg-orange-500'
        },
        {
          company: 'Emirates Financial Services',
          companyInitial: 'EFS',
          logoColor: 'bg-gradient-to-br from-green-500 to-emerald-600',
          employees: '150',
          quote: 'The ROI was immediate. We reduced processing time by 80% and our employees are much happier with the instant access to their information.',
          author: 'Mohammad bin Rashid',
          role: 'Operations Director',
          metricValue: 'AED 120K',
          metricLabel: 'Annual cost savings',
          metricIcon: ['fas', 'dollar-sign'],
          metricColor: 'bg-green-500'
        },
        {
          company: 'Abu Dhabi Logistics',
          companyInitial: 'ADL',
          logoColor: 'bg-gradient-to-br from-purple-500 to-violet-600',
          employees: '640',
          quote: 'Implementation was seamless and the training was excellent. Our multi-shift workforce can now access HR services 24/7 without any delays.',
          author: 'Layla Hassan',
          role: 'Workforce Planning Manager',
          metricValue: '24/7',
          metricLabel: 'Service availability',
          metricIcon: ['fas', 'clock'],
          metricColor: 'bg-purple-500'
        },
        {
          company: 'Sharjah Manufacturing Co',
          companyInitial: 'SMC',
          logoColor: 'bg-gradient-to-br from-cyan-500 to-blue-600',
          employees: '280',
          quote: 'The integration with our existing systems was flawless. Employees adapted quickly and our HR department can now focus on strategic initiatives.',
          author: 'Omar Al-Maktoum',
          role: 'Plant HR Director',
          metricValue: '60%',
          metricLabel: 'Time freed for strategy',
          metricIcon: ['fas', 'chart-line'],
          metricColor: 'bg-cyan-500'
        },
        {
          company: 'Qatar Energy Solutions',
          companyInitial: 'QES',
          logoColor: 'bg-gradient-to-br from-indigo-500 to-purple-600',
          employees: '420',
          quote: 'Security was our top concern, and RadixHR exceeded expectations. The self-service portal is both user-friendly and completely secure.',
          author: 'Aisha Al-Thani',
          role: 'Head of People Operations',
          metricValue: '100%',
          metricLabel: 'Security compliance',
          metricIcon: ['fas', 'shield-alt'],
          metricColor: 'bg-indigo-500'
        }
      ] as Testimonial[]
    }
  },
  mounted() {
    this.observeVisibility()
  },
  methods: {
    observeVisibility() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            this.isVisible = true
            this.animateStats()
          }
        })
      }, { threshold: 0.3 })

      observer.observe(this.$el)
    },
    animateStats() {
      const targets = { timeSaved: 75, satisfaction: 94, adoption: 89 }
      const duration = 2000
      const startTime = Date.now()

      const animate = () => {
        const now = Date.now()
        const progress = Math.min((now - startTime) / duration, 1)
        const easeOut = 1 - Math.pow(1 - progress, 3)

        this.animatedStats.timeSaved = Math.round(targets.timeSaved * easeOut)
        this.animatedStats.satisfaction = Math.round(targets.satisfaction * easeOut)
        this.animatedStats.adoption = Math.round(targets.adoption * easeOut)

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }

      animate()
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Featured Testimonial */
.featured-testimonial {
  opacity: 0;
  transform: translateY(30px);
  animation: featured-appear 1s ease-out forwards;
  animation-delay: 0.3s;
}

@keyframes featured-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.testimonial-container {
  position: relative;
}

.testimonial-container:hover {
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.1);
}

/* Quote Icon Animation */
.quote-icon {
  transition: all 0.3s ease;
}

.testimonial-container:hover .quote-icon {
  transform: scale(1.1) rotate(5deg);
}

/* Impact Stats */
.stat-card {
  transition: all 0.3s ease;
  opacity: 0;
  animation: stat-appear 0.8s ease-out forwards;
}

.stat-card:nth-child(1) { animation-delay: 1s; }
.stat-card:nth-child(2) { animation-delay: 1.2s; }
.stat-card:nth-child(3) { animation-delay: 1.4s; }

@keyframes stat-appear {
  to {
    opacity: 1;
  }
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
}

.stat-number {
  transition: transform 0.3s ease;
}

.stat-card:hover .stat-number {
  transform: scale(1.05);
}

/* Testimonial Cards */
.testimonial-card {
  opacity: 0;
  transform: translateY(40px);
  cursor: pointer;
}

.testimonial-card.animate-in {
  opacity: 1;
  transform: translateY(0);
  transition-delay: var(--delay);
}

.testimonial-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

/* Company Header */
.company-logo {
  transition: transform 0.3s ease;
}

.testimonial-card:hover .company-logo {
  transform: scale(1.1);
}

/* Rating Stars */
.stars {
  opacity: 0;
  animation: stars-appear 0.8s ease-out forwards;
}

.testimonial-card.animate-in .stars {
  animation-delay: calc(var(--delay) + 0.2s);
}

@keyframes stars-appear {
  to {
    opacity: 1;
  }
}

/* Key Benefit */
.key-benefit {
  transition: all 0.3s ease;
}

.testimonial-card:hover .key-benefit {
  background: linear-gradient(135deg, rgba(245, 158, 11, 0.1), rgba(249, 115, 22, 0.1));
}

.metric-icon {
  transition: transform 0.3s ease;
}

.testimonial-card:hover .metric-icon {
  transform: scale(1.1) rotate(10deg);
}

/* Trust Indicators */
.indicator-card {
  opacity: 0;
  transform: translateY(30px);
  animation: indicator-appear 0.8s ease-out forwards;
}

.indicator-card:nth-child(1) { animation-delay: 0.2s; }
.indicator-card:nth-child(2) { animation-delay: 0.4s; }
.indicator-card:nth-child(3) { animation-delay: 0.6s; }

@keyframes indicator-appear {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.indicator-number {
  transition: transform 0.3s ease;
}

.indicator-card:hover .indicator-number {
  transform: scale(1.1);
}

/* Responsive Design */
@media screen and (max-width: 1024px) {
  .testimonials-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
  
  .indicators-grid {
    @apply grid-cols-1 md:grid-cols-3 gap-6;
  }
  
  .testimonial-text {
    @apply text-xl lg:text-2xl;
  }
}

@media screen and (max-width: 768px) {
  .featured-testimonial .testimonial-container {
    @apply p-6;
  }
  
  .testimonial-text {
    @apply text-lg;
  }
  
  .stats-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .testimonial-card {
    @apply p-6;
  }
  
  .testimonials-grid {
    @apply grid-cols-1;
  }
  
  .indicators-grid {
    @apply grid-cols-1;
  }
  
  .indicator-number {
    @apply text-3xl;
  }
}

/* Text Gradient */
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

/* Badge Animation */
.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(245, 158, 11, 0.15);
  transition: transform 0.3s ease;
}

.badge:hover {
  transform: scale(1.05);
}
</style>