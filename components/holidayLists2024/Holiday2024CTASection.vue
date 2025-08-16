<template>
  <section class="holiday-cta-section py-16"
           style="background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-4xl mx-auto text-center">
        <div class="cta-content">
          <!-- Main CTA Header -->
          <div class="cta-badge mb-6">
            <span class="bg-white/10 backdrop-blur-sm px-6 py-2 rounded-full text-white text-sm font-medium border border-white/20">
              <div class="inline-flex items-center">
                <div class="w-2 h-2 rounded-full mr-2 pulse-animation" 
                     style="background: #703a95 !important;"></div>
                Transform Your Holiday Management in 2024
              </div>
            </span>
          </div>

          <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Streamline Your
            <span class="text-gradient-cta">Holiday Planning?</span>
          </h2>

          <p class="text-xl text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
            Join thousands of HR professionals who have revolutionized their holiday management with RadixHR. 
            From automated scheduling to compliance tracking, we've got everything you need for seamless operations.
          </p>

          <!-- Key Benefits Highlight -->
          <div class="benefits-showcase mb-12">
            <div class="benefits-grid">
              <div class="benefit-stat">
                <div class="stat-number">85%</div>
                <div class="stat-label">Time Saved on Admin</div>
              </div>
              <div class="benefit-stat">
                <div class="stat-number">99.9%</div>
                <div class="stat-label">Compliance Rate</div>
              </div>
              <div class="benefit-stat">
                <div class="stat-number">40%</div>
                <div class="stat-label">Reduced Conflicts</div>
              </div>
              <div class="benefit-stat">
                <div class="stat-number">24/7</div>
                <div class="stat-label">Expert Support</div>
              </div>
            </div>
          </div>

          <!-- Primary CTA Buttons -->
          <div class="cta-buttons mb-12">
            <NuxtLink to="/contact" class="primary-cta-btn group">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              Start Free Trial Today
              <font-awesome-icon 
                :icon="['fas', 'arrow-right']" 
                class="ml-2 group-hover:translate-x-1 transition-transform"
              />
            </NuxtLink>
            
            <button class="secondary-cta-btn" @click="scheduleDemo">
              <font-awesome-icon :icon="['fas', 'calendar-check']" class="mr-2" />
              Schedule Live Demo
            </button>
            
            <button class="tertiary-cta-btn" @click="downloadGuide">
              <font-awesome-icon :icon="['fas', 'download']" class="mr-2" />
              Download 2024 Guide
            </button>
          </div>

          <!-- Social Proof -->
          <div class="social-proof mb-12">
            <div class="proof-header">
              <p class="text-gray-400 text-sm mb-4">Trusted by leading organizations worldwide</p>
            </div>
            
            <div class="testimonial-carousel">
              <div class="testimonial-item active" v-if="activeTestimonial === 0">
                <div class="testimonial-content">
                  <div class="quote-mark">"</div>
                  <p class="testimonial-text">
                    "RadixHR transformed our holiday management completely. What used to take weeks now takes hours, 
                    and our employees are happier than ever with the transparent, fair process."
                  </p>
                  <div class="testimonial-author">
                    <div class="author-info">
                      <div class="author-name">Sarah Chen</div>
                      <div class="author-title">VP of HR, TechCorp Solutions</div>
                    </div>
                    <div class="author-avatar">SC</div>
                  </div>
                </div>
              </div>

              <div class="testimonial-item active" v-if="activeTestimonial === 1">
                <div class="testimonial-content">
                  <div class="quote-mark">"</div>
                  <p class="testimonial-text">
                    "The cultural inclusivity features helped us accommodate our diverse workforce beautifully. 
                    Our employee satisfaction scores increased by 30% after implementation."
                  </p>
                  <div class="testimonial-author">
                    <div class="author-info">
                      <div class="author-name">Michael Rodriguez</div>
                      <div class="author-title">Chief People Officer, Global Dynamics</div>
                    </div>
                    <div class="author-avatar">MR</div>
                  </div>
                </div>
              </div>

              <div class="testimonial-item active" v-if="activeTestimonial === 2">
                <div class="testimonial-content">
                  <div class="quote-mark">"</div>
                  <p class="testimonial-text">
                    "The ROI was immediate. We saved over $50,000 in the first year just from reduced administrative 
                    overhead and better workforce planning during holiday periods."
                  </p>
                  <div class="testimonial-author">
                    <div class="author-info">
                      <div class="author-name">Emma Thompson</div>
                      <div class="author-title">HR Director, Manufacturing Plus</div>
                    </div>
                    <div class="author-avatar">ET</div>
                  </div>
                </div>
              </div>

              <!-- Testimonial Navigation -->
              <div class="testimonial-nav">
                <button 
                  v-for="(testimonial, index) in 3" 
                  :key="index"
                  :class="['nav-dot', { active: activeTestimonial === index }]"
                  @click="setActiveTestimonial(index)"
                ></button>
              </div>
            </div>
          </div>

          <!-- Urgency & Guarantee -->
          <div class="urgency-section mb-12">
            <div class="urgency-card">
              <div class="urgency-content">
                <div class="urgency-icon">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <div class="urgency-text">
                  <h3 class="urgency-title">Limited Time: 2024 Setup Special</h3>
                  <p class="urgency-description">
                    Get your holiday management system configured for 2024 with 50% off implementation fees. 
                    Plus, 30-day money-back guarantee if you're not completely satisfied.
                  </p>
                </div>
                <div class="urgency-timer">
                  <div class="timer-label">Offer expires in:</div>
                  <div class="timer-display">
                    <div class="timer-unit">
                      <div class="timer-value">{{ countdown.days }}</div>
                      <div class="timer-label-small">Days</div>
                    </div>
                    <div class="timer-separator">:</div>
                    <div class="timer-unit">
                      <div class="timer-value">{{ countdown.hours }}</div>
                      <div class="timer-label-small">Hours</div>
                    </div>
                    <div class="timer-separator">:</div>
                    <div class="timer-unit">
                      <div class="timer-value">{{ countdown.minutes }}</div>
                      <div class="timer-label-small">Mins</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Final Trust Indicators -->
          <div class="trust-indicators mt-16">
            <div class="trust-items">
              <div class="trust-item">
                <div class="trust-icon">
                  <font-awesome-icon :icon="['fas', 'shield-check']" />
                </div>
                <div class="trust-text">Enterprise Security</div>
              </div>
              
              <div class="trust-item">
                <div class="trust-icon">
                  <font-awesome-icon :icon="['fas', 'award']" />
                </div>
                <div class="trust-text">ISO 27001 Certified</div>
              </div>
              
              <div class="trust-item">
                <div class="trust-icon">
                  <font-awesome-icon :icon="['fas', 'users-cog']" />
                </div>
                <div class="trust-text">24/7 Support</div>
              </div>
              
              <div class="trust-item">
                <div class="trust-icon">
                  <font-awesome-icon :icon="['fas', 'undo']" />
                </div>
                <div class="trust-text">30-Day Guarantee</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Background Elements -->
    <div class="cta-background-elements">
      <div class="floating-element element-1"></div>
      <div class="floating-element element-2"></div>
      <div class="floating-element element-3"></div>
      <div class="floating-element element-4"></div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface Countdown {
  days: string
  hours: string
  minutes: string
}

export default Vue.extend({
  name: 'Holiday2024CTASection',
  data() {
    return {
      activeTestimonial: 0,
      testimonialInterval: null as NodeJS.Timer | null,
      countdownInterval: null as NodeJS.Timer | null,
      countdown: {
        days: '00',
        hours: '00',
        minutes: '00'
      } as Countdown
    }
  },
  mounted() {
    this.startTestimonialCarousel()
    this.startCountdown()
  },
  beforeDestroy() {
    if (this.testimonialInterval) {
      clearInterval(this.testimonialInterval)
    }
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval)
    }
  },
  methods: {
    scheduleDemo() {
      console.log('Scheduling demo...')
      this.$router.push('/contact')
    },
    downloadGuide() {
      console.log('Downloading 2024 holiday guide...')
    },
    openLiveChat() {
      console.log('Opening live chat...')
    },
    setActiveTestimonial(index: number) {
      this.activeTestimonial = index
    },
    startTestimonialCarousel() {
      this.testimonialInterval = setInterval(() => {
        this.activeTestimonial = (this.activeTestimonial + 1) % 3
      }, 5000)
    },
    startCountdown() {
      // Set target date to 7 days from now
      const targetDate = new Date()
      targetDate.setDate(targetDate.getDate() + 7)
      
      this.countdownInterval = setInterval(() => {
        const now = new Date().getTime()
        const target = targetDate.getTime()
        const difference = target - now
        
        if (difference > 0) {
          const days = Math.floor(difference / (1000 * 60 * 60 * 24))
          const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
          const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60))
          
          this.countdown = {
            days: days.toString().padStart(2, '0'),
            hours: hours.toString().padStart(2, '0'),
            minutes: minutes.toString().padStart(2, '0')
          }
        }
      }, 1000)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Holiday CTA Section Styles */
.holiday-cta-section {
  position: relative;
  overflow: hidden;
}

/* Text Gradient for CTA */
.text-gradient-cta {
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important;
}

@supports not (background-clip: text) {
  .text-gradient-cta {
    color: #703a95 !important;
    background: none !important;
  }
}

/* CTA Content */
.cta-content {
  position: relative;
  z-index: 10;
}

/* Pulse Animation */
.pulse-animation {
  animation: pulse 2s infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}

/* Benefits Showcase */
.benefits-showcase {
  @apply relative;
}

.benefits-grid {
  @apply grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto;
}

.benefit-stat {
  @apply text-center bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10;
}

.stat-number {
  @apply text-2xl lg:text-3xl font-bold text-white mb-1;
}

.stat-label {
  @apply text-sm text-gray-300;
}

/* CTA Buttons */
.cta-buttons {
  @apply flex flex-col sm:flex-row items-center justify-center gap-4 max-w-4xl mx-auto;
}

.primary-cta-btn {
  @apply inline-flex items-center px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 min-h-[56px];
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  color: white !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.4);
}

.primary-cta-btn:hover {
  background: linear-gradient(135deg, #5c2d72, #703a95) !important;
  box-shadow: 0 12px 35px rgba(112, 58, 149, 0.6);
}

.secondary-cta-btn {
  @apply inline-flex items-center px-8 py-4 rounded-full font-semibold text-lg border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-all duration-300 min-h-[56px];
}

.tertiary-cta-btn {
  @apply inline-flex items-center px-6 py-3 rounded-full font-medium text-base bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-all duration-300 border border-white/20 min-h-[48px];
}

/* Social Proof */
.social-proof {
  @apply relative;
}

.testimonial-carousel {
  @apply relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 max-w-2xl mx-auto;
}

.testimonial-item {
  @apply opacity-0 transition-opacity duration-500;
}

.testimonial-item.active {
  @apply opacity-100;
}

.testimonial-content {
  @apply text-center;
}

.quote-mark {
  @apply text-6xl font-bold text-purple-400 mb-4;
}

.testimonial-text {
  @apply text-lg text-gray-200 leading-relaxed mb-6 italic;
}

.testimonial-author {
  @apply flex items-center justify-center space-x-4;
}

.author-info {
  @apply text-left;
}

.author-name {
  @apply text-white font-semibold;
}

.author-title {
  @apply text-gray-400 text-sm;
}

.author-avatar {
  @apply w-12 h-12 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold;
}

.testimonial-nav {
  @apply flex justify-center space-x-2 mt-6;
}

.nav-dot {
  @apply w-3 h-3 rounded-full bg-white/30 transition-colors duration-300 cursor-pointer min-h-[44px] min-w-[44px] flex items-center justify-center;
}

.nav-dot.active {
  @apply bg-purple-400;
}

.nav-dot::before {
  content: '';
  @apply w-3 h-3 rounded-full bg-current;
}

/* Urgency Section */
.urgency-section {
  @apply relative;
}

.urgency-card {
  @apply bg-gradient-to-r from-red-500/20 to-orange-500/20 backdrop-blur-sm rounded-2xl p-6 border border-red-400/30;
}

.urgency-content {
  @apply flex flex-col lg:flex-row items-center space-y-4 lg:space-y-0 lg:space-x-6;
}

.urgency-icon {
  @apply w-16 h-16 rounded-full bg-red-500 flex items-center justify-center text-white text-2xl flex-shrink-0;
}

.urgency-text {
  @apply text-center lg:text-left flex-1;
}

.urgency-title {
  @apply text-xl font-bold text-white mb-2;
}

.urgency-description {
  @apply text-gray-200;
}

.urgency-timer {
  @apply text-center flex-shrink-0;
}

.timer-label {
  @apply text-gray-300 text-sm mb-2;
}

.timer-display {
  @apply flex items-center space-x-2;
}

.timer-unit {
  @apply text-center;
}

.timer-value {
  @apply text-2xl font-bold text-white bg-white/10 rounded-lg px-3 py-2 min-w-[60px];
}

.timer-label-small {
  @apply text-xs text-gray-300 mt-1;
}

.timer-separator {
  @apply text-white text-xl font-bold;
}

/* Contact Information */
.contact-info-section {
  @apply border-t border-white/10 pt-8;
}

.contact-grid {
  @apply grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto;
}

.contact-item {
  @apply flex items-center justify-center space-x-3 text-center;
}

.contact-icon {
  @apply w-6 h-6 text-purple-400;
}

.contact-details {
  @apply flex flex-col;
}

.contact-label {
  @apply text-sm text-gray-400 uppercase tracking-wider;
}

.contact-value {
  @apply text-white font-semibold transition-colors duration-300 hover:text-purple-400;
}

/* Trust Indicators */
.trust-indicators {
  @apply border-t border-white/10 pt-8;
}

.trust-items {
  @apply grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto;
}

.trust-item {
  @apply flex flex-col items-center text-center space-y-2;
}

.trust-icon {
  @apply w-8 h-8 text-purple-400;
}

.trust-text {
  @apply text-gray-300 text-sm font-medium;
}

/* Background Elements */
.cta-background-elements {
  @apply absolute inset-0 pointer-events-none;
}

.floating-element {
  @apply absolute rounded-full opacity-10;
  background: linear-gradient(135deg, #703a95, #8b5cf6);
  animation: float 8s ease-in-out infinite;
}

.element-1 {
  width: 200px;
  height: 200px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.element-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 10%;
  animation-delay: 3s;
}

.element-3 {
  width: 100px;
  height: 100px;
  bottom: 20%;
  left: 15%;
  animation-delay: 6s;
}

.element-4 {
  width: 120px;
  height: 120px;
  top: 30%;
  right: 25%;
  animation-delay: 2s;
}

@keyframes float {
  0%, 100% {
    transform: translateY(0) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(10deg);
  }
  66% {
    transform: translateY(10px) rotate(-10deg);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .benefits-grid {
    @apply grid-cols-2 gap-4;
  }
  
  .stat-number {
    @apply text-xl;
  }
  
  .cta-buttons {
    @apply flex-col w-full space-y-3;
  }
  
  .primary-cta-btn, .secondary-cta-btn, .tertiary-cta-btn {
    @apply w-full justify-center text-base px-6 py-3;
  }
  
  .testimonial-carousel {
    @apply p-6;
  }
  
  .testimonial-text {
    @apply text-base;
  }
  
  .urgency-content {
    @apply flex-col space-y-4;
  }
  
  .urgency-timer {
    @apply w-full;
  }
  
  .timer-display {
    @apply justify-center;
  }
  
  .timer-value {
    @apply text-xl px-2 py-1 min-w-[50px];
  }
  
  .contact-grid {
    @apply grid-cols-1 gap-4;
  }
  
  .contact-item {
    @apply justify-start;
  }
  
  .trust-items {
    @apply grid-cols-2 gap-3;
  }
  
  .trust-text {
    @apply text-xs;
  }
  
  .floating-element {
    display: none;
  }
  
  .quote-mark {
    @apply text-4xl;
  }
  
  .urgency-card {
    @apply p-4;
  }
  
  .testimonial-author {
    @apply flex-col space-x-0 space-y-2;
  }
}

@media screen and (max-width: 640px) {
  .benefits-grid {
    @apply grid-cols-1 gap-3 max-w-xs;
  }
  
  .trust-items {
    @apply grid-cols-1 gap-2;
  }
  
  .timer-display {
    @apply flex-col space-x-0 space-y-2;
  }
  
  .timer-separator {
    display: none;
  }
  
  .urgency-title {
    @apply text-lg;
  }
  
  .urgency-description {
    @apply text-sm;
  }
}
</style>