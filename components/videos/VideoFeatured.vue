<template>
  <section class="featured-videos py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-6 py-3 rounded-full bg-gray-100 border border-gray-200 mb-6"
        >
          <font-awesome-icon
            :icon="['fas', 'star']"
            class="text-yellow-500 mr-2"
          />
          <span class="text-gray-700 font-medium">Featured Content</span>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Most Popular
          <span class="block gradient-text-featured">
            Training Videos
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Start with our most watched and highly rated training content
        </p>
      </div>

      <!-- Featured Video Cards -->
      <div class="grid lg:grid-cols-2 gap-8">
        <!-- Main Featured Video -->
        <div class="featured-video-main group relative">
          <div class="relative rounded-2xl overflow-hidden shadow-xl">
            <!-- Video Thumbnail -->
            <div
              class="aspect-video bg-cover bg-center relative"
              style="
                background-image: url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop');
              "
            >
              <!-- Play Button Overlay -->
              <div
                class="absolute inset-0 bg-black/40 flex items-center justify-center"
              >
                <button
                  class="w-20 h-20 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300"
                  style="
                    background: linear-gradient(
                      135deg,
                      #3b82f6 0%,
                      #9333ea 100%
                    ) !important;
                  "
                >
                  <font-awesome-icon
                    :icon="['fas', 'play']"
                    class="text-white text-2xl ml-1"
                  />
                </button>
              </div>

              <!-- Duration Badge -->
              <div
                class="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium"
              >
                24:15
              </div>

              <!-- Category Badge -->
              <div
                class="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-medium text-white"
                style="
                  background: linear-gradient(
                    135deg,
                    #10b981 0%,
                    #059669 100%
                  ) !important;
                "
              >
                HR Tutorials
              </div>
            </div>

            <!-- Video Info -->
            <div class="p-6 bg-white">
              <h3
                class="text-2xl font-bold text-gray-800 mb-3 group-hover:text-blue-600 transition-colors duration-300"
              >
                Complete Employee Onboarding Process
              </h3>
              <p class="text-gray-600 mb-4 leading-relaxed">
                Learn how to create a seamless onboarding experience that gets
                new employees productive quickly while ensuring compliance and
                engagement.
              </p>

              <!-- Video Stats -->
              <div class="flex items-center justify-between">
                <div class="flex items-center space-x-6 text-sm text-gray-500">
                  <div class="flex items-center">
                    <font-awesome-icon :icon="['fas', 'eye']" class="mr-2" />
                    <span>12.5K views</span>
                  </div>
                  <div class="flex items-center">
                    <font-awesome-icon
                      :icon="['fas', 'thumbs-up']"
                      class="mr-2"
                    />
                    <span>98% liked</span>
                  </div>
                  <div class="flex items-center">
                    <font-awesome-icon :icon="['fas', 'clock']" class="mr-2" />
                    <span>2 days ago</span>
                  </div>
                </div>
                <button
                  class="px-4 py-2 rounded-lg font-medium text-white transition-all duration-300 hover:transform hover:scale-105"
                  style="
                    background: linear-gradient(
                      135deg,
                      #3b82f6 0%,
                      #9333ea 100%
                    ) !important;
                  "
                >
                  Watch Now
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Secondary Featured Videos -->
        <div class="space-y-6">
          <!-- Featured Video 2 -->
          <div
            class="featured-video-secondary group flex bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div class="relative w-48 flex-shrink-0">
              <div
                class="w-full h-full bg-cover bg-center rounded-l-2xl relative"
                style="
                  background-image: url('https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop');
                "
              >
                <!-- Play Button -->
                <div
                  class="absolute inset-0 bg-black/40 flex items-center justify-center"
                >
                  <button
                    class="w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300"
                    style="
                      background: linear-gradient(
                        135deg,
                        #3b82f6 0%,
                        #9333ea 100%
                      ) !important;
                    "
                  >
                    <font-awesome-icon
                      :icon="['fas', 'play']"
                      class="text-white text-sm ml-1"
                    />
                  </button>
                </div>

                <!-- Duration -->
                <div
                  class="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs"
                >
                  18:30
                </div>
              </div>
            </div>

            <div class="p-6 flex-1">
              <div
                class="inline-block px-2 py-1 rounded-full text-xs font-medium text-white mb-3"
                style="
                  background: linear-gradient(
                    135deg,
                    #8b5cf6 0%,
                    #7c3aed 100%
                  ) !important;
                "
              >
                Software Demo
              </div>
              <h4
                class="text-lg font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors duration-300"
              >
                RadixHR Platform Overview
              </h4>
              <p class="text-gray-600 text-sm mb-3 line-clamp-2">
                Complete walkthrough of RadixHR's core features and how to
                maximize efficiency in your HR operations.
              </p>
              <div
                class="flex items-center justify-between text-xs text-gray-500"
              >
                <span>8.2K views</span>
                <span>96% liked</span>
                <span>1 week ago</span>
              </div>
            </div>
          </div>

          <!-- Featured Video 3 -->
          <div
            class="featured-video-secondary group flex bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div class="relative w-48 flex-shrink-0">
              <div
                class="w-full h-full bg-cover bg-center rounded-l-2xl relative"
                style="
                  background-image: url('https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop');
                "
              >
                <!-- Play Button -->
                <div
                  class="absolute inset-0 bg-black/40 flex items-center justify-center"
                >
                  <button
                    class="w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300"
                    style="
                      background: linear-gradient(
                        135deg,
                        #3b82f6 0%,
                        #9333ea 100%
                      ) !important;
                    "
                  >
                    <font-awesome-icon
                      :icon="['fas', 'play']"
                      class="text-white text-sm ml-1"
                    />
                  </button>
                </div>

                <!-- Duration -->
                <div
                  class="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs"
                >
                  32:45
                </div>
              </div>
            </div>

            <div class="p-6 flex-1">
              <div
                class="inline-block px-2 py-1 rounded-full text-xs font-medium text-white mb-3"
                style="
                  background: linear-gradient(
                    135deg,
                    #ef4444 0%,
                    #dc2626 100%
                  ) !important;
                "
              >
                Compliance
              </div>
              <h4
                class="text-lg font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors duration-300"
              >
                Workplace Safety Regulations
              </h4>
              <p class="text-gray-600 text-sm mb-3 line-clamp-2">
                Essential guide to maintaining workplace safety standards and
                ensuring full regulatory compliance.
              </p>
              <div
                class="flex items-center justify-between text-xs text-gray-500"
              >
                <span>6.8K views</span>
                <span>94% liked</span>
                <span>3 days ago</span>
              </div>
            </div>
          </div>

          <!-- Featured Video 4 -->
          <div
            class="featured-video-secondary group flex bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
          >
            <div class="relative w-48 flex-shrink-0">
              <div
                class="w-full h-full bg-cover bg-center rounded-l-2xl relative"
                style="
                  background-image: url('https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=400&h=300&fit=crop');
                "
              >
                <!-- Play Button -->
                <div
                  class="absolute inset-0 bg-black/40 flex items-center justify-center"
                >
                  <button
                    class="w-12 h-12 rounded-full flex items-center justify-center group-hover:scale-110 transition-all duration-300"
                    style="
                      background: linear-gradient(
                        135deg,
                        #3b82f6 0%,
                        #9333ea 100%
                      ) !important;
                    "
                  >
                    <font-awesome-icon
                      :icon="['fas', 'play']"
                      class="text-white text-sm ml-1"
                    />
                  </button>
                </div>

                <!-- Duration -->
                <div
                  class="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-1 rounded text-xs"
                >
                  41:20
                </div>
              </div>
            </div>

            <div class="p-6 flex-1">
              <div
                class="inline-block px-2 py-1 rounded-full text-xs font-medium text-white mb-3"
                style="
                  background: linear-gradient(
                    135deg,
                    #f59e0b 0%,
                    #d97706 100%
                  ) !important;
                "
              >
                Webinar
              </div>
              <h4
                class="text-lg font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors duration-300"
              >
                Future of HR Technology
              </h4>
              <p class="text-gray-600 text-sm mb-3 line-clamp-2">
                Expert panel discussion on emerging HR tech trends and how to
                prepare your organization for the future.
              </p>
              <div
                class="flex items-center justify-between text-xs text-gray-500"
              >
                <span>15.3K views</span>
                <span>97% liked</span>
                <span>5 days ago</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- View All Button -->
      <div class="text-center mt-12">
        <button
          class="px-8 py-4 rounded-xl font-semibold text-lg text-white transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl view-all-btn"
        >
          View All Featured Videos
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
        </button>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'VideoFeatured',
})
</script>

<style lang="postcss" scoped>
/* Gradient text for featured */
.gradient-text-featured {
  background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* View all button */
.view-all-btn {
  background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%);
}

/* Line clamp utility for text truncation */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Hover effects */
.featured-video-main:hover {
  transform: translateY(-4px);
}

.featured-video-secondary:hover {
  transform: translateY(-2px);
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .featured-videos .grid {
    @apply grid-cols-1;
  }

  .featured-video-secondary {
    @apply flex-col;
  }

  .featured-video-secondary .w-48 {
    @apply w-full h-48;
  }

  .featured-videos h2 {
    @apply text-3xl;
  }
}
</style>
