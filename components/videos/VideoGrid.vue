<template>
  <section class="video-grid py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Complete Video
          <span class="block gradient-text-grid">
            Library
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Browse our extensive collection of HR training videos, tutorials, and
          educational content
        </p>
      </div>

      <!-- Video Grid -->
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        <!-- Video Card 1 -->
        <div
          class="video-card group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
        >
          <div class="relative">
            <div
              class="aspect-video bg-cover bg-center relative"
              style="
                background-image: url('https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=225&fit=crop');
              "
            >
              <!-- Play Button Overlay -->
              <div
                class="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300"
              >
                <button
                  class="w-16 h-16 rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300"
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
                    class="text-white text-lg ml-1"
                  />
                </button>
              </div>

              <!-- Duration Badge -->
              <div
                class="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium"
              >
                15:20
              </div>

              <!-- Category Badge -->
              <div
                class="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium text-white"
                style="
                  background: linear-gradient(
                    135deg,
                    #10b981 0%,
                    #059669 100%
                  ) !important;
                "
              >
                Tutorial
              </div>
            </div>
          </div>

          <div class="p-6">
            <h3
              class="text-lg font-bold text-gray-800 mb-2 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2"
            >
              Performance Review Best Practices
            </h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">
              Learn effective techniques for conducting meaningful performance
              reviews that drive employee growth.
            </p>

            <!-- Video Stats -->
            <div
              class="flex items-center justify-between text-xs text-gray-500 mb-4"
            >
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-1" />
                4.2K views
              </span>
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'thumbs-up']" class="mr-1" />
                95%
              </span>
              <span>3 days ago</span>
            </div>

            <button
              class="w-full py-2 px-4 rounded-lg font-medium text-white transition-all duration-300 hover:transform hover:scale-105"
              style="
                background: linear-gradient(
                  135deg,
                  #3b82f6 0%,
                  #9333ea 100%
                ) !important;
              "
            >
              Watch Video
            </button>
          </div>
        </div>

        <!-- Video Card 2 -->
        <div
          class="video-card group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
        >
          <div class="relative">
            <div
              class="aspect-video bg-cover bg-center relative"
              style="
                background-image: url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=400&h=225&fit=crop');
              "
            >
              <div
                class="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300"
              >
                <button
                  class="w-16 h-16 rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300"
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
                    class="text-white text-lg ml-1"
                  />
                </button>
              </div>

              <div
                class="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium"
              >
                28:45
              </div>

              <div
                class="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium text-white"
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
            </div>
          </div>

          <div class="p-6">
            <h3
              class="text-lg font-bold text-gray-800 mb-2 group-hover:text-red-600 transition-colors duration-300 line-clamp-2"
            >
              Anti-Harassment Training Module
            </h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">
              Comprehensive training on preventing workplace harassment and
              creating a safe work environment.
            </p>

            <div
              class="flex items-center justify-between text-xs text-gray-500 mb-4"
            >
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-1" />
                8.1K views
              </span>
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'thumbs-up']" class="mr-1" />
                98%
              </span>
              <span>1 week ago</span>
            </div>

            <button
              class="w-full py-2 px-4 rounded-lg font-medium text-white transition-all duration-300 hover:transform hover:scale-105"
              style="
                background: linear-gradient(
                  135deg,
                  #ef4444 0%,
                  #dc2626 100%
                ) !important;
              "
            >
              Watch Video
            </button>
          </div>
        </div>

        <!-- Video Card 3 -->
        <div
          class="video-card group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
        >
          <div class="relative">
            <div
              class="aspect-video bg-cover bg-center relative"
              style="
                background-image: url('https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=400&h=225&fit=crop');
              "
            >
              <div
                class="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300"
              >
                <button
                  class="w-16 h-16 rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300"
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
                    class="text-white text-lg ml-1"
                  />
                </button>
              </div>

              <div
                class="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium"
              >
                12:30
              </div>

              <div
                class="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium text-white"
                style="
                  background: linear-gradient(
                    135deg,
                    #8b5cf6 0%,
                    #7c3aed 100%
                  ) !important;
                "
              >
                Demo
              </div>
            </div>
          </div>

          <div class="p-6">
            <h3
              class="text-lg font-bold text-gray-800 mb-2 group-hover:text-purple-600 transition-colors duration-300 line-clamp-2"
            >
              Payroll Management Demo
            </h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">
              Step-by-step guide to managing payroll efficiently using RadixHR's
              advanced payroll features.
            </p>

            <div
              class="flex items-center justify-between text-xs text-gray-500 mb-4"
            >
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-1" />
                6.8K views
              </span>
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'thumbs-up']" class="mr-1" />
                96%
              </span>
              <span>5 days ago</span>
            </div>

            <button
              class="w-full py-2 px-4 rounded-lg font-medium text-white transition-all duration-300 hover:transform hover:scale-105"
              style="
                background: linear-gradient(
                  135deg,
                  #8b5cf6 0%,
                  #7c3aed 100%
                ) !important;
              "
            >
              Watch Video
            </button>
          </div>
        </div>

        <!-- Video Card 4 -->
        <div
          class="video-card group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
        >
          <div class="relative">
            <div
              class="aspect-video bg-cover bg-center relative"
              style="
                background-image: url('https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=400&h=225&fit=crop');
              "
            >
              <div
                class="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300"
              >
                <button
                  class="w-16 h-16 rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300"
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
                    class="text-white text-lg ml-1"
                  />
                </button>
              </div>

              <div
                class="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium"
              >
                35:15
              </div>

              <div
                class="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium text-white"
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
            </div>
          </div>

          <div class="p-6">
            <h3
              class="text-lg font-bold text-gray-800 mb-2 group-hover:text-orange-600 transition-colors duration-300 line-clamp-2"
            >
              Remote Work Management Strategies
            </h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">
              Expert insights on managing remote teams effectively while
              maintaining productivity and engagement.
            </p>

            <div
              class="flex items-center justify-between text-xs text-gray-500 mb-4"
            >
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-1" />
                12.3K views
              </span>
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'thumbs-up']" class="mr-1" />
                97%
              </span>
              <span>2 weeks ago</span>
            </div>

            <button
              class="w-full py-2 px-4 rounded-lg font-medium text-white transition-all duration-300 hover:transform hover:scale-105"
              style="
                background: linear-gradient(
                  135deg,
                  #f59e0b 0%,
                  #d97706 100%
                ) !important;
              "
            >
              Watch Video
            </button>
          </div>
        </div>

        <!-- Repeat pattern for more video cards -->
        <!-- Video Card 5 -->
        <div
          class="video-card group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
        >
          <div class="relative">
            <div
              class="aspect-video bg-cover bg-center relative"
              style="
                background-image: url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=400&h=225&fit=crop');
              "
            >
              <div
                class="absolute inset-0 bg-black/40 flex items-center justify-center transition-opacity duration-300"
              >
                <button
                  class="w-16 h-16 rounded-full flex items-center justify-center transform scale-75 group-hover:scale-100 transition-transform duration-300"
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
                    class="text-white text-lg ml-1"
                  />
                </button>
              </div>

              <div
                class="absolute bottom-3 right-3 bg-black/80 text-white px-2 py-1 rounded text-xs font-medium"
              >
                22:40
              </div>

              <div
                class="absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium text-white"
                style="
                  background: linear-gradient(
                    135deg,
                    #06b6d4 0%,
                    #0891b2 100%
                  ) !important;
                "
              >
                Training
              </div>
            </div>
          </div>

          <div class="p-6">
            <h3
              class="text-lg font-bold text-gray-800 mb-2 group-hover:text-cyan-600 transition-colors duration-300 line-clamp-2"
            >
              Employee Engagement Techniques
            </h3>
            <p class="text-gray-600 text-sm mb-4 line-clamp-2">
              Proven methods to boost employee engagement and create a positive
              workplace culture.
            </p>

            <div
              class="flex items-center justify-between text-xs text-gray-500 mb-4"
            >
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'eye']" class="mr-1" />
                9.7K views
              </span>
              <span class="flex items-center">
                <font-awesome-icon :icon="['fas', 'thumbs-up']" class="mr-1" />
                94%
              </span>
              <span>4 days ago</span>
            </div>

            <button
              class="w-full py-2 px-4 rounded-lg font-medium text-white transition-all duration-300 hover:transform hover:scale-105"
              style="
                background: linear-gradient(
                  135deg,
                  #06b6d4 0%,
                  #0891b2 100%
                ) !important;
              "
            >
              Watch Video
            </button>
          </div>
        </div>

        <!-- Continue with more video cards following similar pattern -->
        <!-- Video Cards 6-12 would follow the same structure with different content -->
      </div>

      <!-- Load More Button -->
      <div class="text-center mt-12">
        <button
          class="px-8 py-4 rounded-xl font-semibold text-lg text-white transition-all duration-300 hover:transform hover:scale-105 shadow-lg hover:shadow-xl load-more-btn"
        >
          Load More Videos
          <font-awesome-icon :icon="['fas', 'chevron-down']" class="ml-2" />
        </button>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'VideoGrid',
})
</script>

<style lang="postcss" scoped>
/* Line clamp utility */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Video card hover effects */
.video-card:hover {
  transform: translateY(-4px);
}

.video-card:hover .aspect-video {
  transform: scale(1.05);
}

.aspect-video {
  transition: transform 0.3s ease;
}

/* Video card flexbox layout for consistent heights */
.video-card {
  display: flex;
  flex-direction: column;
  height: 100%;
}

/* Gradient text for grid */
.gradient-text-grid {
  background: linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Load more button */
.load-more-btn {
  background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%);
}

/* Responsive adjustments */
@media (max-width: 640px) {
  .video-grid .grid {
    @apply grid-cols-1 gap-6;
  }

  .video-grid h2 {
    @apply text-3xl;
  }
}

@media (min-width: 641px) and (max-width: 1023px) {
  .video-grid .grid {
    @apply grid-cols-2;
  }
}
</style>
