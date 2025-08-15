<template>
  <section class="engagement-results py-20 relative overflow-hidden" style="background: linear-gradient(135deg, #111827 0%, #1e293b 50%, #111827 100%) !important;">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="success-background">
        <!-- Animated mesh gradient -->
        <div class="mesh-gradient"></div>
        <!-- Floating particles -->
        <div class="particles">
          <div class="particle particle-1"></div>
          <div class="particle particle-2"></div>
          <div class="particle particle-3"></div>
          <div class="particle particle-4"></div>
          <div class="particle particle-5"></div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-emerald-100/20 to-green-100/20 text-emerald-400 px-6 py-3 rounded-full inline-block mb-6 border border-emerald-400/30 backdrop-blur-sm"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'trophy']"
              class="mr-2 text-emerald-400"
            />
            <span class="font-medium">Success Stories</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6">
          Real Results from
          <span
            class="text-gradient-safe bg-gradient-to-r from-emerald-400 to-green-400 bg-clip-text text-transparent"
          >
            Real Organizations
          </span>
        </h2>

        <p class="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
          Discover how our engagement solutions have transformed workplace cultures 
          and delivered measurable business impact across diverse industries.
        </p>
      </div>

      <!-- Success Metrics Overview -->
      <div class="metrics-overview mb-16">
        <div class="metrics-grid grid grid-cols-2 md:grid-cols-4 gap-6">
          <div class="metric-card glassmorphism-dark">
            <div class="metric-icon">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <div class="metric-value" data-target="87">0%</div>
            <div class="metric-label">Average Engagement Increase</div>
          </div>
          
          <div class="metric-card glassmorphism-dark">
            <div class="metric-icon">
              <font-awesome-icon :icon="['fas', 'user-check']" />
            </div>
            <div class="metric-value" data-target="45">0%</div>
            <div class="metric-label">Turnover Reduction</div>
          </div>

          <div class="metric-card glassmorphism-dark">
            <div class="metric-icon">
              <font-awesome-icon :icon="['fas', 'rocket']" />
            </div>
            <div class="metric-value" data-target="62">0%</div>
            <div class="metric-label">Productivity Boost</div>
          </div>

          <div class="metric-card glassmorphism-dark">
            <div class="metric-icon">
              <font-awesome-icon :icon="['fas', 'smile']" />
            </div>
            <div class="metric-value" data-target="92">0%</div>
            <div class="metric-label">Client Satisfaction</div>
          </div>
        </div>
      </div>

      <!-- Success Stories Grid -->
      <div class="success-stories mt-20">
        <div class="stories-grid grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <!-- Story 1: Technology Company -->
          <div class="story-card glassmorphism-dark group">
            <div class="story-header">
              <div class="company-logo">
                <div class="logo-placeholder">
                  <font-awesome-icon :icon="['fas', 'microchip']" />
                </div>
              </div>
              <div class="company-info">
                <h3 class="company-name">TechFlow Solutions</h3>
                <p class="company-details">Software Development • 250 Employees • Dubai</p>
              </div>
              <div class="story-category">
                <span class="category-tag">Technology</span>
              </div>
            </div>

            <div class="story-content">
              <div class="story-quote">
                <font-awesome-icon :icon="['fas', 'quote-left']" class="quote-icon" />
                <p class="quote-text">
                  "RadixHR's engagement strategy transformed our workplace culture completely. 
                  Employee satisfaction scores increased by 85%, and we saw a 40% reduction 
                  in turnover within just 6 months."
                </p>
              </div>

              <div class="story-metrics">
                <div class="metric-item">
                  <div class="metric-number">85%</div>
                  <div class="metric-desc">Satisfaction Increase</div>
                </div>
                <div class="metric-item">
                  <div class="metric-number">40%</div>
                  <div class="metric-desc">Turnover Reduction</div>
                </div>
                <div class="metric-item">
                  <div class="metric-number">6</div>
                  <div class="metric-desc">Months Timeline</div>
                </div>
              </div>

              <div class="story-author">
                <div class="author-avatar">
                  <div class="avatar-placeholder">
                    <span>AK</span>
                  </div>
                </div>
                <div class="author-info">
                  <div class="author-name">Ahmed Khalil</div>
                  <div class="author-title">Chief Technology Officer</div>
                </div>
                <div class="story-rating">
                  <div class="stars">
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                  </div>
                </div>
              </div>
            </div>

            <div class="story-highlights">
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Implemented pulse surveys and feedback loops</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Launched recognition and rewards program</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Enhanced career development pathways</span>
              </div>
            </div>
          </div>

          <!-- Story 2: Healthcare Organization -->
          <div class="story-card glassmorphism-dark group">
            <div class="story-header">
              <div class="company-logo">
                <div class="logo-placeholder">
                  <font-awesome-icon :icon="['fas', 'heartbeat']" />
                </div>
              </div>
              <div class="company-info">
                <h3 class="company-name">MedCare Plus</h3>
                <p class="company-details">Healthcare Services • 400 Employees • Abu Dhabi</p>
              </div>
              <div class="story-category">
                <span class="category-tag">Healthcare</span>
              </div>
            </div>

            <div class="story-content">
              <div class="story-quote">
                <font-awesome-icon :icon="['fas', 'quote-left']" class="quote-icon" />
                <p class="quote-text">
                  "The engagement programs helped us address burnout and improve staff morale 
                  significantly. Our patient satisfaction scores also improved as a direct 
                  result of happier, more engaged staff."
                </p>
              </div>

              <div class="story-metrics">
                <div class="metric-item">
                  <div class="metric-number">72%</div>
                  <div class="metric-desc">Stress Reduction</div>
                </div>
                <div class="metric-item">
                  <div class="metric-number">58%</div>
                  <div class="metric-desc">Morale Improvement</div>
                </div>
                <div class="metric-item">
                  <div class="metric-number">4.8</div>
                  <div class="metric-desc">Patient Rating</div>
                </div>
              </div>

              <div class="story-author">
                <div class="author-avatar">
                  <div class="avatar-placeholder">
                    <span>SF</span>
                  </div>
                </div>
                <div class="author-info">
                  <div class="author-name">Dr. Sarah Farouk</div>
                  <div class="author-title">Chief Medical Officer</div>
                </div>
                <div class="story-rating">
                  <div class="stars">
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                  </div>
                </div>
              </div>
            </div>

            <div class="story-highlights">
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Wellness and mental health support programs</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Flexible scheduling and work-life balance</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Professional development and training initiatives</span>
              </div>
            </div>
          </div>

          <!-- Story 3: Manufacturing Company -->
          <div class="story-card glassmorphism-dark group">
            <div class="story-header">
              <div class="company-logo">
                <div class="logo-placeholder">
                  <font-awesome-icon :icon="['fas', 'industry']" />
                </div>
              </div>
              <div class="company-info">
                <h3 class="company-name">Emirates Manufacturing</h3>
                <p class="company-details">Manufacturing • 800 Employees • Sharjah</p>
              </div>
              <div class="story-category">
                <span class="category-tag">Manufacturing</span>
              </div>
            </div>

            <div class="story-content">
              <div class="story-quote">
                <font-awesome-icon :icon="['fas', 'quote-left']" class="quote-icon" />
                <p class="quote-text">
                  "The transformation in our workplace culture has been remarkable. Safety 
                  incidents decreased, productivity increased, and employee retention 
                  reached an all-time high."
                </p>
              </div>

              <div class="story-metrics">
                <div class="metric-item">
                  <div class="metric-number">67%</div>
                  <div class="metric-desc">Safety Improvement</div>
                </div>
                <div class="metric-item">
                  <div class="metric-number">43%</div>
                  <div class="metric-desc">Productivity Gain</div>
                </div>
                <div class="metric-item">
                  <div class="metric-number">89%</div>
                  <div class="metric-desc">Retention Rate</div>
                </div>
              </div>

              <div class="story-author">
                <div class="author-avatar">
                  <div class="avatar-placeholder">
                    <span>MA</span>
                  </div>
                </div>
                <div class="author-info">
                  <div class="author-name">Mohammed Al-Rashid</div>
                  <div class="author-title">Operations Director</div>
                </div>
                <div class="story-rating">
                  <div class="stars">
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                  </div>
                </div>
              </div>
            </div>

            <div class="story-highlights">
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Safety culture enhancement program</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Team collaboration and communication tools</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Skills development and career advancement</span>
              </div>
            </div>
          </div>

          <!-- Story 4: Financial Services -->
          <div class="story-card glassmorphism-dark group">
            <div class="story-header">
              <div class="company-logo">
                <div class="logo-placeholder">
                  <font-awesome-icon :icon="['fas', 'chart-pie']" />
                </div>
              </div>
              <div class="company-info">
                <h3 class="company-name">Gulf Financial Advisors</h3>
                <p class="company-details">Financial Services • 150 Employees • Dubai</p>
              </div>
              <div class="story-category">
                <span class="category-tag">Finance</span>
              </div>
            </div>

            <div class="story-content">
              <div class="story-quote">
                <font-awesome-icon :icon="['fas', 'quote-left']" class="quote-icon" />
                <p class="quote-text">
                  "Our client service scores improved dramatically after implementing 
                  the engagement initiatives. Employees are more motivated and our 
                  business results reflect this positive change."
                </p>
              </div>

              <div class="story-metrics">
                <div class="metric-item">
                  <div class="metric-number">78%</div>
                  <div class="metric-desc">Client Satisfaction</div>
                </div>
                <div class="metric-item">
                  <div class="metric-number">52%</div>
                  <div class="metric-desc">Revenue Growth</div>
                </div>
                <div class="metric-item">
                  <div class="metric-number">95%</div>
                  <div class="metric-desc">Team Cohesion</div>
                </div>
              </div>

              <div class="story-author">
                <div class="author-avatar">
                  <div class="avatar-placeholder">
                    <span>LC</span>
                  </div>
                </div>
                <div class="author-info">
                  <div class="author-name">Layla Chen</div>
                  <div class="author-title">Managing Director</div>
                </div>
                <div class="story-rating">
                  <div class="stars">
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                    <font-awesome-icon :icon="['fas', 'star']" />
                  </div>
                </div>
              </div>
            </div>

            <div class="story-highlights">
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Performance incentive and bonus programs</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Client service excellence training</span>
              </div>
              <div class="highlight-item">
                <font-awesome-icon :icon="['fas', 'check']" />
                <span>Leadership development and mentoring</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- ROI Showcase -->
      <div class="roi-showcase">
        <div class="roi-card glassmorphism-dark">
          <div class="roi-header text-center mb-8">
            <h3 class="text-2xl font-bold text-white mb-4">
              Return on Investment
            </h3>
            <p class="text-gray-300">
              Average financial impact across all client implementations
            </p>
          </div>

          <div class="roi-metrics grid grid-cols-1 md:grid-cols-3 gap-8">
            <div class="roi-metric text-center">
              <div class="roi-icon mb-4">
                <font-awesome-icon :icon="['fas', 'dollar-sign']" />
              </div>
              <div class="roi-value text-3xl font-bold text-emerald-400 mb-2">
                3.2x
              </div>
              <div class="roi-label text-gray-300">
                Average ROI within 12 months
              </div>
            </div>

            <div class="roi-metric text-center">
              <div class="roi-icon mb-4">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
              <div class="roi-value text-3xl font-bold text-emerald-400 mb-2">
                4.5
              </div>
              <div class="roi-label text-gray-300">
                Months to break-even point
              </div>
            </div>

            <div class="roi-metric text-center">
              <div class="roi-icon mb-4">
                <font-awesome-icon :icon="['fas', 'trending-up']" />
              </div>
              <div class="roi-value text-3xl font-bold text-emerald-400 mb-2">
                180%
              </div>
              <div class="roi-label text-gray-300">
                Cost savings from reduced turnover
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

export default Vue.extend({
  name: 'EngagementResults',
  mounted() {
    this.animateCounters()
    this.animateOnScroll()
  },
  methods: {
    animateCounters() {
      const counters = document.querySelectorAll('.metric-value[data-target]')
      
      const observerOptions = {
        threshold: 0.5,
        rootMargin: '0px'
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const counter = entry.target as HTMLElement
            const target = parseInt(counter.getAttribute('data-target') || '0')
            let current = 0
            const increment = target / 60 // Animation over ~1 second at 60fps
            
            const timer = setInterval(() => {
              current += increment
              if (current >= target) {
                counter.textContent = `${target}%`
                clearInterval(timer)
              } else {
                counter.textContent = `${Math.floor(current)}%`
              }
            }, 16)
            
            observer.unobserve(counter)
          }
        })
      }, observerOptions)

      counters.forEach(counter => observer.observe(counter))
    },

    animateOnScroll() {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      }

      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate')
          }
        })
      }, observerOptions)

      const animatedElements = document.querySelectorAll('.story-card, .roi-card')
      animatedElements.forEach(element => observer.observe(element))
    }
  },
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for engagement colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #34d399, #4ade80);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #10b981; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #10b981 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #10b981 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #10b981 !important;
  background: linear-gradient(135deg, #34d399, #4ade80) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Background Effects */
.success-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.mesh-gradient {
  position: absolute;
  inset: 0;
  background: 
    radial-gradient(circle at 20% 20%, rgba(16, 185, 129, 0.15) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(5, 150, 105, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 60%, rgba(34, 197, 94, 0.08) 0%, transparent 50%) !important;
  background-size: 600px 600px, 400px 400px, 800px 800px;
  animation: meshFloat 20s ease-in-out infinite;
}

@keyframes meshFloat {
  0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
  33% { transform: translate(40px, -40px) rotate(1deg); }
  66% { transform: translate(-30px, 30px) rotate(-1deg); }
}

.particles {
  position: absolute;
  inset: 0;
}

.particle {
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(16, 185, 129, 0.6);
  border-radius: 50%;
  animation: particleFloat 8s ease-in-out infinite;
}

.particle-1 {
  top: 10%;
  left: 15%;
  animation-delay: 0s;
}

.particle-2 {
  top: 30%;
  right: 20%;
  animation-delay: 2s;
}

.particle-3 {
  bottom: 25%;
  left: 25%;
  animation-delay: 4s;
}

.particle-4 {
  bottom: 15%;
  right: 15%;
  animation-delay: 6s;
}

.particle-5 {
  top: 60%;
  left: 60%;
  animation-delay: 1s;
}

@keyframes particleFloat {
  0%, 100% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.6;
  }
  25% {
    transform: translateY(-20px) translateX(10px);
    opacity: 1;
  }
  50% {
    transform: translateY(-40px) translateX(-10px);
    opacity: 0.8;
  }
  75% {
    transform: translateY(-20px) translateX(5px);
    opacity: 1;
  }
}

/* Glassmorphism Dark Theme */
.glassmorphism-dark {
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
}

/* Metrics Overview */
.metrics-overview {
  max-width: 1000px;
  margin: 0 auto;
}

.metric-card {
  padding: 2rem;
  border-radius: 1.5rem;
  text-align: center;
  transition: all 0.5s ease;
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.metric-card:nth-child(1) { animation-delay: 0.1s; }
.metric-card:nth-child(2) { animation-delay: 0.2s; }
.metric-card:nth-child(3) { animation-delay: 0.3s; }
.metric-card:nth-child(4) { animation-delay: 0.4s; }

.metric-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
}

.metric-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 1rem;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.2)) !important;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #10b981;
}

.metric-value {
  font-size: 2.5rem;
  font-weight: bold;
  color: #10b981;
  margin-bottom: 0.5rem;
}

.metric-label {
  color: #d1d5db;
  font-size: 0.9rem;
}

/* Success Stories */
.stories-grid {
  max-width: 1400px;
  margin: 0 auto;
}

.story-card {
  padding: 2rem;
  border-radius: 2rem;
  transition: all 0.6s ease;
  opacity: 0;
  transform: translateY(40px);
  position: relative;
  overflow: hidden;
}

.story-card.animate {
  opacity: 1;
  transform: translateY(0);
}

.story-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.4);
}

.story-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(5, 150, 105, 0.03)) !important;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.story-card:hover::before {
  opacity: 1;
}

/* Story Header */
.story-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  position: relative;
  z-index: 10;
}

.company-logo {
  flex-shrink: 0;
}

.logo-placeholder {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #10b981, #059669) !important;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.2rem;
}

.company-info {
  flex-grow: 1;
}

.company-name {
  font-size: 1.2rem;
  font-weight: bold;
  color: white;
  margin-bottom: 0.25rem;
}

.company-details {
  color: #9ca3af;
  font-size: 0.85rem;
}

.story-category {
  flex-shrink: 0;
}

.category-tag {
  padding: 0.5rem 1rem;
  background: rgba(16, 185, 129, 0.2);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 20px;
  color: #10b981;
  font-size: 0.75rem;
  font-weight: 600;
}

/* Story Content */
.story-content {
  position: relative;
  z-index: 10;
  margin-bottom: 1.5rem;
}

.story-quote {
  margin-bottom: 1.5rem;
  position: relative;
}

.quote-icon {
  color: #10b981;
  font-size: 1.5rem;
  margin-bottom: 1rem;
}

.quote-text {
  color: #e5e7eb;
  font-style: italic;
  line-height: 1.6;
  font-size: 1rem;
}

.story-metrics {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.metric-item {
  text-align: center;
}

.metric-number {
  font-size: 1.5rem;
  font-weight: bold;
  color: #10b981;
  margin-bottom: 0.25rem;
}

.metric-desc {
  color: #9ca3af;
  font-size: 0.75rem;
}

.story-author {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.author-avatar {
  flex-shrink: 0;
}

.avatar-placeholder {
  width: 45px;
  height: 45px;
  background: linear-gradient(135deg, #374151, #4b5563);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 0.9rem;
}

.author-info {
  flex-grow: 1;
}

.author-name {
  font-weight: 600;
  color: white;
  margin-bottom: 0.25rem;
}

.author-title {
  color: #9ca3af;
  font-size: 0.85rem;
}

.story-rating {
  flex-shrink: 0;
}

.stars {
  display: flex;
  gap: 0.25rem;
  color: #fbbf24;
}

/* Story Highlights */
.story-highlights {
  position: relative;
  z-index: 10;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.highlight-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  color: #d1d5db;
  font-size: 0.85rem;
}

.highlight-item:last-child {
  margin-bottom: 0;
}

.highlight-item svg {
  color: #10b981;
  font-size: 0.75rem;
  flex-shrink: 0;
}

/* ROI Showcase */
.roi-showcase {
  max-width: 1000px;
  margin: 20px auto;
}

.roi-card {
  padding: 3rem;
  border-radius: 2rem;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.roi-card.animate {
  opacity: 1;
  transform: translateY(0);
}

.roi-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.2));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: #10b981;
}

.roi-value {
  font-family: 'JetBrains Mono', monospace;
}

.roi-label {
  font-size: 0.9rem;
}

/* Animation Delays */
.story-card:nth-child(1) { animation-delay: 0.1s; }
.story-card:nth-child(2) { animation-delay: 0.2s; }
.story-card:nth-child(3) { animation-delay: 0.3s; }
.story-card:nth-child(4) { animation-delay: 0.4s; }

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .metrics-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }

  .stories-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .story-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .story-metrics {
    grid-template-columns: 1fr;
    gap: 0.75rem;
  }
}

@media screen and (max-width: 768px) {
  .metrics-grid {
    grid-template-columns: 1fr;
  }

  .metric-card {
    padding: 1.5rem;
  }

  .story-card {
    padding: 1.5rem;
  }

  .story-header {
    gap: 0.75rem;
  }

  .company-logo {
    align-self: flex-start;
  }

  .logo-placeholder {
    width: 40px;
    height: 40px;
    font-size: 1rem;
  }

  .story-author {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.75rem;
  }

  .roi-card {
    padding: 2rem;
  }

  .roi-metrics {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}
</style>