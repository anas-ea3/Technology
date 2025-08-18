<template>
  <section class="video-stats py-20 bg-white relative overflow-hidden">
    <!-- Background Pattern -->
    <div class="absolute inset-0 opacity-5">
      <div
        class="absolute inset-0"
        style="background-image: url('data:image/svg+xml,<svg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"><g fill=\"none\" fill-rule=\"evenodd\"><g fill=\"%233b82f6\" fill-opacity=\"0.1\"><circle cx=\"30\" cy=\"30\" r=\"4\"/><circle cx=\"10\" cy=\"10\" r=\"2\"/><circle cx=\"50\" cy=\"10\" r=\"2\"/><circle cx=\"10\" cy=\"50\" r=\"2\"/><circle cx=\"50\" cy=\"50\" r=\"2\"/></g></g></svg>'); background-size: 60px 60px;"
      ></div>
    </div>

    <div class="container mx-auto px-4 xl:px-6 relative z-10">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center px-6 py-3 rounded-full bg-gray-100 border border-gray-200 mb-6">
          <font-awesome-icon :icon="['fas', 'chart-bar']" class="text-blue-600 mr-2" />
          <span class="text-gray-700 font-medium">Learning Analytics</span>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Our Video
          <span
            class="block"
            style="background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%) !important; -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;"
          >
            Impact Stats
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          See how our training videos are transforming HR practices across organizations worldwide
        </p>
      </div>

      <!-- Main Stats Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <!-- Stat 1 -->
        <div class="stat-card group text-center p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2" style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%) !important;">
          <div class="mb-6">
            <font-awesome-icon :icon="['fas', 'play-circle']" class="text-white text-5xl mb-4 group-hover:scale-110 transition-transform duration-300" />
            <div class="text-4xl lg:text-5xl font-bold text-white mb-2 counter" data-target="100">100+</div>
            <div class="text-white/90 text-lg font-medium">Training Videos</div>
          </div>
          <div class="text-white/80 text-sm">
            Comprehensive library covering all HR topics
          </div>
        </div>

        <!-- Stat 2 -->
        <div class="stat-card group text-center p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2" style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;">
          <div class="mb-6">
            <font-awesome-icon :icon="['fas', 'clock']" class="text-white text-5xl mb-4 group-hover:scale-110 transition-transform duration-300" />
            <div class="text-4xl lg:text-5xl font-bold text-white mb-2 counter" data-target="50">50+</div>
            <div class="text-white/90 text-lg font-medium">Hours Content</div>
          </div>
          <div class="text-white/80 text-sm">
            High-quality professional training material
          </div>
        </div>

        <!-- Stat 3 -->
        <div class="stat-card group text-center p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2" style="background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;">
          <div class="mb-6">
            <font-awesome-icon :icon="['fas', 'eye']" class="text-white text-5xl mb-4 group-hover:scale-110 transition-transform duration-300" />
            <div class="text-4xl lg:text-5xl font-bold text-white mb-2 counter" data-target="10000">10K+</div>
            <div class="text-white/90 text-lg font-medium">Total Views</div>
          </div>
          <div class="text-white/80 text-sm">
            Helping HR professionals worldwide
          </div>
        </div>

        <!-- Stat 4 -->
        <div class="stat-card group text-center p-8 rounded-2xl transition-all duration-300 hover:-translate-y-2" style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;">
          <div class="mb-6">
            <font-awesome-icon :icon="['fas', 'star']" class="text-white text-5xl mb-4 group-hover:scale-110 transition-transform duration-300" />
            <div class="text-4xl lg:text-5xl font-bold text-white mb-2 counter" data-target="95">95%</div>
            <div class="text-white/90 text-lg font-medium">Satisfaction Rate</div>
          </div>
          <div class="text-white/80 text-sm">
            Highly rated by learning professionals
          </div>
        </div>
      </div>

      <!-- Additional Stats Row -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
        <!-- Featured Stat 1 -->
        <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center group">
          <div
            class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
            style="background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%) !important;"
          >
            <font-awesome-icon :icon="['fas', 'users']" class="text-white text-2xl" />
          </div>
          <div class="text-3xl font-bold text-gray-800 mb-2 counter" data-target="5000">5,000+</div>
          <div class="text-gray-600 font-medium mb-2">Active Learners</div>
          <div class="text-gray-500 text-sm">
            HR professionals learning daily
          </div>
        </div>

        <!-- Featured Stat 2 -->
        <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center group">
          <div
            class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
            style="background: linear-gradient(135deg, #06b6d4 0%, #0891b2 100%) !important;"
          >
            <font-awesome-icon :icon="['fas', 'certificate']" class="text-white text-2xl" />
          </div>
          <div class="text-3xl font-bold text-gray-800 mb-2 counter" data-target="3500">3,500+</div>
          <div class="text-gray-600 font-medium mb-2">Certifications</div>
          <div class="text-gray-500 text-sm">
            Training completions achieved
          </div>
        </div>

        <!-- Featured Stat 3 -->
        <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 text-center group">
          <div
            class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
            style="background: linear-gradient(135deg, #ec4899 0%, #be185d 100%) !important;"
          >
            <font-awesome-icon :icon="['fas', 'building']" class="text-white text-2xl" />
          </div>
          <div class="text-3xl font-bold text-gray-800 mb-2 counter" data-target="250">250+</div>
          <div class="text-gray-600 font-medium mb-2">Organizations</div>
          <div class="text-gray-500 text-sm">
            Companies using our training
          </div>
        </div>
      </div>

      <!-- Progress Indicators -->
      <div class="grid sm:grid-cols-1 lg:grid-cols-2 gap-8">
        <!-- Engagement Metrics -->
        <div class="bg-gray-50 rounded-2xl p-8">
          <h3 class="text-2xl font-bold text-gray-800 mb-6">Engagement Metrics</h3>
          
          <div class="space-y-6">
            <div>
              <div class="flex justify-between items-center mb-2">
                <span class="text-gray-600 font-medium">Video Completion Rate</span>
                <span class="text-gray-800 font-bold">87%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-3">
                <div
                  class="h-3 rounded-full transition-all duration-1000 ease-out"
                  style="width: 87%; background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%) !important;"
                ></div>
              </div>
            </div>

            <div>
              <div class="flex justify-between items-center mb-2">
                <span class="text-gray-600 font-medium">User Retention</span>
                <span class="text-gray-800 font-bold">92%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-3">
                <div
                  class="h-3 rounded-full transition-all duration-1000 ease-out"
                  style="width: 92%; background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
                ></div>
              </div>
            </div>

            <div>
              <div class="flex justify-between items-center mb-2">
                <span class="text-gray-600 font-medium">Knowledge Retention</span>
                <span class="text-gray-800 font-bold">94%</span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-3">
                <div
                  class="h-3 rounded-full transition-all duration-1000 ease-out"
                  style="width: 94%; background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%) !important;"
                ></div>
              </div>
            </div>
          </div>
        </div>

        <!-- Learning Outcomes -->
        <div class="bg-gray-50 rounded-2xl p-8">
          <h3 class="text-2xl font-bold text-gray-800 mb-6">Learning Outcomes</h3>
          
          <div class="space-y-4">
            <div class="flex items-center justify-between p-4 bg-white rounded-xl">
              <div class="flex items-center">
                <div
                  class="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                  style="background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%) !important;"
                >
                  <font-awesome-icon :icon="['fas', 'check']" class="text-white" />
                </div>
                <div>
                  <div class="font-medium text-gray-800">Skills Improved</div>
                  <div class="text-gray-500 text-sm">Average skill increase</div>
                </div>
              </div>
              <div class="text-2xl font-bold text-blue-600">78%</div>
            </div>

            <div class="flex items-center justify-between p-4 bg-white rounded-xl">
              <div class="flex items-center">
                <div
                  class="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                  style="background: linear-gradient(135deg, #10b981 0%, #059669 100%) !important;"
                >
                  <font-awesome-icon :icon="['fas', 'trophy']" class="text-white" />
                </div>
                <div>
                  <div class="font-medium text-gray-800">Performance Boost</div>
                  <div class="text-gray-500 text-sm">Job performance improvement</div>
                </div>
              </div>
              <div class="text-2xl font-bold text-green-600">65%</div>
            </div>

            <div class="flex items-center justify-between p-4 bg-white rounded-xl">
              <div class="flex items-center">
                <div
                  class="w-12 h-12 rounded-xl flex items-center justify-center mr-4"
                  style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%) !important;"
                >
                  <font-awesome-icon :icon="['fas', 'thumbs-up']" class="text-white" />
                </div>
                <div>
                  <div class="font-medium text-gray-800">Confidence Level</div>
                  <div class="text-gray-500 text-sm">Increased job confidence</div>
                </div>
              </div>
              <div class="text-2xl font-bold text-orange-600">89%</div>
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
  name: 'VideoStats',
})
</script>

<style lang="postcss" scoped>
/* Stat card hover effects */
.stat-card:hover {
  transform: translateY(-8px) scale(1.02);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

/* Counter animation would be implemented with JavaScript in a real app */
.counter {
  transition: all 0.3s ease;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .video-stats .grid {
    grid-template-columns: repeat(1, minmax(0, 1fr));
    gap: 1.5rem;
  }

  .video-stats h2 {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }

  .stat-card {
    padding: 1.5rem;
  }

  .stat-card .text-5xl {
    font-size: 2.25rem;
    line-height: 2.5rem;
  }

  .stat-card .text-4xl {
    font-size: 1.875rem;
    line-height: 2.25rem;
  }
}

/* Progress bar animation */
.progress-bar {
  animation: fillProgress 2s ease-out forwards;
}

@keyframes fillProgress {
  from {
    width: 0%;
  }
  to {
    width: var(--progress-width);
  }
}
</style>