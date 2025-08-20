<template>
  <section class="engagement-intro py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-indigo-100 text-[#703a95] px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'heart']"
              class="mr-2 text-[#703a95]"
            />
            <span class="font-medium">What is Employee Engagement?</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Understanding Employee
          <span
            class="text-gradient-safe bg-gradient-to-r from-[#703a95] to-purple-600 bg-clip-text text-transparent"
          >
            Engagement
          </span>
        </h2>
      </div>

      <!-- Content Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <!-- Left Column - Content -->
        <div class="content-column">
          <div class="prose prose-lg max-w-none">
            <p class="text-xl text-gray-600 leading-relaxed mb-6">
              Employee engagement is the emotional commitment employees have to their 
              organization and its goals. Engaged employees care about their work and 
              their company's success, leading to better performance, higher retention 
              rates, and improved business outcomes.
            </p>
            
            <p class="text-lg text-gray-600 leading-relaxed mb-8">
              Our comprehensive engagement solutions help you measure, understand, 
              and improve employee satisfaction across all levels of your organization, 
              creating a workplace where everyone thrives.
            </p>

            <!-- Key Points -->
            <div class="key-points space-y-4">
              <div class="flex items-start">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-[#703a95] text-sm" />
                  </div>
                </div>
                <div>
                  <h4 class="text-lg font-semibold text-gray-800 mb-2">Emotional Connection</h4>
                  <p class="text-gray-600">Build stronger bonds between employees and your organization's mission</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-[#703a95] text-sm" />
                  </div>
                </div>
                <div>
                  <h4 class="text-lg font-semibold text-gray-800 mb-2">Performance Impact</h4>
                  <p class="text-gray-600">Engaged employees deliver 23% higher profitability and productivity</p>
                </div>
              </div>

              <div class="flex items-start">
                <div class="flex-shrink-0">
                  <div class="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-[#703a95] text-sm" />
                  </div>
                </div>
                <div>
                  <h4 class="text-lg font-semibold text-gray-800 mb-2">Retention Benefits</h4>
                  <p class="text-gray-600">Reduce turnover by up to 40% with effective engagement strategies</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Column - Visual -->
        <div class="visual-column">
          <div class="engagement-visual relative">
            <!-- Central Circle -->
            <div class="central-circle">
              <div class="inner-circle">
                <font-awesome-icon :icon="['fas', 'heart']" class="text-4xl text-[#703a95]" />
                <p class="text-sm font-semibold text-gray-700 mt-2">Employee<br>Engagement</p>
              </div>
            </div>

            <!-- Surrounding Elements -->
            <div class="engagement-factors">
              <div class="factor factor-1">
                <div class="factor-icon">
                  <font-awesome-icon :icon="['fas', 'bullseye']" />
                </div>
                <span class="factor-label">Purpose</span>
              </div>

              <div class="factor factor-2">
                <div class="factor-icon">
                  <font-awesome-icon :icon="['fas', 'users']" />
                </div>
                <span class="factor-label">Culture</span>
              </div>

              <div class="factor factor-3">
                <div class="factor-icon">
                  <font-awesome-icon :icon="['fas', 'chart-line']" />
                </div>
                <span class="factor-label">Growth</span>
              </div>

              <div class="factor factor-4">
                <div class="factor-icon">
                  <font-awesome-icon :icon="['fas', 'award']" />
                </div>
                <span class="factor-label">Recognition</span>
              </div>

              <div class="factor factor-5">
                <div class="factor-icon">
                  <font-awesome-icon :icon="['fas', 'scale-balanced']" />
                </div>
                <span class="factor-label">Balance</span>
              </div>

              <div class="factor factor-6">
                <div class="factor-icon">
                  <font-awesome-icon :icon="['fas', 'handshake']" />
                </div>
                <span class="factor-label">Trust</span>
              </div>
            </div>

            <!-- Connection Lines -->
            <svg class="connection-lines" viewBox="0 0 400 400">
              <g stroke="rgba(112, 58, 149, 0.2)" stroke-width="2" fill="none">
                <line x1="200" y1="200" x2="200" y2="80" />
                <line x1="200" y1="200" x2="320" y2="140" />
                <line x1="200" y1="200" x2="320" y2="260" />
                <line x1="200" y1="200" x2="200" y2="320" />
                <line x1="200" y1="200" x2="80" y2="260" />
                <line x1="200" y1="200" x2="80" y2="140" />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'EngagementIntro',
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

.engagement-intro {
  position: relative;
}

/* Badge styling */
.badge {
  animation: fadeInUp 0.8s ease-out;
}

/* Section title animation */
h2 {
  animation: fadeInUp 0.8s ease-out 0.2s both;
}

/* Content animations */
.content-column {
  animation: fadeInLeft 0.8s ease-out 0.4s both;
}

.visual-column {
  animation: fadeInRight 0.8s ease-out 0.6s both;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInLeft {
  from {
    opacity: 0;
    transform: translateX(-30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Key points styling */
.key-points {
  margin-top: 2rem;
}

/* Visual styling */
.engagement-visual {
  position: relative;
  width: 400px;
  height: 400px;
  margin: 0 auto;
}

.central-circle {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #e9d5ff, #ddd6fe);
  border: 3px solid #703a95;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 10;
  animation: pulse 3s ease-in-out infinite;
}

.inner-circle {
  text-align: center;
  color: #374151;
}

@keyframes pulse {
  0%, 100% {
    transform: translate(-50%, -50%) scale(1);
    box-shadow: 0 0 0 0 rgba(112, 58, 149, 0.4);
  }
  50% {
    transform: translate(-50%, -50%) scale(1.05);
    box-shadow: 0 0 0 20px rgba(112, 58, 149, 0);
  }
}

.engagement-factors {
  position: relative;
  width: 100%;
  height: 100%;
}

.factor {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  animation: factorFloat 4s ease-in-out infinite;
}

.factor-icon {
  width: 60px;
  height: 60px;
  background: white;
  border: 2px solid #703a95;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
  color: #703a95;
  margin-bottom: 8px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.factor-label {
  font-size: 12px;
  font-weight: 600;
  color: #374151;
  text-align: center;
}

/* Factor positioning */
.factor-1 {
  top: 6px;
  left: 43%;
  transform: translateX(-50%);
  animation-delay: 0s;
}

.factor-2 {
  top: 80px;
  right: 20px;
  animation-delay: 0.5s;
}

.factor-3 {
  bottom: 80px;
  right: 20px;
  animation-delay: 1s;
}

.factor-4 {
  bottom: -10px;
  left: 43%;
  transform: translateX(-50%);
  animation-delay: 1.5s;
}

.factor-5 {
  bottom: 80px;
  left: 20px;
  animation-delay: 2s;
}

.factor-6 {
  top: 80px;
  left: 20px;
  animation-delay: 2.5s;
}

@keyframes factorFloat {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-10px);
  }
}

.connection-lines {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .engagement-visual {
    width: 280px;
    height: 280px;
    margin: 0 auto;
  }

  .central-circle {
    width: 80px;
    height: 80px;
  }

  .inner-circle .text-4xl {
    font-size: 1.5rem;
  }

  .inner-circle p {
    font-size: 10px;
    line-height: 1.2;
  }

  .factor-icon {
    width: 40px;
    height: 40px;
    font-size: 14px;
  }

  .factor-label {
    font-size: 10px;
    font-weight: 600;
  }

  /* Adjust factor positions for smaller screen */
  .factor-1 {
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
  }

  .factor-2 {
    top: 60px;
    right: 15px;
  }

  .factor-3 {
    bottom: 60px;
    right: 15px;
  }

  .factor-4 {
    bottom: 10px;
    left: 50%;
    transform: translateX(-50%);
  }

  .factor-5 {
    bottom: 60px;
    left: 15px;
  }

  .factor-6 {
    top: 60px;
    left: 15px;
  }

  /* Adjust connection lines for mobile */
  .connection-lines {
    opacity: 0.5;
  }
}

@media screen and (max-width: 480px) {
  .engagement-visual {
    width: 250px;
    height: 250px;
  }

  .central-circle {
    width: 70px;
    height: 70px;
  }

  .inner-circle .text-4xl {
    font-size: 1.25rem;
  }

  .inner-circle p {
    font-size: 9px;
  }

  .factor-icon {
    width: 35px;
    height: 35px;
    font-size: 12px;
  }

  .factor-label {
    font-size: 9px;
  }

  /* Tighter positioning for very small screens */
  .factor-1 {
    top: 8px;
  }

  .factor-2 {
    top: 50px;
    right: 12px;
  }

  .factor-3 {
    bottom: 50px;
    right: 12px;
  }

  .factor-4 {
    bottom: 8px;
  }

  .factor-5 {
    bottom: 50px;
    left: 12px;
  }

  .factor-6 {
    top: 50px;
    left: 12px;
  }
}
</style>