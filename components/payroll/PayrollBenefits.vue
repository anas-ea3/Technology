<template>
  <div class="payroll-benefits py-20 bg-gray-50 relative overflow-hidden">
    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-primary to-purple-600 px-6 py-3 rounded-full inline-block mb-6 border border-primary/20"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'trophy']"
              class="mr-2 text-yellow-400"
            />
            <span class="font-semibold" style="color: #fff"
              >Why Choose RadixHR Payroll</span
            >
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Transform Your
          <span
            class="text-gradient-safe bg-gradient-to-r from-primary to-purple-600"
            >Payroll Process</span
          >
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Experience the difference with RadixHR's intelligent payroll system.
          Save time, reduce errors, and ensure compliance with every payroll
          run.
        </p>
      </div>

      <!-- Benefits Grid -->
      <div class="grid lg:grid-cols-2 gap-12 items-center mb-16">
        <!-- Left Content -->
        <div class="space-y-8">
          <div class="benefit-item">
            <div class="benefit-icon-wrapper">
              <div class="benefit-icon time-icon">
                <font-awesome-icon :icon="['fas', 'clock']" />
              </div>
            </div>
            <div class="benefit-content">
              <h3 class="text-2xl font-bold text-gray-800 mb-3">
                Save 95% Processing Time
              </h3>
              <p class="text-gray-600 leading-relaxed">
                What used to take hours or days now takes just minutes. Process
                payroll for hundreds of employees with a single click, freeing
                up your HR team for strategic tasks.
              </p>
            </div>
          </div>

          <div class="benefit-item">
            <div class="benefit-icon-wrapper">
              <div class="benefit-icon accuracy-icon">
                <font-awesome-icon :icon="['fas', 'bullseye']" />
              </div>
            </div>
            <div class="benefit-content">
              <h3 class="text-2xl font-bold text-gray-800 mb-3">
                99.9% Accuracy Guaranteed
              </h3>
              <p class="text-gray-600 leading-relaxed">
                Eliminate human errors with automated calculations. Our system
                handles complex salary structures, deductions, and bonuses with
                mathematical precision.
              </p>
            </div>
          </div>

          <div class="benefit-item">
            <div class="benefit-icon-wrapper">
              <div class="benefit-icon compliance-icon">
                <font-awesome-icon :icon="['fas', 'shield']" />
              </div>
            </div>
            <div class="benefit-content">
              <h3 class="text-2xl font-bold text-gray-800 mb-3">
                Full UAE Compliance
              </h3>
              <p class="text-gray-600 leading-relaxed">
                Stay compliant with UAE labor laws automatically. Built-in tax
                calculations, gratuity management, and WPS compliance ensure
                you're always regulation-ready.
              </p>
            </div>
          </div>

          <div class="benefit-item">
            <div class="benefit-icon-wrapper">
              <div class="benefit-icon cost-icon">
                <font-awesome-icon :icon="['fas', 'piggy-bank']" />
              </div>
            </div>
            <div class="benefit-content">
              <h3 class="text-2xl font-bold text-gray-800 mb-3">
                Reduce Costs by 60%
              </h3>
              <p class="text-gray-600 leading-relaxed">
                Lower operational costs with automated processes. Reduce the
                need for external payroll services and minimize costly
                compliance mistakes.
              </p>
            </div>
          </div>
        </div>

        <!-- Right Image -->
        <div class="benefit-visual">
          <div class="benefit-image-container">
            <div class="benefit-image-wrapper">
              <img
                src="~/assets/images/productPayroll-IMG1.png"
                alt="Payroll Dashboard Benefits"
                class="benefit-image"
              />
              <div class="benefit-glow"></div>
            </div>

            <!-- Floating Stats -->
            <div class="floating-stats">
              <div class="stat-card stat-1">
                <div class="stat-icon">
                  <font-awesome-icon :icon="['fas', 'clock']" />
                </div>
                <div class="stat-content">
                  <div class="stat-number">95%</div>
                  <div class="stat-label">Time Saved</div>
                </div>
              </div>

              <div class="stat-card stat-2">
                <div class="stat-icon">
                  <font-awesome-icon :icon="['fas', 'chart-line']" />
                </div>
                <div class="stat-content">
                  <div class="stat-number">99.9%</div>
                  <div class="stat-label">Accuracy</div>
                </div>
              </div>

              <div class="stat-card stat-3">
                <div class="stat-icon">
                  <font-awesome-icon :icon="['fas', 'dollar-sign']" />
                </div>
                <div class="stat-content">
                  <div class="stat-number">60%</div>
                  <div class="stat-label">Cost Reduction</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Feature Highlights -->
      <div class="feature-highlights">
        <div class="grid md:grid-cols-3 gap-8">
          <div class="highlight-card">
            <div class="highlight-icon">
              <font-awesome-icon :icon="['fas', 'computer-mouse']" />
            </div>
            <h4 class="text-xl font-bold text-gray-800 mb-3">
              One-Click Processing
            </h4>
            <p class="text-gray-600">
              Process entire payroll with a single click. No more manual
              calculations or data entry errors.
            </p>
          </div>

          <div class="highlight-card">
            <div class="highlight-icon">
              <font-awesome-icon :icon="['fas', 'mobile']" />
            </div>
            <h4 class="text-xl font-bold text-gray-800 mb-3">
              Mobile Accessibility
            </h4>
            <p class="text-gray-600">
              Access payroll from anywhere. Process, review, and approve payroll
              on-the-go with our mobile app.
            </p>
          </div>

          <div class="highlight-card">
            <div class="highlight-icon">
              <font-awesome-icon :icon="['fas', 'cloud']" />
            </div>
            <h4 class="text-xl font-bold text-gray-800 mb-3">
              Cloud-Based Security
            </h4>
            <p class="text-gray-600">
              Bank-level security with automatic backups. Your payroll data is
              safe, secure, and always accessible.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PayrollBenefits',
  mounted() {
    // Animate stats when they come into view
    this.observeStatCards()
  },
  methods: {
    observeStatCards() {
      const statCards = document.querySelectorAll('.stat-card')

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate')
            }
          })
        },
        { threshold: 0.5 }
      )

      statCards.forEach((card) => {
        observer.observe(card)
      })
    },
  },
})
</script>

<style lang="postcss" scoped>
.text-gradient-safe {
  background: linear-gradient(135deg, #703a95, #9700ff);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #703a95; /* Fallback color for browsers that don't support gradient text */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #703a95 !important;
    background: none !important;
  }
}

/* Additional fallback for specific browsers that may have issues */
@media screen and (-webkit-min-device-pixel-ratio: 0) {
  .text-gradient-safe {
    color: #703a95 !important;
  }
}

/* Force color for production environments */
.text-gradient-safe {
  color: #703a95 !important;
  background: linear-gradient(135deg, #703a95, #9700ff) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

.badge {
  backdrop-filter: blur(10px);
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.15);
  background: linear-gradient(135deg, #703a95, #9700ff) !important;
  color: white !important;
}

/* Benefit Items */
.benefit-item {
  @apply flex items-start space-x-6;
}

.benefit-icon-wrapper {
  @apply flex-shrink-0;
}

.benefit-icon {
  @apply w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.time-icon {
  background: linear-gradient(135deg, #3b82f6, #1d4ed8);
}

.accuracy-icon {
  background: linear-gradient(135deg, #703a95, #532b6e);
}

.compliance-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.cost-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.benefit-content {
  @apply flex-1;
}

/* Benefit Visual */
.benefit-visual {
  @apply relative;
}

.benefit-image-container {
  @apply relative;
  animation: float 6s ease-in-out infinite;
}

.benefit-image-wrapper {
  @apply relative w-full rounded-3xl overflow-hidden;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  transform: perspective(1000px) rotateY(5deg) rotateX(-2deg);
}

.benefit-image {
  @apply w-full h-auto object-cover;
  transition: transform 0.3s ease;
}

.benefit-image:hover {
  transform: scale(1.02);
}

.benefit-glow {
  @apply absolute inset-0 -m-6 rounded-3xl;
  background: linear-gradient(
    45deg,
    rgba(112, 58, 149, 0.15),
    rgba(151, 0, 255, 0.15)
  );
  filter: blur(30px);
  z-index: -1;
  opacity: 0;
  animation: glowPulse 4s ease-in-out infinite;
}

@keyframes float {
  0%,
  100% {
    transform: perspective(1000px) rotateY(5deg) rotateX(-2deg) translateY(0px);
  }
  50% {
    transform: perspective(1000px) rotateY(5deg) rotateX(-2deg)
      translateY(-20px);
  }
}

@keyframes glowPulse {
  0%,
  100% {
    opacity: 0;
  }
  50% {
    opacity: 1;
  }
}

/* Floating Stats */
.floating-stats {
  @apply absolute inset-0 pointer-events-none;
}

.stat-card {
  @apply absolute bg-white/90 backdrop-blur-md rounded-2xl p-4 border border-white/20 flex items-center space-x-3;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  opacity: 0;
  transform: scale(0.8) translateY(20px);
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
}

.stat-card.animate {
  opacity: 1;
  transform: scale(1) translateY(0);
}

.stat-1 {
  top: 10%;
  right: -10%;
  animation-delay: 0.5s;
}

.stat-2 {
  top: 50%;
  left: -15%;
  animation-delay: 1s;
}

.stat-3 {
  bottom: 15%;
  right: -5%;
  animation-delay: 1.5s;
}

.stat-icon {
  @apply w-12 h-12 rounded-xl flex items-center justify-center text-white;
  background: linear-gradient(135deg, #703a95, #9700ff);
}

.stat-number {
  @apply text-2xl font-bold text-gray-800;
}

.stat-label {
  @apply text-sm text-gray-600;
}

/* Feature Highlights */
.feature-highlights {
  @apply mt-20;
}

.highlight-card {
  @apply text-center p-6 bg-white rounded-2xl border transition-all duration-300 hover:shadow-lg;
  border-color: rgba(112, 58, 149, 0.1);
}

.highlight-card:hover {
  transform: translateY(-4px);
  border-color: rgba(112, 58, 149, 0.3);
}

.highlight-icon {
  @apply w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-2xl;
  background: linear-gradient(135deg, #703a95, #9700ff);
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.3);
}

/* Mobile Responsiveness */
@media (max-width: 1024px) {
  .benefit-item {
    @apply flex-col space-x-0 space-y-4 text-center;
  }

  .benefit-icon-wrapper {
    @apply flex justify-center;
  }

  .floating-stats {
    @apply hidden;
  }

  .benefit-image-wrapper {
    transform: none;
  }
}

@media (max-width: 768px) {
  .benefit-item {
    @apply space-y-6;
  }

  .stat-card {
    @apply relative;
    position: static;
    transform: none;
    opacity: 1;
    margin-bottom: 1rem;
  }
}
</style>
