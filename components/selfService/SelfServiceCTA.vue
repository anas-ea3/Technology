<template>
  <section
    class="self-service-cta py-20 cta-background-gradient relative overflow-hidden"
  >
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <!-- Animated Gradient Overlay -->
      <div
        class="absolute inset-0 cta-overlay-gradient animate-gradient-shift"
      ></div>

      <!-- Floating Shapes -->
      <div class="floating-shapes">
        <div class="shape shape-1"></div>
        <div class="shape shape-2"></div>
        <div class="shape shape-3"></div>
        <div class="shape shape-4"></div>
        <div class="shape shape-5"></div>
      </div>

      <!-- Grid Pattern -->
      <div class="absolute inset-0 opacity-10">
        <svg
          class="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern
              id="cta-grid"
              width="10"
              height="10"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 10 0 L 0 0 0 10"
                fill="none"
                stroke="currentColor"
                stroke-width="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#cta-grid)" />
        </svg>
      </div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Main CTA Content -->
      <div class="cta-content text-center max-w-4xl mx-auto">
        <!-- Badge -->
        <div
          class="badge bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full inline-block mb-8 border border-white/20"
          :class="{ 'animate-in': isVisible }"
        >
          <div class="flex items-center justify-center">
            <div
              class="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"
            ></div>
            <span class="font-medium text-white">Ready to Get Started?</span>
          </div>
        </div>

        <!-- Main Headline -->
        <h2
          class="cta-headline text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-6 leading-tight"
          :class="{ 'animate-in': isVisible }"
        >
          Transform Your HR with
          <span
            class="text-gradient-cta"
          >
            Self-Service Excellence
          </span>
        </h2>

        <!-- Subheading -->
        <p
          class="cta-description text-xl lg:text-2xl text-gray-300 mb-12 leading-relaxed max-w-3xl mx-auto"
          :class="{ 'animate-in': isVisible }"
        >
          Join 500+ companies that have revolutionized their HR operations.
          Start your free trial today and experience the power of employee
          self-service.
        </p>

        <!-- Action Buttons -->
        <div
          class="cta-buttons flex flex-col sm:flex-row gap-4 justify-center mb-12"
          :class="{ 'animate-in': isVisible }"
        >
          <NuxtLink to="/contact" class="btn-primary group">
            <font-awesome-icon :icon="['fas', 'rocket']" class="mr-3" />
            Start Free Trial
            <div class="ml-3 transition-transform group-hover:translate-x-1">
              <font-awesome-icon :icon="['fas', 'arrow-right']" />
            </div>
          </NuxtLink>

          <NuxtLink to="/contact" class="btn-secondary group">
            <font-awesome-icon :icon="['fas', 'calendar']" class="mr-3" />
            Schedule Demo
            <div class="ml-3 transition-transform group-hover:translate-x-1">
              <font-awesome-icon :icon="['fas', 'external-link-alt']" />
            </div>
          </NuxtLink>
        </div>

        <!-- Trust Indicators -->
        <div class="trust-indicators" :class="{ 'animate-in': isVisible }">
          <div
            class="trust-text text-gray-400 text-sm mb-6 uppercase tracking-wider font-semibold"
          >
            Trusted by Leading Companies
          </div>

          <div
            class="trust-logos grid grid-cols-2 md:grid-cols-4 gap-8 items-center justify-center opacity-60"
          >
            <div class="trust-logo flex items-center justify-center">
              <div
                class="logo-placeholder w-24 h-12 bg-white/20 rounded-lg backdrop-blur-sm flex items-center justify-center"
              >
                <span class="text-white text-xs font-semibold">COMPANY</span>
              </div>
            </div>
            <div class="trust-logo flex items-center justify-center">
              <div
                class="logo-placeholder w-24 h-12 bg-white/20 rounded-lg backdrop-blur-sm flex items-center justify-center"
              >
                <span class="text-white text-xs font-semibold">ENTERPRISE</span>
              </div>
            </div>
            <div class="trust-logo flex items-center justify-center">
              <div
                class="logo-placeholder w-24 h-12 bg-white/20 rounded-lg backdrop-blur-sm flex items-center justify-center"
              >
                <span class="text-white text-xs font-semibold">SOLUTIONS</span>
              </div>
            </div>
            <div class="trust-logo flex items-center justify-center">
              <div
                class="logo-placeholder w-24 h-12 bg-white/20 rounded-lg backdrop-blur-sm flex items-center justify-center"
              >
                <span class="text-white text-xs font-semibold">GROUP</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Value Proposition Cards -->
      <div class="value-props mt-20">
        <div class="props-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          <div
            class="value-card bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.2s' }"
          >
            <div
              class="card-icon w-16 h-16 card-icon-cyan rounded-2xl flex items-center justify-center mb-6 text-white text-2xl"
            >
              <font-awesome-icon :icon="['fas', 'bolt']" />
            </div>
            <h3 class="card-title text-xl font-bold text-white mb-4">
              Instant Implementation
            </h3>
            <p class="card-description text-gray-300 leading-relaxed">
              Get up and running in 48 hours with our proven setup process and
              dedicated onboarding team.
            </p>
            <div class="card-highlight mt-4 text-cyan-400 font-semibold">
              <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
              48-hour setup guarantee
            </div>
          </div>

          <div
            class="value-card bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.4s' }"
          >
            <div
              class="card-icon w-16 h-16 card-icon-purple rounded-2xl flex items-center justify-center mb-6 text-white text-2xl"
            >
              <font-awesome-icon :icon="['fas', 'building-columns']" />
            </div>
            <h3 class="card-title text-xl font-bold text-white mb-4">
              Bank-Grade Security
            </h3>
            <p class="card-description text-gray-300 leading-relaxed">
              Your data is protected with enterprise-grade encryption,
              compliance certifications, and 99.9% uptime.
            </p>
            <div class="card-highlight mt-4 text-purple-400 font-semibold">
              <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
              ISO 27001 & GDPR certified
            </div>
          </div>

          <div
            class="value-card bg-white/10 backdrop-blur-md p-8 rounded-2xl border border-white/20"
            :class="{ 'animate-in': isVisible }"
            :style="{ '--delay': '0.6s' }"
          >
            <div
              class="card-icon w-16 h-16 card-icon-green rounded-2xl flex items-center justify-center mb-6 text-white text-2xl"
            >
              <font-awesome-icon :icon="['fas', 'headset']" />
            </div>
            <h3 class="card-title text-xl font-bold text-white mb-4">
              24/7 Expert Support
            </h3>
            <p class="card-description text-gray-300 leading-relaxed">
              Our dedicated support team is available round-the-clock to help
              you maximize your ROI.
            </p>
            <div class="card-highlight mt-4 text-green-400 font-semibold">
              <font-awesome-icon :icon="['fas', 'check']" class="mr-2" />
              Average response: 15 minutes
            </div>
          </div>
        </div>
      </div>

      <!-- Bottom Contact Info - FIXED SECTION -->
      <div class="contact-info mt-16 text-center relative z-20">
        <div class="contact-text text-gray-300 mb-6 font-medium">
          Have questions? Our HR automation specialists are here to help.
        </div>
        <div
          class="contact-details flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a
            href="tel:+971528621714"
            class="contact-link flex items-center text-white hover:text-cyan-400 transition-all duration-300 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10 hover:border-cyan-400/30"
          >
            <font-awesome-icon
              :icon="['fas', 'phone']"
              class="mr-2 text-cyan-400"
            />
            +971 52 86 21714
          </a>
          <div
            class="separator hidden sm:block w-1 h-1 bg-gray-500 rounded-full"
          ></div>
          <a
            href="mailto:info@radixhr.com"
            class="contact-link flex items-center text-white hover:text-cyan-400 transition-all duration-300 bg-white/5 backdrop-blur-sm px-4 py-2 rounded-lg border border-white/10 hover:border-cyan-400/30"
          >
            <font-awesome-icon
              :icon="['fas', 'envelope']"
              class="mr-2 text-cyan-400"
            />
            info@radixhr.com
          </a>
        </div>
      </div>
    </div>

    <!-- Scroll-triggered Animations -->
    <div class="scroll-elements">
      <div
        v-for="i in 20"
        :key="i"
        class="scroll-dot"
        :style="scrollDotStyle(i)"
      ></div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'SelfServiceCTA',
  data() {
    return {
      isVisible: false,
      scrollY: 0,
    }
  },
  mounted() {
    this.observeVisibility()
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeDestroy() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    observeVisibility() {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              this.isVisible = true
            }
          })
        },
        { threshold: 0.2 }
      )

      observer.observe(this.$el)
    },
    handleScroll() {
      this.scrollY = window.scrollY
    },
    scrollDotStyle(index: number) {
      const delay = index * 0.1
      const offset = this.scrollY * 0.1 * ((index % 3) + 1)
      return {
        '--delay': delay + 's',
        transform: `translateY(${offset}px)`,
        opacity: Math.max(0.1, 1 - Math.abs(offset) / 100),
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Background Animations */
@keyframes gradient-shift {
  0%,
  100% {
    background-position: 0% 50%;
  }
  50% {
    background-position: 100% 50%;
  }
}

.animate-gradient-shift {
  background-size: 200% 200%;
  animation: gradient-shift 8s ease-in-out infinite;
}

/* Floating Shapes */
.floating-shapes {
  position: absolute;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

.shape {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(
    45deg,
    rgba(56, 189, 248, 0.1),
    rgba(147, 51, 234, 0.1)
  );
  animation: float-shape 8s ease-in-out infinite;
}

.shape-1 {
  width: 150px;
  height: 150px;
  top: 10%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 100px;
  height: 100px;
  top: 20%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 200px;
  height: 200px;
  bottom: 20%;
  left: 5%;
  animation-delay: 4s;
}

.shape-4 {
  width: 80px;
  height: 80px;
  bottom: 10%;
  right: 20%;
  animation-delay: 1s;
}

.shape-5 {
  width: 120px;
  height: 120px;
  top: 50%;
  right: 5%;
  animation-delay: 3s;
}

@keyframes float-shape {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
    opacity: 0.3;
  }
  25% {
    transform: translateY(-20px) rotate(90deg);
    opacity: 0.5;
  }
  50% {
    transform: translateY(-40px) rotate(180deg);
    opacity: 0.3;
  }
  75% {
    transform: translateY(-20px) rotate(270deg);
    opacity: 0.5;
  }
}

/* Content Animations */
.animate-in {
  animation: slide-in-up 0.8s ease-out forwards;
}

.cta-headline.animate-in {
  animation-delay: 0.2s;
}

.cta-description.animate-in {
  animation-delay: 0.4s;
}

.cta-buttons.animate-in {
  animation-delay: 0.6s;
}

.trust-indicators.animate-in {
  animation-delay: 0.8s;
}

.value-card.animate-in {
  animation: slide-in-up 0.8s ease-out forwards;
  animation-delay: var(--delay);
  opacity: 0;
}

@keyframes slide-in-up {
  from {
    opacity: 0;
    transform: translateY(40px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Buttons */
.btn-primary {
  @apply inline-flex items-center px-8 py-4 text-white rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105;
  background: linear-gradient(135deg, #06b6d4, #2563eb);
  background: -webkit-linear-gradient(135deg, #06b6d4, #2563eb);
  background: -moz-linear-gradient(135deg, #06b6d4, #2563eb);
  box-shadow: 0 10px 30px rgba(6, 182, 212, 0.4);
}

.btn-primary:hover {
  box-shadow: 0 15px 40px rgba(6, 182, 212, 0.6);
  transform: scale(1.05) translateY(-2px);
}

.btn-secondary {
  @apply inline-flex items-center px-8 py-4 bg-white/10 backdrop-blur-md text-white border-2 border-white/30 rounded-full font-semibold text-lg transition-all duration-300;
}

.btn-secondary:hover {
  @apply bg-white/20 border-white/50;
  transform: translateY(-2px);
}

/* Value Cards */
.value-card {
  transition: all 0.3s ease;
  opacity: 0;
}

.value-card:hover {
  transform: translateY(-8px);
  background: rgba(255, 255, 255, 0.15);
  border-color: rgba(255, 255, 255, 0.3);
}

.card-icon {
  transition: transform 0.3s ease;
}

.value-card:hover .card-icon {
  transform: scale(1.1) rotate(5deg);
}

/* Trust Logos */
.trust-logo {
  transition: all 0.3s ease;
}

.trust-logo:hover {
  transform: scale(1.05);
  opacity: 1;
}

.logo-placeholder {
  transition: all 0.3s ease;
}

.trust-logo:hover .logo-placeholder {
  background: rgba(255, 255, 255, 0.3);
}

/* Contact Info - Fixed Styles */
.contact-info {
  background: transparent !important;
  position: relative;
  z-index: 20;
}

.contact-info::before {
  content: '';
  position: absolute;
  top: -20px;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 1px;
  background: linear-gradient(
    to right,
    transparent,
    rgba(255, 255, 255, 0.3),
    transparent
  );
}

.contact-text {
  background: transparent !important;
  color: rgb(209, 213, 219) !important;
}

.contact-details {
  background: transparent !important;
}

.contact-link {
  transition: all 0.3s ease;
  background: rgba(255, 255, 255, 0.05) !important;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 8px 16px;
}

.contact-link:hover {
  transform: translateY(-2px);
  background: rgba(255, 255, 255, 0.1) !important;
  border-color: rgba(6, 182, 212, 0.3);
  box-shadow: 0 4px 20px rgba(6, 182, 212, 0.2);
}

.contact-link .fas {
  color: rgb(34, 211, 238) !important;
}

/* Scroll Elements */
.scroll-elements {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
}

.scroll-dot {
  position: absolute;
  width: 4px;
  height: 4px;
  background: rgba(56, 189, 248, 0.5);
  border-radius: 50%;
  animation: dot-twinkle 2s ease-in-out infinite;
  animation-delay: var(--delay);
}

.scroll-dot:nth-child(odd) {
  left: 10%;
  top: 20%;
}

.scroll-dot:nth-child(even) {
  right: 15%;
  bottom: 30%;
}

.scroll-dot:nth-child(3n) {
  left: 80%;
  top: 40%;
  background: rgba(147, 51, 234, 0.5);
}

.scroll-dot:nth-child(4n) {
  right: 70%;
  bottom: 60%;
  background: rgba(16, 185, 129, 0.5);
}

@keyframes dot-twinkle {
  0%,
  100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.5);
  }
}

/* Production-Safe Background Gradients */
.cta-background-gradient {
  background: linear-gradient(135deg, #111827, #1e3a8a, #581c87);
  background: -webkit-linear-gradient(135deg, #111827, #1e3a8a, #581c87);
  background: -moz-linear-gradient(135deg, #111827, #1e3a8a, #581c87);
}

.cta-overlay-gradient {
  background: linear-gradient(135deg, rgba(37, 99, 235, 0.2), rgba(147, 51, 234, 0.2), rgba(99, 102, 241, 0.2));
  background: -webkit-linear-gradient(135deg, rgba(37, 99, 235, 0.2), rgba(147, 51, 234, 0.2), rgba(99, 102, 241, 0.2));
  background: -moz-linear-gradient(135deg, rgba(37, 99, 235, 0.2), rgba(147, 51, 234, 0.2), rgba(99, 102, 241, 0.2));
}

/* Text Gradient Production-Safe */
.text-gradient-cta {
  background: linear-gradient(135deg, #22d3ee, #60a5fa, #a855f7);
  background: -webkit-linear-gradient(135deg, #22d3ee, #60a5fa, #a855f7);
  background: -moz-linear-gradient(135deg, #22d3ee, #60a5fa, #a855f7);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  color: transparent;
  background-size: 200% 200%;
  animation: gradient-shift 4s ease-in-out infinite;
  /* Fallback color */
  color: #22d3ee;
}

/* Ensure gradient works in all browsers */
@supports not (-webkit-background-clip: text) {
  .text-gradient-cta {
    color: #22d3ee;
  }
}

/* Card Icon Gradients */
.card-icon-cyan {
  background: linear-gradient(135deg, #06b6d4, #2563eb);
  background: -webkit-linear-gradient(135deg, #06b6d4, #2563eb);
  background: -moz-linear-gradient(135deg, #06b6d4, #2563eb);
}

.card-icon-purple {
  background: linear-gradient(135deg, #a855f7, #6366f1);
  background: -webkit-linear-gradient(135deg, #a855f7, #6366f1);
  background: -moz-linear-gradient(135deg, #a855f7, #6366f1);
}

.card-icon-green {
  background: linear-gradient(135deg, #10b981, #059669);
  background: -webkit-linear-gradient(135deg, #10b981, #059669);
  background: -moz-linear-gradient(135deg, #10b981, #059669);
}

/* Legacy Text Gradient Support */
.text-gradient {
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-size: 200% 200%;
  animation: gradient-shift 4s ease-in-out infinite;
}

/* Badge Animation */
.badge {
  transition: all 0.3s ease;
}

.badge:hover {
  transform: scale(1.05);
  background: rgba(255, 255, 255, 0.15);
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .cta-headline {
    @apply text-3xl lg:text-4xl;
  }
  
  .props-grid {
    @apply grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6;
  }
}

@media screen and (max-width: 768px) {
  .cta-headline {
    @apply text-3xl;
  }

  .cta-description {
    @apply text-lg;
  }

  .cta-buttons {
    @apply flex-col gap-4;
  }

  .btn-primary,
  .btn-secondary {
    @apply w-full justify-center;
  }

  .props-grid {
    @apply grid-cols-1 gap-6;
  }

  .value-card {
    @apply p-6;
  }

  .trust-logos {
    @apply grid-cols-2 gap-6;
  }

  .contact-details {
    @apply flex-col gap-4;
  }

  .separator {
    @apply hidden;
  }

  .shape {
    display: none;
  }
}

@media screen and (max-width: 480px) {
  .value-card {
    @apply p-4;
  }

  .card-icon {
    @apply w-12 h-12 text-lg mb-4;
  }

  .card-title {
    @apply text-lg;
  }
}
</style>
