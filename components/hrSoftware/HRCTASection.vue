<template>
  <div
    class="hr-cta-section relative py-20 overflow-hidden"
    style="background: linear-gradient(135deg, #581c87 0%, #1e3a8a 50%, #312e81 100%) !important;"
  >
    <!-- Animated Background -->
    <div class="absolute inset-0">
      <!-- Floating Elements -->
      <div class="floating-elements">
        <div class="floating-orb orb-1"></div>
        <div class="floating-orb orb-2"></div>
        <div class="floating-orb orb-3"></div>
        <div class="floating-orb orb-4"></div>
      </div>

      <!-- Grid Pattern -->
      <div class="absolute inset-0 opacity-10">
        <svg class="w-full h-full" viewBox="0 0 100 100">
          <defs>
            <pattern
              id="cta-grid"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20,0 L 0,0 0,20"
                fill="none"
                stroke="#ffffff"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <div class="max-w-6xl mx-auto">
        <!-- Main CTA Content -->
        <div class="text-center mb-16">
          <!-- Badge -->
          <div class="cta-badge">
            <div class="badge-glow"></div>
            <div class="badge-content">
              <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
              <span class="font-semibold">Ready to Transform Your HR?</span>
            </div>
          </div>

          <!-- Main Heading -->
          <h2
            class="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight"
          >
            Start Your
            <span class="cta-gradient-text-safe">HR Revolution</span>
            <br />Today
          </h2>

          <!-- Description -->
          <p
            class="text-xl lg:text-2xl text-gray-200 mb-12 max-w-4xl mx-auto leading-relaxed"
          >
            Join hundreds of companies already using RadixHR to streamline
            operations, boost efficiency, and transform their workforce
            management. Experience the difference modern HR software can make.
          </p>

          <!-- Stats Row -->
          <div class="stats-row mb-12">
            <div class="stat-item">
              <div class="stat-number" data-target="500">500+</div>
              <div class="stat-label">Companies Trust Us</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <div class="stat-number" data-target="10000">10,000+</div>
              <div class="stat-label">Employees Managed</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <div class="stat-number" data-target="99">99.9%</div>
              <div class="stat-label">Uptime Guarantee</div>
            </div>
            <div class="stat-divider"></div>
            <div class="stat-item">
              <div class="stat-number" data-target="24">24/7</div>
              <div class="stat-label">Support Available</div>
            </div>
          </div>

          <!-- Primary CTA Buttons -->
          <div class="cta-buttons mt-12">
            <NuxtLink to="/contact" class="cta-primary">
              <div class="button-glow"></div>
              <div class="button-content">
                <font-awesome-icon :icon="['fas', 'rocket']" class="mr-3" />
                <span class="button-text">Start Free Trial</span>
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="ml-3 group-hover:translate-x-1 transition-transform"
                />
              </div>
            </NuxtLink>

            <button class="cta-secondary" @click="openDemo">
              <div class="button-content">
                <font-awesome-icon
                  :icon="['fas', 'circle-play']"
                  class="mr-3"
                />
                <span class="button-text">Watch Demo</span>
              </div>
            </button>
          </div>
        </div>

        <!-- Features Grid -->
        <div class="features-highlight-grid mb-16">
          <div class="feature-highlight">
            <div class="feature-icon setup-icon">
              <font-awesome-icon :icon="['fas', 'bolt']" />
            </div>
            <h3 class="feature-title">Quick Setup</h3>
            <p class="feature-desc">Get started in minutes, not months</p>
          </div>

          <div class="feature-highlight">
            <div class="feature-icon support-icon">
              <font-awesome-icon :icon="['fas', 'headset']" />
            </div>
            <h3 class="feature-title">24/7 Support</h3>
            <p class="feature-desc">Expert help whenever you need it</p>
          </div>

          <div class="feature-highlight">
            <div class="feature-icon secure-icon">
              <font-awesome-icon :icon="['fas', 'shield']" />
            </div>
            <h3 class="feature-title">Bank-Grade Security</h3>
            <p class="feature-desc">Your data is always protected</p>
          </div>

          <div class="feature-highlight">
            <div class="feature-icon integration-icon">
              <font-awesome-icon :icon="['fas', 'plug']" />
            </div>
            <h3 class="feature-title">Easy Integration</h3>
            <p class="feature-desc">Works with your existing tools</p>
          </div>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators">
          <div class="trust-content">
            <h3 class="trust-title">
              Trusted by Leading Companies Across the UAE
            </h3>
            <p class="trust-subtitle">
              Join the growing number of businesses that rely on RadixHR for
              their HR operations
            </p>

            <div class="trust-features">
              <div class="trust-feature">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="trust-check"
                />
                <span>UAE Labor Law Compliant</span>
              </div>
              <div class="trust-feature">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="trust-check"
                />
                <span>ISO 27001 Certified</span>
              </div>
              <div class="trust-feature">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="trust-check"
                />
                <span>GDPR Compliant</span>
              </div>
              <div class="trust-feature">
                <font-awesome-icon
                  :icon="['fas', 'check']"
                  class="trust-check"
                />
                <span>99.9% Uptime SLA</span>
              </div>
            </div>
          </div>

          <div class="guarantee-badge">
            <div class="badge-inner">
              <font-awesome-icon
                :icon="['fas', 'medal']"
                class="guarantee-icon"
              />
              <div class="guarantee-text">
                <div class="guarantee-title">30-Day</div>
                <div class="guarantee-subtitle">Money Back Guarantee</div>
              </div>
            </div>
          </div>
        </div>

        <!-- Final CTA -->
        <!-- <div class="final-cta">
          <div class="urgency-message">
            <font-awesome-icon :icon="['fas', 'clock']" class="urgency-icon" />
            <span class="urgency-text">
              Limited Time: Get 3 months free with annual subscription
            </span>
          </div>

          <div class="contact-options">
            <div class="contact-option">
              <a href="tel:+971528621714" class="contact-link phone-link">
                <div class="contact-icon">
                  <font-awesome-icon :icon="['fas', 'phone']" />
                </div>
                <div class="contact-details">
                  <div class="contact-label">Call Now</div>
                  <div class="contact-value">+971 52 86 21714</div>
                </div>
              </a>
            </div>

            <div class="contact-option">
              <NuxtLink to="/contact" class="contact-link email-link">
                <div class="contact-icon">
                  <font-awesome-icon :icon="['fas', 'envelope']" />
                </div>
                <div class="contact-details">
                  <div class="contact-label">Get Quote</div>
                  <div class="contact-value">Free Consultation</div>
                </div>
              </NuxtLink>
            </div>

            <div class="contact-option">
              <button class="contact-link demo-link" @click="scheduleDemo">
                <div class="contact-icon">
                  <font-awesome-icon :icon="['fas', 'calendar']" />
                </div>
                <div class="contact-details">
                  <div class="contact-label">Book Demo</div>
                  <div class="contact-value">See It Live</div>
                </div>
              </button>
            </div>
          </div>
        </div> -->
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'HRCTASection',
  mounted() {
    this.animateStats()
  },
  methods: {
    animateStats() {
      const statNumbers = document.querySelectorAll('[data-target]')
      statNumbers.forEach((stat) => {
        const target = parseInt(stat.getAttribute('data-target') || '0')
        const suffix = stat.textContent?.includes('+')
          ? '+'
          : stat.textContent?.includes('%')
          ? '%'
          : stat.textContent?.includes('/')
          ? '/7'
          : ''

        let current = 0
        const increment = target / 100
        const timer = setInterval(() => {
          current += increment
          if (current >= target) {
            stat.textContent = target + suffix
            clearInterval(timer)
          } else {
            stat.textContent = Math.floor(current) + suffix
          }
        }, 20)
      })
    },
    openDemo() {
      // Handle demo opening logic
      this.$router.push('/contact?demo=true')
    },
    scheduleDemo() {
      // Handle demo scheduling logic
      this.$router.push('/contact?schedule=demo')
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Floating Elements */
.floating-elements {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.floating-orb {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(
    circle,
    rgba(168, 85, 247, 0.15),
    rgba(59, 130, 246, 0.1)
  );
  animation: floatOrb 8s ease-in-out infinite;
}

.orb-1 {
  width: 120px;
  height: 120px;
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.orb-2 {
  width: 80px;
  height: 80px;
  top: 20%;
  right: 10%;
  animation-delay: 2s;
}

.orb-3 {
  width: 100px;
  height: 100px;
  bottom: 20%;
  left: 15%;
  animation-delay: 4s;
}

.orb-4 {
  width: 60px;
  height: 60px;
  bottom: 30%;
  right: 20%;
  animation-delay: 6s;
}

@keyframes floatOrb {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.3;
  }
  33% {
    transform: translate(20px, -20px) scale(1.1);
    opacity: 0.6;
  }
  66% {
    transform: translate(-15px, 15px) scale(0.9);
    opacity: 0.4;
  }
}

/* CTA Badge */
.cta-badge {
  @apply relative inline-block mb-8;
}

.badge-glow {
  @apply absolute inset-0 rounded-full;
  background: linear-gradient(
    135deg,
    rgba(168, 85, 247, 0.3),
    rgba(59, 130, 246, 0.3)
  );
  filter: blur(20px);
  animation: badgeGlow 3s ease-in-out infinite;
}

.badge-content {
  @apply relative px-8 py-4 rounded-full border backdrop-blur-sm;
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
  color: white;
  font-size: 16px;
}

@keyframes badgeGlow {
  0%,
  100% {
    opacity: 0.5;
    transform: scale(1);
  }
  50% {
    opacity: 0.8;
    transform: scale(1.05);
  }
}

/* Gradient Text Safe */
.cta-gradient-text-safe {
  background: linear-gradient(135deg, #a855f7, #3b82f6, #06b6d4);
  background-size: 300% 300%;
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  animation: gradientShift 4s ease-in-out infinite;
  color: #a855f7; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .cta-gradient-text-safe {
    color: #a855f7 !important;
    background: none !important;
    animation: none !important;
  }
}

@keyframes gradientShift {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

/* Stats Row */
.stats-row {
  @apply flex items-center justify-center gap-8 flex-wrap;
  max-width: 800px;
  margin: 0 auto;
}

.stat-item {
  @apply text-center;
}

.stat-number {
  @apply text-3xl lg:text-4xl font-bold text-white mb-2;
  background: linear-gradient(135deg, #a855f7, #3b82f6);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.stat-label {
  @apply text-sm text-gray-300;
}

.stat-divider {
  width: 1px;
  height: 60px;
  background: linear-gradient(
    to bottom,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
}

/* CTA Buttons */
.cta-buttons {
  @apply flex flex-col sm:flex-row gap-6 justify-center items-center;
  align-items: stretch;
}

.cta-primary {
  position: relative;
  cursor: pointer;
  display: inline-block;
  margin: 0;
  padding: 0;
}

.cta-primary:hover {
  color: white;
}

.cta-primary .button-glow {
  @apply absolute inset-0 rounded-xl;
  background: linear-gradient(135deg, #a855f7, #3b82f6);
  filter: blur(20px);
  opacity: 0.6;
  transition: all 0.3s ease;
}

.cta-primary:hover .button-glow {
  opacity: 0.8;
  transform: scale(1.05);
}

.cta-primary .button-content {
  @apply relative px-10 py-5 rounded-xl font-bold text-lg text-white transition-all duration-300;
  background: linear-gradient(135deg, #a855f7, #3b82f6);
  box-shadow: 0 8px 25px rgba(168, 85, 247, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

.cta-primary:hover .button-content {
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(168, 85, 247, 0.6);
}

.cta-secondary {
  @apply px-10 py-5 rounded-xl font-bold text-lg text-white border-2 transition-all duration-300 cursor-pointer;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border-color: rgba(255, 255, 255, 0.2);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

.cta-secondary:hover {
  background: rgba(255, 255, 255, 0.2);
  border-color: rgba(255, 255, 255, 0.4);
  transform: translateY(-2px);
  box-shadow: 0 12px 35px rgba(0, 0, 0, 0.3);
}

.cta-secondary .button-content {
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
}

/* Features Highlight Grid */
.features-highlight-grid {
  @apply grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8;
}

.feature-highlight {
  @apply text-center p-6 rounded-2xl transition-all duration-300;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.feature-highlight:hover {
  transform: translateY(-4px);
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.2);
}

.feature-icon {
  @apply w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-xl;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.setup-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.support-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.secure-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.integration-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.feature-title {
  @apply text-lg font-bold text-white mb-2;
}

.feature-desc {
  @apply text-sm text-gray-300;
}

/* Trust Indicators */
.trust-indicators {
  @apply flex flex-col lg:flex-row items-center justify-between gap-8 p-8 rounded-2xl;
  background: rgba(255, 255, 255, 0.05);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1);
}

.trust-content {
  @apply flex-1;
}

.trust-title {
  @apply text-2xl font-bold text-white mb-2;
}

.trust-subtitle {
  @apply text-gray-300 mb-6;
}

.trust-features {
  @apply grid grid-cols-1 sm:grid-cols-2 gap-4;
}

.trust-feature {
  @apply flex items-center space-x-3 text-gray-200;
}

.trust-check {
  @apply text-green-400;
}

.guarantee-badge {
  @apply p-6;
}

.badge-inner {
  @apply flex items-center gap-4 p-6 rounded-2xl;
  background: linear-gradient(
    135deg,
    rgba(34, 197, 94, 0.2),
    rgba(16, 185, 129, 0.2)
  );
  border: 1px solid rgba(34, 197, 94, 0.3);
}

.guarantee-icon {
  @apply text-3xl text-green-400;
}

.guarantee-title {
  @apply text-xl font-bold text-white;
}

.guarantee-subtitle {
  @apply text-sm text-gray-300;
}

/* Final CTA */
.final-cta {
  @apply mt-16 text-center;
}

.urgency-message {
  @apply inline-flex items-center gap-3 px-6 py-3 rounded-full mb-8;
  background: linear-gradient(
    135deg,
    rgba(245, 158, 11, 0.2),
    rgba(217, 119, 6, 0.2)
  );
  border: 1px solid rgba(245, 158, 11, 0.3);
  color: #fbbf24;
}

.urgency-icon {
  @apply text-lg;
  animation: pulse 2s infinite;
}

.urgency-text {
  @apply font-semibold;
}

.contact-options {
  @apply flex flex-col sm:flex-row gap-6 justify-center items-center max-w-4xl mx-auto;
}

.contact-option {
  @apply flex-1;
}

.contact-link {
  @apply flex items-center gap-4 p-6 rounded-2xl transition-all duration-300 cursor-pointer w-full;
  background: rgba(255, 255, 255, 0.05) !important;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.1) !important;
  text-decoration: none !important;
  color: white !important;
  min-height: 80px;
  height: auto;
  box-sizing: border-box;
}

.contact-link:hover {
  background: rgba(255, 255, 255, 0.1) !important;
  border-color: rgba(255, 255, 255, 0.2) !important;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}


.contact-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
  min-width: 48px;
  min-height: 48px;
  flex-shrink: 0;
}

.phone-link .contact-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.email-link .contact-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}


.demo-link .contact-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.contact-details {
  @apply text-left;
  flex: 1;
}

.contact-label {
  @apply text-sm text-gray-300;
  color: #d1d5db !important;
  font-size: 14px;
  margin-bottom: 4px;
}

.contact-value {
  @apply font-semibold text-white;
  color: #ffffff !important;
  font-size: 16px;
  font-weight: 600;
}


/* Mobile Responsiveness */
@media (max-width: 768px) {
  .stats-row {
    @apply grid grid-cols-2 gap-6;
  }

  .stat-divider {
    display: none;
  }

  .features-highlight-grid {
    @apply grid-cols-1 sm:grid-cols-2;
  }

  .trust-indicators {
    @apply flex-col text-center;
  }

  .trust-features {
    @apply grid-cols-1;
  }

  .contact-options {
    @apply flex-col;
  }

  .contact-link {
    @apply justify-center text-center;
  }

  .guarantee-badge {
    @apply p-0;
  }

  .badge-inner {
    @apply flex-col text-center;
  }
}

@media (max-width: 480px) {
  .cta-buttons {
    @apply flex-col w-full;
  }

  .cta-primary,
  .cta-secondary {
    @apply w-full;
  }

  .cta-primary .button-content,
  .cta-secondary .button-content {
    @apply justify-center;
  }

  .stats-row {
    @apply grid-cols-1;
  }
}
</style>
