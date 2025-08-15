<template>
  <section class="performance-contact-cta-section">
    <div class="container mx-auto px-4 xl:px-6 py-20">
      <div class="max-w-6xl mx-auto">
        <!-- Main CTA Section -->
        <div class="main-cta bg-gradient-to-r from-purple-600 via-purple-700 to-pink-600 rounded-2xl p-12 mb-16 text-center text-white relative overflow-hidden">
          <!-- Background Pattern -->
          <div class="absolute inset-0 opacity-10">
            <div class="floating-shapes">
              <div class="shape shape-1"></div>
              <div class="shape shape-2"></div>
              <div class="shape shape-3"></div>
            </div>
          </div>
          
          <div class="relative z-10">
            <h2 class="text-4xl lg:text-5xl font-bold mb-6">
              Ready to Transform Your <span class="text-gradient-safe bg-gradient-to-r from-yellow-400 to-orange-400">Performance Management</span>?
            </h2>
            <p class="text-xl mb-8 max-w-3xl mx-auto opacity-90">
              Implement world-class performance management with RadixHR's comprehensive platform. 
              Get expert guidance and start driving better results today.
            </p>
            
            <div class="flex flex-col sm:flex-row gap-4 justify-center">
              <NuxtLink to="/contact">
                <button class="btn btn-white group">
                  <font-awesome-icon :icon="['fas', 'rocket']" class="mr-2" />
                  Get Started Now
                  <font-awesome-icon
                    :icon="['fas', 'arrow-right']"
                    class="ml-2 group-hover:translate-x-1 transition-transform"
                  />
                </button>
              </NuxtLink>
              <a href="tel:+971528621714">
                <button class="btn btn-outline-white">
                  <font-awesome-icon :icon="['fas', 'phone']" class="mr-2" />
                  Call +971 52 86 21714
                </button>
              </a>
            </div>
          </div>
        </div>

        <!-- Benefits Grid -->
        <div class="benefits-showcase mb-16">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-12">
            Why Choose RadixHR for Performance Management?
          </h3>
          
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div class="benefit-item">
              <div class="benefit-icon expert-icon">
                <font-awesome-icon :icon="['fas', 'medal']" />
              </div>
              <h4 class="benefit-title">Expert Implementation</h4>
              <p class="benefit-description">
                Get guidance from HR experts with proven experience in performance management transformations.
              </p>
            </div>

            <div class="benefit-item">
              <div class="benefit-icon comprehensive-icon">
                <font-awesome-icon :icon="['fas', 'puzzle-piece']" />
              </div>
              <h4 class="benefit-title">Comprehensive Solution</h4>
              <p class="benefit-description">
                Complete performance management platform with goal setting, reviews, development planning, and analytics.
              </p>
            </div>

            <div class="benefit-item">
              <div class="benefit-icon compliance-icon">
                <font-awesome-icon :icon="['fas', 'shield-check']" />
              </div>
              <h4 class="benefit-title">UAE Compliance</h4>
              <p class="benefit-description">
                Built-in compliance with UAE labor laws and local HR best practices for peace of mind.
              </p>
            </div>

            <div class="benefit-item">
              <div class="benefit-icon support-icon">
                <font-awesome-icon :icon="['fas', 'headset']" />
              </div>
              <h4 class="benefit-title">24/7 Support</h4>
              <p class="benefit-description">
                Round-the-clock technical support and ongoing consultation to ensure your success.
              </p>
            </div>

            <div class="benefit-item">
              <div class="benefit-icon scalable-icon">
                <font-awesome-icon :icon="['fas', 'expand-arrows-alt']" />
              </div>
              <h4 class="benefit-title">Scalable Platform</h4>
              <p class="benefit-description">
                Grows with your organization from small teams to enterprise-level implementations.
              </p>
            </div>

            <div class="benefit-item">
              <div class="benefit-icon roi-icon">
                <font-awesome-icon :icon="['fas', 'chart-line']" />
              </div>
              <h4 class="benefit-title">Proven ROI</h4>
              <p class="benefit-description">
                Measurable improvements in employee engagement, productivity, and organizational performance.
              </p>
            </div>
          </div>
        </div>

        <!-- Next Steps -->
        <div class="next-steps bg-gray-50 rounded-2xl p-8">
          <h3 class="text-3xl font-bold text-gray-900 text-center mb-8">
            Your Performance Management Journey Starts Here
          </h3>
          
          <div class="steps-process">
            <div class="process-step">
              <div class="step-icon consultation-icon">
                <font-awesome-icon :icon="['fas', 'comments']" />
              </div>
              <h4 class="step-title">1. Free Consultation</h4>
              <p class="step-description">
                Discuss your performance management challenges and goals with our experts.
              </p>
            </div>

            <div class="process-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-right']" />
            </div>

            <div class="process-step">
              <div class="step-icon demo-icon">
                <font-awesome-icon :icon="['fas', 'desktop']" />
              </div>
              <h4 class="step-title">2. Custom Demo</h4>
              <p class="step-description">
                See RadixHR's performance management features tailored to your needs.
              </p>
            </div>

            <div class="process-arrow">
              <font-awesome-icon :icon="['fas', 'arrow-right']" />
            </div>

            <div class="process-step">
              <div class="step-icon implementation-icon">
                <font-awesome-icon :icon="['fas', 'cogs']" />
              </div>
              <h4 class="step-title">3. Implementation</h4>
              <p class="step-description">
                Seamless setup with full training and ongoing support for your team.
              </p>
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
  name: 'GuidePerformanceContactCTA',
})
</script>

<style lang="postcss" scoped>
.performance-contact-cta-section {
  @apply bg-white;
}

.main-cta {
  position: relative;
}

.floating-shapes {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  pointer-events: none;
}

.shape {
  position: absolute;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
  animation: float 6s ease-in-out infinite;
}

.shape-1 {
  width: 100px;
  height: 100px;
  top: 20%;
  left: 10%;
  animation-delay: 0s;
}

.shape-2 {
  width: 150px;
  height: 150px;
  top: 60%;
  right: 15%;
  animation-delay: 2s;
}

.shape-3 {
  width: 80px;
  height: 80px;
  bottom: 20%;
  left: 70%;
  animation-delay: 4s;
}

@keyframes float {
  0%,
  100% {
    transform: translateY(0px) rotate(0deg);
  }
  33% {
    transform: translateY(-20px) rotate(10deg);
  }
  66% {
    transform: translateY(10px) rotate(-10deg);
  }
}

.btn {
  @apply px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.2);
}

.btn-white {
  @apply bg-white text-purple-600 border-none;
  box-shadow: 0 4px 15px rgba(255, 255, 255, 0.3);
}

.btn-white:hover {
  @apply bg-gray-50;
  box-shadow: 0 8px 25px rgba(255, 255, 255, 0.4);
}

.btn-outline-white {
  @apply bg-transparent text-white border-2 border-white;
}

.btn-outline-white:hover {
  @apply bg-white text-purple-600;
}

.benefit-item {
  @apply bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1;
}

.benefit-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl mb-4 mx-auto;
}

.expert-icon {
  background: linear-gradient(135deg, #f59e0b, #d97706);
}

.comprehensive-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.compliance-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.support-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.scalable-icon {
  background: linear-gradient(135deg, #ef4444, #dc2626);
}

.roi-icon {
  background: linear-gradient(135deg, #06b6d4, #0891b2);
}

.benefit-title {
  @apply text-lg font-semibold text-gray-900 mb-3;
}

.benefit-description {
  @apply text-sm text-gray-600;
}

.steps-process {
  @apply flex items-center justify-center space-x-8;
}

.process-step {
  @apply text-center;
}

.step-icon {
  @apply w-16 h-16 rounded-full flex items-center justify-center text-white text-xl mb-3 mx-auto;
}

.consultation-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.demo-icon {
  background: linear-gradient(135deg, #8b5cf6, #7c3aed);
}

.implementation-icon {
  background: linear-gradient(135deg, #10b981, #059669);
}

.step-title {
  @apply font-semibold text-gray-900 mb-2;
}

.step-description {
  @apply text-sm text-gray-600;
  max-width: 8rem;
}

.process-arrow {
  @apply text-gray-400 text-xl;
}

/* Text Gradient Safe */
.text-gradient-safe {
  background: linear-gradient(135deg, #a855f7, #ec4899);
  background-clip: text;
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  color: #a855f7;
}

@supports not (background-clip: text) {
  .text-gradient-safe {
    color: #a855f7 !important;
    background: none !important;
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .main-cta {
    @apply p-8;
  }
  
  .main-cta h2 {
    @apply text-3xl;
  }
  
  .main-cta p {
    @apply text-lg;
  }
  
  .btn {
    @apply w-full justify-center;
  }
  
  .steps-process {
    @apply flex-col space-x-0 space-y-6;
  }
  
  .process-arrow {
    @apply transform rotate-90;
  }
  
  .step-description {
    @apply max-w-none;
  }
}
</style>