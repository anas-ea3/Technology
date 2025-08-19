<template>
  <section class="engagement-services py-20 bg-gradient-to-b from-gray-50 to-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="badge bg-gradient-to-r from-purple-100 to-indigo-100 text-[#703a95] px-6 py-3 rounded-full inline-block mb-6 border border-purple-200"
        >
          <div class="flex items-center justify-center">
            <font-awesome-icon
              :icon="['fas', 'shield']"
              class="mr-2 text-[#703a95]"
            />
            <span class="font-medium">Our Engagement Services</span>
          </div>
        </div>

        <h2 class="text-4xl lg:text-5xl xl:text-6xl font-bold text-gray-800 mb-6">
          Comprehensive
          <span
            class="text-gradient-safe bg-gradient-to-r from-[#703a95] to-purple-600 bg-clip-text text-transparent"
          >
            Engagement Solutions
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Transform your workplace culture with our proven engagement strategies and tools
        </p>
      </div>

      <!-- Services Grid -->
      <div class="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Service 1: Engagement Surveys -->
        <div class="service-card group">
          <div class="service-header">
            <div class="service-icon">
              <font-awesome-icon :icon="['fas', 'group-arrows-rotate']" />
            </div>
            <h3 class="service-title">Engagement Surveys</h3>
          </div>
          
          <div class="service-description">
            <p class="text-gray-600 leading-relaxed mb-6">
              Gain deep insights into employee satisfaction with our comprehensive survey solutions.
            </p>
          </div>

          <div class="service-features">
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'chart-bar']" class="feature-icon" />
              <span>Annual and pulse engagement surveys</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'clock']" class="feature-icon" />
              <span>Real-time feedback collection</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'chart-line']" class="feature-icon" />
              <span>Benchmarking against industry standards</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'lightbulb']" class="feature-icon" />
              <span>Actionable insights and recommendations</span>
            </div>
          </div>

          <div class="service-cta">
            <button class="cta-button">
              Learn More
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </button>
          </div>
        </div>

        <!-- Service 2: Culture Assessment -->
        <div class="service-card group">
          <div class="service-header">
            <div class="service-icon">
              <font-awesome-icon :icon="['fas', 'microscope']" />
            </div>
            <h3 class="service-title">Culture Assessment</h3>
          </div>
          
          <div class="service-description">
            <p class="text-gray-600 leading-relaxed mb-6">
              Understand and optimize your organizational culture for maximum engagement.
            </p>
          </div>

          <div class="service-features">
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'chart-line']" class="feature-icon" />
              <span>Organizational culture analysis</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'compass']" class="feature-icon" />
              <span>Values alignment evaluation</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'comments']" class="feature-icon" />
              <span>Communication effectiveness review</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'user-tie']" class="feature-icon" />
              <span>Leadership impact assessment</span>
            </div>
          </div>

          <div class="service-cta">
            <button class="cta-button">
              Learn More
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </button>
          </div>
        </div>

        <!-- Service 3: Engagement Programs -->
        <div class="service-card group">
          <div class="service-header">
            <div class="service-icon">
              <font-awesome-icon :icon="['fas', 'rocket']" />
            </div>
            <h3 class="service-title">Engagement Programs</h3>
          </div>
          
          <div class="service-description">
            <p class="text-gray-600 leading-relaxed mb-6">
              Implement targeted programs that drive meaningful employee engagement.
            </p>
          </div>

          <div class="service-features">
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'trophy']" class="feature-icon" />
              <span>Recognition and rewards programs</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'users']" class="feature-icon" />
              <span>Team building initiatives</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'graduation-cap']" class="feature-icon" />
              <span>Professional development planning</span>
            </div>
            <div class="feature-item">
              <font-awesome-icon :icon="['fas', 'heart']" class="feature-icon" />
              <span>Wellness and work-life balance programs</span>
            </div>
          </div>

          <div class="service-cta">
            <button class="cta-button">
              Learn More
              <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
            </button>
          </div>
        </div>
      </div>

      <!-- Additional Info Section -->
      <div class="additional-info mt-16">
        <div class="info-card bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          <div class="text-center">
            <div class="info-icon mb-4">
              <font-awesome-icon :icon="['fas', 'handshake']" class="text-4xl text-[#703a95]" />
            </div>
            <h3 class="text-2xl font-bold text-gray-800 mb-4">
              Customized Solutions for Your Organization
            </h3>
            <p class="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Every organization is unique, and so are their engagement challenges. 
              Our experts work closely with you to design solutions that align with 
              your company culture, industry requirements, and business objectives.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'EngagementServices',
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

/* Services Grid */
.services-grid {
  max-width: 1200px;
  margin: 0 auto;
}

.service-card {
  @apply bg-white p-8 rounded-3xl shadow-lg border border-gray-100 transition-all duration-500;
  position: relative;
  overflow: hidden;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.service-card::before {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(112, 58, 149, 0.05), rgba(139, 92, 246, 0.05)) !important;
  opacity: 0;
  transition: opacity 0.3s ease;
}

.service-card:hover::before {
  opacity: 1;
}

.service-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.15);
}

/* Service Header */
.service-header {
  text-align: center;
  margin-bottom: 1.5rem;
}

.service-icon {
  @apply w-16 h-16 mx-auto mb-4 rounded-2xl flex items-center justify-center text-white text-2xl;
  background: linear-gradient(135deg, #703a95, #8b5cf6) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.3);
}

.service-title {
  @apply text-xl font-bold text-gray-800;
}

/* Service Description */
.service-description {
  flex-grow: 1;
  text-align: center;
}

/* Service Features */
.service-features {
  margin: 1.5rem 0;
  flex-grow: 1;
}

.feature-item {
  @apply flex items-center mb-3 text-sm text-gray-600;
  padding-left: 0.5rem;
}

.feature-icon {
  @apply text-[#703a95] mr-3 flex-shrink-0;
  width: 16px;
}

/* Service CTA */
.service-cta {
  margin-top: auto;
  padding-top: 1.5rem;
  text-align: center;
}

.cta-button {
  background: linear-gradient(90deg, #703a95 0%, #8b5cf6 100%) !important;
  color: white !important;
  border: none !important;
  @apply px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 transform hover:scale-105;
  box-shadow: 0 4px 15px rgba(112, 58, 149, 0.3);
}

.cta-button:hover {
  background: linear-gradient(90deg, #5b2e78 0%, #7c3aed 100%) !important;
  box-shadow: 0 8px 25px rgba(112, 58, 149, 0.4);
}

/* Additional Info */
.additional-info {
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
}

.info-card {
  animation: fadeInUp 0.8s ease-out;
}

.info-icon {
  animation: pulse 3s ease-in-out infinite;
}

/* Animations */
.service-card {
  opacity: 0;
  transform: translateY(30px);
  animation: fadeInUp 0.8s ease-out forwards;
}

.service-card:nth-child(1) {
  animation-delay: 0.2s;
}

.service-card:nth-child(2) {
  animation-delay: 0.4s;
}

.service-card:nth-child(3) {
  animation-delay: 0.6s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

/* Mobile Responsiveness */
@media screen and (max-width: 1024px) {
  .services-grid {
    @apply grid-cols-1 md:grid-cols-2 gap-6;
  }
}

@media screen and (max-width: 768px) {
  .services-grid {
    @apply grid-cols-1 gap-6;
  }

  .service-card {
    @apply p-6;
  }

  .service-icon {
    @apply w-14 h-14 text-xl;
  }
}
</style>