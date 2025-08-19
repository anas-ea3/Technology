<template>
  <section class="mission-vision py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-6xl mx-auto">
        <!-- Section Header -->
        <div class="text-center mb-16">
          <div class="inline-block mb-4">
            <span class="bg-purple-100 text-purple-600 px-4 py-2 rounded-full text-sm font-medium">
              Our Purpose
            </span>
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Mission &
            <span class="text-gradient" style="background: linear-gradient(135deg, #703a95, #703a95) !important; background-clip: text !important; -webkit-background-clip: text !important; -webkit-text-fill-color: transparent !important;">Vision</span>
          </h2>
          <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Our core purpose and the future we envision for HR management in the digital age.
          </p>
        </div>

        <!-- Mission & Vision Cards -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <!-- Mission Card -->
          <div class="mission-card bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div class="flex items-center mb-6">
              <div class="w-16 h-16 rounded-full flex items-center justify-center mr-4" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                <font-awesome-icon :icon="['fas', 'bullseye']" class="text-white text-2xl" />
              </div>
              <h3 class="text-3xl font-bold text-gray-900">Our Mission</h3>
            </div>
            <p class="text-lg text-gray-600 leading-relaxed mb-6">
              To empower businesses across the UAE and beyond with intelligent, user-friendly HR software solutions that eliminate complexity, enhance productivity, and foster human-centric workplace cultures.
            </p>
            <div class="mission-features">
              <h4 class="text-xl font-semibold text-gray-900 mb-4">We are committed to:</h4>
              <ul class="space-y-3">
                <li class="flex items-start">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-white text-xs" />
                  </div>
                  <span class="text-gray-700">Simplifying complex HR processes through innovative technology</span>
                </li>
                <li class="flex items-start">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-white text-xs" />
                  </div>
                  <span class="text-gray-700">Ensuring 100% compliance with local labor laws and regulations</span>
                </li>
                <li class="flex items-start">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-white text-xs" />
                  </div>
                  <span class="text-gray-700">Delivering exceptional customer support and service excellence</span>
                </li>
                <li class="flex items-start">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                    <font-awesome-icon :icon="['fas', 'check']" class="text-white text-xs" />
                  </div>
                  <span class="text-gray-700">Enabling data-driven decisions through intelligent analytics</span>
                </li>
              </ul>
            </div>
          </div>

          <!-- Vision Card -->
          <div class="vision-card bg-white rounded-2xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div class="flex items-center mb-6">
              <div class="w-16 h-16 rounded-full flex items-center justify-center mr-4" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                <font-awesome-icon :icon="['fas', 'eye']" class="text-white text-2xl" />
              </div>
              <h3 class="text-3xl font-bold text-gray-900">Our Vision</h3>
            </div>
            <p class="text-lg text-gray-600 leading-relaxed mb-6">
              To be the leading HR technology platform in the Middle East, recognized for transforming how organizations manage their most valuable asset - their people - through cutting-edge AI and automation.
            </p>
            <div class="vision-features">
              <h4 class="text-xl font-semibold text-gray-900 mb-4">We envision a future where:</h4>
              <ul class="space-y-3">
                <li class="flex items-start">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                    <font-awesome-icon :icon="['fas', 'star']" class="text-white text-xs" />
                  </div>
                  <span class="text-gray-700">Every business has access to enterprise-grade HR technology</span>
                </li>
                <li class="flex items-start">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                    <font-awesome-icon :icon="['fas', 'star']" class="text-white text-xs" />
                  </div>
                  <span class="text-gray-700">AI assistants handle routine HR tasks automatically</span>
                </li>
                <li class="flex items-start">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                    <font-awesome-icon :icon="['fas', 'star']" class="text-white text-xs" />
                  </div>
                  <span class="text-gray-700">Workplace cultures are built on data-driven insights</span>
                </li>
                <li class="flex items-start">
                  <div class="w-6 h-6 rounded-full flex items-center justify-center mr-3 mt-0.5" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
                    <font-awesome-icon :icon="['fas', 'star']" class="text-white text-xs" />
                  </div>
                  <span class="text-gray-700">Global business standards are achieved with local expertise</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <!-- Core Purpose Section -->
        <div class="core-purpose bg-white rounded-2xl shadow-xl p-8 lg:p-12 border border-gray-100">
          <div class="text-center mb-8">
            <div class="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
              <font-awesome-icon :icon="['fas', 'heart']" class="text-white text-3xl" />
            </div>
            <h3 class="text-3xl font-bold text-gray-900 mb-4">Our Core Purpose</h3>
            <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Transforming the relationship between people and technology in the workplace, 
              making HR management more human, efficient, and impactful.
            </p>
          </div>

          <!-- Purpose Pillars -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <!-- Innovation Pillar -->
            <div class="purpose-pillar text-center">
              <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
                <font-awesome-icon :icon="['fas', 'lightbulb']" class="text-white text-xl" />
              </div>
              <h4 class="text-xl font-bold text-gray-900 mb-3">Innovation</h4>
              <p class="text-gray-600 leading-relaxed">
                Continuously pushing the boundaries of HR technology with AI-driven solutions 
                and forward-thinking features that anticipate tomorrow's workplace needs.
              </p>
            </div>

            <!-- Reliability Pillar -->
            <div class="purpose-pillar text-center">
              <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
                <font-awesome-icon :icon="['fas', 'shield-alt']" class="text-white text-xl" />
              </div>
              <h4 class="text-xl font-bold text-gray-900 mb-3">Reliability</h4>
              <p class="text-gray-600 leading-relaxed">
                Providing rock-solid platform stability with 99.9% uptime, ensuring your 
                HR operations never skip a beat, supported by world-class security standards.
              </p>
            </div>

            <!-- Empowerment Pillar -->
            <div class="purpose-pillar text-center">
              <div class="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
                <font-awesome-icon :icon="['fas', 'rocket']" class="text-white text-xl" />
              </div>
              <h4 class="text-xl font-bold text-gray-900 mb-3">Empowerment</h4>
              <p class="text-gray-600 leading-relaxed">
                Enabling HR professionals and business leaders to focus on strategic initiatives 
                by automating routine tasks and providing actionable insights.
              </p>
            </div>
          </div>
        </div>

        <!-- Call to Action -->
        <div class="text-center mt-16">
          <div class="inline-block p-8 rounded-2xl" style="background: linear-gradient(135deg, #703a95, #703a95) !important;">
            <h3 class="text-2xl font-bold text-white mb-4">Ready to Join Our Mission?</h3>
            <p class="text-purple-100 mb-6 max-w-2xl">
              Experience how RadixHR can transform your HR processes and align with our vision 
              of the future of work.
            </p>
            <NuxtLink to="/contact">
              <button class="bg-white text-purple-600 font-semibold px-8 py-3 rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                <font-awesome-icon :icon="['fas', 'arrow-right']" class="mr-2" />
                Start Your Journey
              </button>
            </NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'MissionVision',
})
</script>

<style lang="postcss" scoped>
.text-gradient {
  background: linear-gradient(135deg, #703a95, #703a95) !important;
  background-clip: text !important;
  -webkit-background-clip: text !important;
  -webkit-text-fill-color: transparent !important;
  color: #703a95 !important; /* Fallback */
}

/* Support check for gradient text */
@supports not (background-clip: text) {
  .text-gradient {
    color: #703a95 !important;
    background: none !important;
  }
}

.mission-card,
.vision-card {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.mission-card:hover,
.vision-card:hover {
  transform: translateY(-8px);
}

.purpose-pillar {
  transform: translateY(0);
  transition: all 0.3s ease;
}

.purpose-pillar:hover {
  transform: translateY(-4px);
}

/* Animation for elements on scroll */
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

.mission-card,
.vision-card,
.core-purpose {
  animation: fadeInUp 0.6s ease-out;
}

.purpose-pillar:nth-child(1) {
  animation: fadeInUp 0.6s ease-out 0.2s both;
}

.purpose-pillar:nth-child(2) {
  animation: fadeInUp 0.6s ease-out 0.4s both;
}

.purpose-pillar:nth-child(3) {
  animation: fadeInUp 0.6s ease-out 0.6s both;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .mission-card,
  .vision-card {
    padding: 1.5rem;
  }
  
  .flex.items-center {
    flex-direction: column;
    text-align: center;
  }
  
  .flex.items-center .mr-4 {
    margin-right: 0;
    margin-bottom: 1rem;
  }
}
</style>