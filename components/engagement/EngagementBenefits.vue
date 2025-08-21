<template>
  <section class="engagement-benefits py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-indigo-100 text-[#703a95] px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'star']"
              class="mr-2 text-[#703a95]"
            />
            <span class="font-medium">Why Choose RadixHR</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Why Choose
          <span
            class="text-gradient-safe bg-gradient-to-r from-[#703a95] to-purple-600 bg-clip-text text-transparent"
          >
            RadixHR for Engagement?
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-4xl mx-auto leading-relaxed mb-12">
          With over 15 years of experience in human resources, we understand that every 
          organization is unique. Our engagement solutions are tailored to your specific 
          industry, company size, and cultural needs.
        </p>
      </div>

      <!-- Benefits Grid -->
      <div class="benefits-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <!-- Benefit 1: Data-Driven Insights -->
        <div class="benefit-card group">
          <div class="benefit-visual mb-6">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'chart-line']" />
            </div>
            <div class="benefit-background">
              <div class="data-visualization">
                <div class="data-bar bar-1"></div>
                <div class="data-bar bar-2"></div>
                <div class="data-bar bar-3"></div>
                <div class="data-bar bar-4"></div>
              </div>
            </div>
          </div>
          
          <div class="benefit-content text-center">
            <h3 class="benefit-title">Data-Driven Insights</h3>
            <p class="benefit-description">
              Advanced analytics to understand engagement drivers and make informed decisions 
              based on real employee feedback and behavioral data.
            </p>
          </div>
        </div>

        <!-- Benefit 2: Proven Methodologies -->
        <div class="benefit-card group">
          <div class="benefit-visual mb-6">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'certificate']" />
            </div>
          </div>
          
          <div class="benefit-content text-center">
            <h3 class="benefit-title">Proven Methodologies</h3>
            <p class="benefit-description">
              Evidence-based approaches that deliver results, backed by industry best 
              practices and successful implementations across various organizations.
            </p>
          </div>
        </div>

        <!-- Benefit 3: Expert Consultation -->
        <div class="benefit-card group">
          <div class="benefit-visual mb-6">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'user-tie']" />
            </div>
            <div class="benefit-background">
              <div class="expert-network">
                <div class="expert-node node-1"></div>
                <div class="expert-node node-2"></div>
                <div class="expert-node node-3"></div>
                <div class="connection-line line-1"></div>
                <div class="connection-line line-2"></div>
              </div>
            </div>
          </div>
          
          <div class="benefit-content text-center">
            <h3 class="benefit-title">Expert Consultation</h3>
            <p class="benefit-description">
              Dedicated engagement specialists for your account who provide strategic 
              guidance and ongoing support throughout your engagement journey.
            </p>
          </div>
        </div>

        <!-- Benefit 4: Continuous Support -->
        <div class="benefit-card group">
          <div class="benefit-visual mb-6">
            <div class="benefit-icon">
              <font-awesome-icon :icon="['fas', 'headset']" />
            </div>
            <div class="benefit-background">
              <div class="support-cycle">
                <div class="cycle-element element-1"></div>
                <div class="cycle-element element-2"></div>
                <div class="cycle-element element-3"></div>
                <div class="cycle-element element-4"></div>
              </div>
            </div>
          </div>
          
          <div class="benefit-content text-center">
            <h3 class="benefit-title">Continuous Support</h3>
            <p class="benefit-description">
              Ongoing monitoring and optimization to ensure your engagement programs 
              continue to deliver value and adapt to your changing organizational needs.
            </p>
          </div>
        </div>
      </div>

      <!-- Success Metrics -->
      <div class="success-metrics">
        <div class="metrics-container p-8 rounded-3xl border border-purple-100" style="background: linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%) !important;">
          <div class="text-center mb-8">
            <h3 class="text-2xl font-bold text-gray-800 mb-2">
              Proven Results Across Industries
            </h3>
            <p class="text-gray-600">
              Organizations using RadixHR engagement solutions consistently achieve outstanding outcomes
            </p>
          </div>
          
          <div class="metrics-grid grid grid-cols-2 md:grid-cols-4 gap-8">
            <div class="metric-item text-center">
              <div class="metric-number text-3xl font-bold text-[#703a95] mb-2">
                95%
              </div>
              <div class="metric-label text-sm text-gray-600">
                Client Satisfaction Rate
              </div>
            </div>

            <div class="metric-item text-center">
              <div class="metric-number text-3xl font-bold text-[#703a95] mb-2">
                40%
              </div>
              <div class="metric-label text-sm text-gray-600">
                Average Engagement Increase
              </div>
            </div>

            <div class="metric-item text-center">
              <div class="metric-number text-3xl font-bold text-[#703a95] mb-2">
                28%
              </div>
              <div class="metric-label text-sm text-gray-600">
                Turnover Reduction
              </div>
            </div>

            <div class="metric-item text-center">
              <div class="metric-number text-3xl font-bold text-[#703a95] mb-2">
                500+
              </div>
              <div class="metric-label text-sm text-gray-600">
                Successful Implementations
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
  name: 'EngagementBenefits',
})
</script>

<style lang="postcss" scoped>
/* Text gradient fallback styles for engagement colors */
.text-gradient-safe {
  background: linear-gradient(135deg, #703a95, #8b5cf6);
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
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
}

/* Benefits Grid */
.benefits-grid {
  max-width: 1200px;
  margin: 0 auto;
}

.benefit-card {
  background: linear-gradient(135deg, #f9fafb 0%, #ffffff 100%) !important;
  @apply p-6 lg:p-8 rounded-3xl border border-gray-200 transition-all duration-700;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(40px);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.benefit-card.animate {
  opacity: 1;
  transform: translateY(0);
}

.benefit-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
  border-color: rgba(112, 58, 149, 0.2);
}

.benefit-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.05), rgba(139, 92, 246, 0.05)) !important;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.benefit-card:hover::before {
  opacity: 1;
}

/* Benefit Visual */
.benefit-visual {
  position: relative;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.benefit-icon {
  @apply absolute w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl z-10;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.3);
}

.benefit-background {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Data Visualization */
.data-visualization {
  display: flex;
  align-items: end;
  gap: 4px;
  height: 60px;
}

.data-bar {
  width: 8px;
  background: linear-gradient(to top, rgba(112, 58, 149, 0.3), rgba(112, 58, 149, 0.6)) !important;
  border-radius: 4px 4px 0 0;
  animation: barGrow 2s ease-out infinite;
}

.bar-1 { 
  height: 30px; 
  animation-delay: 0.2s; 
}
.bar-2 { 
  height: 50px; 
  animation-delay: 0.4s; 
}
.bar-3 { 
  height: 60px; 
  animation-delay: 0.6s; 
}
.bar-4 { 
  height: 40px; 
  animation-delay: 0.8s; 
}

@keyframes barGrow {
  0%, 100% {
    transform: scaleY(1);
  }
  50% {
    transform: scaleY(1.2);
  }
}

/* Methodology Steps */
.methodology-steps {
  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
}

.step {
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.4), rgba(112, 58, 149, 0.6));
  animation: stepPulse 3s ease-in-out infinite;
}

.step-1 { animation-delay: 0s; }
.step-2 { animation-delay: 1s; }
.step-3 { animation-delay: 2s; }

.connector {
  position: absolute;
  top: 50%;
  left: 8px;
  right: 8px;
  height: 2px;
  background: linear-gradient(90deg, rgba(112, 58, 149, 0.2), rgba(112, 58, 149, 0.4));
  transform: translateY(-50%);
}

@keyframes stepPulse {
  0%, 100% {
    transform: scale(1);
    opacity: 0.6;
  }
  50% {
    transform: scale(1.3);
    opacity: 1;
  }
}

/* Expert Network */
.expert-network {
  position: relative;
  width: 80px;
  height: 60px;
}

.expert-node {
  position: absolute;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: rgba(112, 58, 149, 0.6);
  animation: nodeFloat 4s ease-in-out infinite;
}

.node-1 {
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 0s;
}

.node-2 {
  bottom: 10px;
  left: 20px;
  animation-delay: 1.5s;
}

.node-3 {
  bottom: 10px;
  right: 20px;
  animation-delay: 3s;
}

.connection-line {
  position: absolute;
  height: 1px;
  background: rgba(112, 58, 149, 0.3);
}

.line-1 {
  top: 16px;
  left: 34px;
  width: 20px;
  transform: rotate(45deg);
}

.line-2 {
  top: 16px;
  right: 28px;
  width: 20px;
  transform: rotate(-45deg);
}

@keyframes nodeFloat {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-8px);
  }
}

/* Support Cycle */
.support-cycle {
  position: relative;
  width: 60px;
  height: 60px;
}

.cycle-element {
  position: absolute;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: rgba(112, 58, 149, 0.6);
  animation: cycleRotate 4s linear infinite;
}

.element-1 {
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 0s;
}

.element-2 {
  right: 0;
  top: 50%;
  transform: translateY(-50%);
  animation-delay: 1s;
}

.element-3 {
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  animation-delay: 2s;
}

.element-4 {
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  animation-delay: 3s;
}

@keyframes cycleRotate {
  0%, 100% {
    opacity: 1;
    transform: scale(1);
  }
  50% {
    opacity: 0.5;
    transform: scale(1.5);
  }
}

/* Benefit Content */
.benefit-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.benefit-title {
  @apply text-xl font-bold text-gray-800 mb-4;
}

.benefit-description {
  @apply text-gray-600 text-sm leading-relaxed;
}

/* Success Metrics */
.success-metrics {
  max-width: 1000px;
  margin: 40px auto;
  animation: fadeInUp 0.8s ease-out;
}

.metrics-container {
  animation: slideInUp 0.8s ease-out;
}

.metric-number {
  animation: countUp 2s ease-out;
}

/* Card Animation Delays */
.benefit-card:nth-child(1) {
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

.benefit-card:nth-child(2) {
  animation: fadeInUp 0.8s ease-out 0.4s both;
}

.benefit-card:nth-child(3) {
  animation: fadeInUp 0.8s ease-out 0.6s both;
}

.benefit-card:nth-child(4) {
  animation: fadeInUp 0.8s ease-out 0.8s both;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes countUp {
  from {
    opacity: 0;
    transform: scale(0.5);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .benefits-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }

  .benefit-card {
    @apply p-6;
  }
}

@media screen and (max-width: 768px) {
  .benefits-grid {
    @apply grid-cols-1 gap-6;
  }

  .benefit-visual {
    height: 100px;
  }

  .benefit-icon {
    @apply w-12 h-12 text-xl;
  }

  .metrics-container {
    @apply p-6;
  }

  .metrics-grid {
    @apply grid-cols-2 gap-6;
  }
}
</style>