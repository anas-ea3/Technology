<template>
  <section class="engagement-cta py-20 relative overflow-hidden" style="background: linear-gradient(135deg, #5b21b6 0%, #7c3aed 50%, #4c1d95 100%) !important;">
    <!-- Background Effects -->
    <div class="absolute inset-0">
      <div class="cta-background">
        <!-- Animated gradient mesh -->
        <div class="gradient-mesh"></div>
        <!-- Floating CTA elements -->
        <div class="cta-elements">
          <div class="cta-element element-1">
            <font-awesome-icon :icon="['fas', 'rocket']" />
          </div>
          <div class="cta-element element-2">
            <font-awesome-icon :icon="['fas', 'chart-line']" />
          </div>
          <div class="cta-element element-3">
            <font-awesome-icon :icon="['fas', 'users']" />
          </div>
          <div class="cta-element element-4">
            <font-awesome-icon :icon="['fas', 'trophy']" />
          </div>
        </div>
        <!-- Energy waves -->
        <div class="energy-waves">
          <div class="wave wave-1"></div>
          <div class="wave wave-2"></div>
          <div class="wave wave-3"></div>
        </div>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <div class="cta-content max-w-4xl mx-auto text-center">
        <!-- Main CTA Header -->
        <div class="cta-header mb-12">
          <div
            class="badge bg-white/20 text-white px-6 py-3 rounded-full inline-block mb-6 border border-white/30 backdrop-blur-sm"
          >
            <div class="flex items-center justify-center">
              <font-awesome-icon
                :icon="['fas', 'lightning-bolt']"
                class="mr-2 text-yellow-300"
              />
              <span class="font-medium">Start Your Transformation</span>
            </div>
          </div>

          <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight">
            Ready to Transform Your
            <span class="text-gradient-safe bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">
              Workplace Culture?
            </span>
          </h2>

          <p class="text-xl text-purple-100 leading-relaxed mb-8">
            Join over 500+ organizations that have already revolutionized their employee 
            engagement with RadixHR's proven strategies and cutting-edge tools.
          </p>
        </div>

        <!-- CTA Options Grid -->
        <div class="cta-options grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <!-- Primary CTA - Get Started -->
          <div class="cta-option primary-option glassmorphism-light group">
            <div class="option-header">
              <div class="option-icon">
                <font-awesome-icon :icon="['fas', 'rocket']" />
              </div>
              <h3 class="option-title">Get Started Today</h3>
              <p class="option-subtitle">Begin your engagement journey</p>
            </div>

            <div class="option-content">
              <p class="option-description">
                Schedule a personalized consultation with our engagement experts 
                to assess your current state and design a custom strategy.
              </p>

              <div class="option-features">
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'check']" class="feature-icon" />
                  <span>Free 60-minute consultation</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'check']" class="feature-icon" />
                  <span>Custom engagement assessment</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'check']" class="feature-icon" />
                  <span>Tailored strategy roadmap</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'check']" class="feature-icon" />
                  <span>No commitment required</span>
                </div>
              </div>

              <div class="option-action">
                <NuxtLink to="/contact">
                  <button class="cta-button primary-button">
                    <span class="button-text">Schedule Free Consultation</span>
                    <div class="button-icon">
                      <font-awesome-icon :icon="['fas', 'calendar-plus']" />
                    </div>
                    <div class="button-effect"></div>
                  </button>
                </NuxtLink>
                <p class="action-note">
                  <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                  Usually responds within 2 hours
                </p>
              </div>
            </div>
          </div>

          <!-- Secondary CTA - Demo -->
          <div class="cta-option secondary-option glassmorphism-light group">
            <div class="option-header">
              <div class="option-icon">
                <font-awesome-icon :icon="['fas', 'play-circle']" />
              </div>
              <h3 class="option-title">See It In Action</h3>
              <p class="option-subtitle">Watch our platform demo</p>
            </div>

            <div class="option-content">
              <p class="option-description">
                Experience our engagement platform firsthand with a live demonstration 
                of key features and real client success stories.
              </p>

              <div class="option-features">
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'check']" class="feature-icon" />
                  <span>20-minute interactive demo</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'check']" class="feature-icon" />
                  <span>Real-time analytics showcase</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'check']" class="feature-icon" />
                  <span>Q&A with product experts</span>
                </div>
                <div class="feature-item">
                  <font-awesome-icon :icon="['fas', 'check']" class="feature-icon" />
                  <span>Industry-specific examples</span>
                </div>
              </div>

              <div class="option-action">
                <NuxtLink to="/contact">
                  <button class="cta-button secondary-button">
                    <span class="button-text">Watch Live Demo</span>
                    <div class="button-icon">
                      <font-awesome-icon :icon="['fas', 'video']" />
                    </div>
                    <div class="button-effect"></div>
                  </button>
                </NuxtLink>
                <p class="action-note">
                  <font-awesome-icon :icon="['fas', 'users']" class="mr-1" />
                  Join 50+ demos this month
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators mt-12">
          <div class="indicators-container glassmorphism-light">
            <div class="indicators-grid grid grid-cols-2 md:grid-cols-4 gap-6">
              <div class="indicator-item">
                <div class="indicator-icon">
                  <font-awesome-icon :icon="['fas', 'shield-alt']" />
                </div>
                <div class="indicator-text">
                  <div class="indicator-title">Secure & Compliant</div>
                  <div class="indicator-subtitle">ISO 27001 Certified</div>
                </div>
              </div>

              <div class="indicator-item">
                <div class="indicator-icon">
                  <font-awesome-icon :icon="['fas', 'headset']" />
                </div>
                <div class="indicator-text">
                  <div class="indicator-title">24/7 Support</div>
                  <div class="indicator-subtitle">Dedicated Success Team</div>
                </div>
              </div>

              <div class="indicator-item">
                <div class="indicator-icon">
                  <font-awesome-icon :icon="['fas', 'chart-bar']" />
                </div>
                <div class="indicator-text">
                  <div class="indicator-title">Proven Results</div>
                  <div class="indicator-subtitle">500+ Implementations</div>
                </div>
              </div>

              <div class="indicator-item">
                <div class="indicator-icon">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <div class="indicator-text">
                  <div class="indicator-title">Quick Setup</div>
                  <div class="indicator-subtitle">30-Day Implementation</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Urgency Section -->
        <div class="urgency-section mt-12">
          <div class="urgency-content glassmorphism-light">
            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div class="urgency-text text-left">
                <h3 class="urgency-title text-2xl font-bold text-white mb-4">
                  Limited Time: Implementation Bonus
                </h3>
                <p class="urgency-description text-purple-100 leading-relaxed mb-4">
                  Organizations that start their engagement transformation this month receive 
                  complimentary setup, additional analytics features, and 3 months of premium support.
                </p>
                <div class="urgency-benefits">
                  <div class="benefit-item">
                    <font-awesome-icon :icon="['fas', 'gift']" class="benefit-icon" />
                    <span>Free implementation setup (Value: $5,000)</span>
                  </div>
                  <div class="benefit-item">
                    <font-awesome-icon :icon="['fas', 'chart-line']" class="benefit-icon" />
                    <span>Premium analytics package (3 months free)</span>
                  </div>
                  <div class="benefit-item">
                    <font-awesome-icon :icon="['fas', 'phone-alt']" class="benefit-icon" />
                    <span>Dedicated success manager included</span>
                  </div>
                </div>
              </div>

              <div class="urgency-visual">
                <div class="countdown-timer">
                  <div class="timer-header">
                    <font-awesome-icon :icon="['fas', 'hourglass-half']" class="timer-icon" />
                    <span class="timer-label">Offer Expires In:</span>
                  </div>
                  <div class="timer-display">
                    <div class="time-unit">
                      <div class="time-value">{{ countdown.days }}</div>
                      <div class="time-label">Days</div>
                    </div>
                    <div class="time-separator">:</div>
                    <div class="time-unit">
                      <div class="time-value">{{ countdown.hours }}</div>
                      <div class="time-label">Hours</div>
                    </div>
                    <div class="time-separator">:</div>
                    <div class="time-unit">
                      <div class="time-value">{{ countdown.minutes }}</div>
                      <div class="time-label">Min</div>
                    </div>
                  </div>
                  <div class="timer-action">
                    <NuxtLink to="/contact">
                      <button class="urgency-button">
                        Claim Your Bonus Now
                        <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
                      </button>
                    </NuxtLink>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Contact Information -->
        <!-- <div class="contact-info mt-12">
          <div class="contact-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="contact-item">
              <div class="contact-icon">
                <font-awesome-icon :icon="['fas', 'phone']" />
              </div>
              <div class="contact-details">
                <div class="contact-label">Call Us Directly</div>
                <a href="tel:+971528621714" class="contact-value">
                  +971 52 86 21714
                </a>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">
                <font-awesome-icon :icon="['fas', 'envelope']" />
              </div>
              <div class="contact-details">
                <div class="contact-label">Email Our Team</div>
                <a href="mailto:engagement@radixhr.com" class="contact-value">
                  engagement@radixhr.com
                </a>
              </div>
            </div>

            <div class="contact-item">
              <div class="contact-icon">
                <font-awesome-icon :icon="['fas', 'map-marker-alt']" />
              </div>
              <div class="contact-details">
                <div class="contact-label">Visit Our Office</div>
                <div class="contact-value">
                  Dubai, UAE
                </div>
              </div>
            </div>
          </div>
        </div> -->
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'EngagementCTA',
  data() {
    return {
      countdown: {
        days: 15,
        hours: 8,
        minutes: 30,
      },
      countdownInterval: null as NodeJS.Timeout | null,
    }
  },
  mounted() {
    this.startCountdown()
    this.animateOnScroll()
  },
  beforeDestroy() {
    if (this.countdownInterval) {
      clearInterval(this.countdownInterval)
    }
  },
  methods: {
    startCountdown() {
      // Set target date (15 days from now)
      const targetDate = new Date()
      targetDate.setDate(targetDate.getDate() + 15)
      targetDate.setHours(23, 59, 59, 999)

      this.countdownInterval = setInterval(() => {
        const now = new Date().getTime()
        const distance = targetDate.getTime() - now

        if (distance > 0) {
          this.countdown.days = Math.floor(distance / (1000 * 60 * 60 * 24))
          this.countdown.hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
          this.countdown.minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
        } else {
          // Reset to 15 days when countdown reaches 0
          targetDate.setDate(targetDate.getDate() + 15)
        }
      }, 60000) // Update every minute
    },

    animateOnScroll() {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate')
            }
          })
        },
        { threshold: 0.1 }
      )

      const animatedElements = document.querySelectorAll('.cta-option, .trust-indicators, .urgency-section')
      animatedElements.forEach((element) => observer.observe(element))
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for engagement colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #fcd34d, #fdba74);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #f59e0b; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #f59e0b !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #f59e0b !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #f59e0b !important;
  background: linear-gradient(135deg, #fcd34d, #fdba74) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Background Effects */
.cta-background {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.gradient-mesh {
  background: 
    radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 80%, rgba(255, 193, 7, 0.1) 0%, transparent 50%),
    radial-gradient(circle at 40% 60%, rgba(255, 255, 255, 0.05) 0%, transparent 50%) !important;
  background-size: 600px 600px, 400px 400px, 800px 800px;
  animation: meshFlow 20s ease-in-out infinite;
}

@keyframes meshFlow {
  0%, 100% { transform: translate(0px, 0px) rotate(0deg); }
  33% { transform: translate(50px, -50px) rotate(1deg); }
  66% { transform: translate(-40px, 40px) rotate(-1deg); }
}

.cta-elements {
  position: absolute;
  inset: 0;
}

.cta-element {
  position: absolute;
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.1);
  border: 2px solid rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: rgba(255, 255, 255, 0.7);
  font-size: 1.5rem;
  animation: elementFloat 8s ease-in-out infinite;
  backdrop-filter: blur(10px);
}

.element-1 {
  top: 15%;
  left: 10%;
  animation-delay: 0s;
}

.element-2 {
  top: 25%;
  right: 15%;
  animation-delay: 2s;
}

.element-3 {
  bottom: 30%;
  left: 20%;
  animation-delay: 4s;
}

.element-4 {
  bottom: 20%;
  right: 25%;
  animation-delay: 6s;
}

@keyframes elementFloat {
  0%, 100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.7;
  }
  50% {
    transform: translateY(-30px) rotate(180deg);
    opacity: 1;
  }
}

.energy-waves {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.wave {
  position: absolute;
  border: 2px solid rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: waveExpand 4s ease-out infinite;
}

.wave-1 {
  width: 200px;
  height: 200px;
  animation-delay: 0s;
}

.wave-2 {
  width: 400px;
  height: 400px;
  animation-delay: 1s;
}

.wave-3 {
  width: 600px;
  height: 600px;
  animation-delay: 2s;
}

@keyframes waveExpand {
  0% {
    opacity: 1;
    transform: translate(-50%, -50%) scale(0);
  }
  100% {
    opacity: 0;
    transform: translate(-50%, -50%) scale(1);
  }
}

/* Glassmorphism Light */
.glassmorphism-light {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

/* CTA Options */
.cta-options {
  max-width: 1000px;
  margin: 0 auto;
}

.cta-option {
  padding: 2.5rem;
  border-radius: 2rem;
  transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
  opacity: 0;
  transform: translateY(50px);
  position: relative;
  overflow: hidden;
}

.cta-option.animate {
  opacity: 1;
  transform: translateY(0);
}

.cta-option:hover {
  transform: translateY(-10px) scale(1.02);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.2);
}

.cta-option::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.cta-option:hover::before {
  opacity: 1;
}

/* Option Header */
.option-header {
  text-align: center;
  margin-bottom: 2rem;
  position: relative;
  z-index: 10;
}

.option-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 1.5rem;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.1)) !important;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  color: white;
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.1);
  animation: iconGlow 3s ease-in-out infinite;
}

@keyframes iconGlow {
  0%, 100% { 
    box-shadow: 0 8px 25px rgba(255, 255, 255, 0.1); 
    transform: scale(1);
  }
  50% { 
    box-shadow: 0 8px 35px rgba(255, 255, 255, 0.2); 
    transform: scale(1.05);
  }
}

.option-title {
  font-size: 1.75rem;
  font-weight: bold;
  color: white;
  margin-bottom: 0.5rem;
}

.option-subtitle {
  color: rgba(255, 255, 255, 0.8);
  font-size: 1.1rem;
}

/* Option Content */
.option-content {
  position: relative;
  z-index: 10;
}

.option-description {
  color: rgba(255, 255, 255, 0.9);
  line-height: 1.6;
  margin-bottom: 2rem;
  font-size: 1.05rem;
}

.option-features {
  margin-bottom: 2rem;
}

.feature-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.95rem;
}

.feature-icon {
  color: #fbbf24;
  font-size: 0.9rem;
  flex-shrink: 0;
}

/* CTA Buttons */
.option-action {
  text-align: center;
}

.cta-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 1rem 2.5rem;
  border-radius: 3rem;
  font-weight: 600;
  font-size: 1.1rem;
  transition: all 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
  overflow: hidden;
  border: none;
  cursor: pointer;
  min-width: 280px;
  margin-bottom: 1rem;
}

.primary-button {
  background: linear-gradient(135deg, #ffffff, #f3f4f6) !important;
  color: #dc2626;
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.3);
}

.primary-button:hover {
  background: linear-gradient(135deg, #f9fafb, #e5e7eb) !important;
  transform: translateY(-3px);
  box-shadow: 0 15px 35px rgba(255, 255, 255, 0.4);
}

.secondary-button {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.secondary-button:hover {
  background: rgba(255, 255, 255, 0.3);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-3px);
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2);
}

.button-text {
  position: relative;
  z-index: 10;
  margin-right: 0.75rem;
}

.button-icon {
  position: relative;
  z-index: 10;
  font-size: 1.2rem;
  transition: transform 0.3s ease;
}

.cta-button:hover .button-icon {
  transform: translateX(4px);
}

.button-effect {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
  opacity: 0;
  transition: opacity 0.3s ease;
}

.cta-button:hover .button-effect {
  opacity: 1;
}

.action-note {
  color: rgba(255, 255, 255, 0.7);
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

/* Trust Indicators */
.trust-indicators {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.trust-indicators.animate {
  opacity: 1;
  transform: translateY(0);
}

.indicators-container {
  padding: 2rem;
  border-radius: 1.5rem;
}

.indicator-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-align: left;
}

.indicator-icon {
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fbbf24;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.indicator-title {
  font-weight: 600;
  color: white;
  margin-bottom: 0.25rem;
}

.indicator-subtitle {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
}

/* Urgency Section */
.urgency-section {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s ease;
}

.urgency-section.animate {
  opacity: 1;
  transform: translateY(0);
}

.urgency-content {
  padding: 2.5rem;
  border-radius: 2rem;
  border: 2px solid rgba(255, 193, 7, 0.3);
}

.urgency-title {
  color: white;
}

.urgency-description {
  font-size: 1.05rem;
}

.urgency-benefits {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.benefit-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: rgba(255, 255, 255, 0.9);
  font-size: 0.9rem;
}

.benefit-icon {
  color: #fbbf24;
  font-size: 0.9rem;
  flex-shrink: 0;
}

/* Countdown Timer */
.countdown-timer {
  text-align: center;
  padding: 2rem;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 1.5rem;
  border: 2px solid rgba(255, 193, 7, 0.3);
}

.timer-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.timer-icon {
  color: #fbbf24;
  font-size: 1.25rem;
}

.timer-label {
  color: white;
  font-weight: 600;
}

.timer-display {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  margin-bottom: 2rem;
}

.time-unit {
  text-align: center;
  min-width: 60px;
}

.time-value {
  font-size: 2.5rem;
  font-weight: bold;
  color: #fbbf24;
  font-family: 'JetBrains Mono', monospace;
  line-height: 1;
}

.time-label {
  font-size: 0.8rem;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.time-separator {
  font-size: 2rem;
  color: #fbbf24;
  font-weight: bold;
}

.urgency-button {
  padding: 0.75rem 2rem;
  background: linear-gradient(135deg, #fbbf24, #f59e0b) !important;
  color: #92400e;
  border: none;
  border-radius: 2rem;
  font-weight: 600;
  font-size: 1rem;
  transition: all 0.3s ease;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
}

.urgency-button:hover {
  background: linear-gradient(135deg, #f59e0b, #d97706) !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(251, 191, 36, 0.4);
}

/* Contact Information */
.contact-info {
  margin-top: 3rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  text-align: left;
}

.contact-icon {
  width: 50px;
  height: 50px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fbbf24;
  font-size: 1.25rem;
  flex-shrink: 0;
}

.contact-label {
  font-size: 0.85rem;
  color: rgba(255, 255, 255, 0.7);
  margin-bottom: 0.25rem;
}

.contact-value {
  font-weight: 600;
  color: white;
  text-decoration: none;
  transition: color 0.2s ease;
}

.contact-value:hover {
  color: #fbbf24;
}

/* Animation Delays */
.primary-option { animation-delay: 0.2s; }
.secondary-option { animation-delay: 0.4s; }

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .cta-options {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .indicators-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1.5rem;
  }

  .urgency-content {
    padding: 2rem;
  }

  .urgency-content .grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }
}

@media screen and (max-width: 768px) {
  .cta-option {
    padding: 2rem;
  }

  .option-icon {
    width: 60px;
    height: 60px;
    font-size: 1.5rem;
  }

  .option-title {
    font-size: 1.5rem;
  }

  .cta-button {
    width: 100%;
    min-width: auto;
  }

  .indicators-grid {
    grid-template-columns: 1fr;
  }

  .indicator-item {
    justify-content: center;
    text-align: center;
    flex-direction: column;
    gap: 0.75rem;
  }

  .timer-display {
    gap: 0.75rem;
  }

  .time-value {
    font-size: 2rem;
  }

  .time-separator {
    font-size: 1.5rem;
  }

  .contact-grid {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .contact-item {
    justify-content: center;
    text-align: center;
    flex-direction: column;
    gap: 0.75rem;
  }

  .urgency-content {
    padding: 1.5rem;
  }

  .countdown-timer {
    padding: 1.5rem;
  }
}
</style>