<template>
  <section class="py-20" style="background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%) !important;">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center justify-center p-2 bg-blue-100 rounded-full mb-4">
          <font-awesome-icon :icon="['fas', 'star']" class="text-blue-600 text-lg" />
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Featured Shows
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Discover our most popular podcast series covering essential HR topics and industry insights.
        </p>
      </div>

      <!-- Featured Shows Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <!-- Show 1: HR Legal Weekly -->
        <div class="featured-show-card group cursor-pointer">
          <div class="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
            <div class="flex items-start space-x-6">
              <!-- Show Cover -->
              <div class="relative flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=200&h=200&fit=crop"
                  alt="HR Legal Weekly"
                  class="w-24 h-24 rounded-2xl object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <!-- Play Overlay -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-2xl">
                  <button class="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 ml-0.5" />
                  </button>
                </div>
              </div>
              
              <!-- Show Info -->
              <div class="flex-1 min-w-0">
                <!-- Show Title -->
                <h3 class="text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  HR Legal Weekly
                </h3>
                
                <!-- Host -->
                <p class="text-purple-600 font-medium mb-3">
                  Hosted by Legal Experts Panel
                </p>
                
                <!-- Description -->
                <p class="text-gray-600 text-sm mb-4 leading-relaxed">
                  Stay updated with the latest UAE labor law changes, compliance requirements, and legal insights for HR professionals.
                </p>
                
                <!-- Stats -->
                <div class="flex items-center space-x-6 mb-4">
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'calendar-alt']" class="mr-2" />
                    Weekly
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'headphones']" class="mr-2" />
                    24 Episodes
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'users']" class="mr-2" />
                    3.2K Subscribers
                  </div>
                </div>
                
                <!-- Category Tags -->
                <div class="flex flex-wrap gap-2 mb-4">
                  <span class="px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">UAE Labor Law</span>
                  <span class="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">Compliance</span>
                </div>
                
                <!-- Action Buttons -->
                <div class="flex items-center space-x-4">
                  <button class="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors font-medium">
                    <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-2" />
                    Play Latest
                  </button>
                  <button class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                    <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Show 2: Leadership Insights -->
        <div class="featured-show-card group cursor-pointer">
          <div class="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
            <div class="flex items-start space-x-6">
              <!-- Show Cover -->
              <div class="relative flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=200&h=200&fit=crop"
                  alt="Leadership Insights"
                  class="w-24 h-24 rounded-2xl object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <!-- Play Overlay -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-2xl">
                  <button class="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 ml-0.5" />
                  </button>
                </div>
              </div>
              
              <!-- Show Info -->
              <div class="flex-1 min-w-0">
                <!-- Show Title -->
                <h3 class="text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  Leadership Insights
                </h3>
                
                <!-- Host -->
                <p class="text-purple-600 font-medium mb-3">
                  Hosted by Executive Panel
                </p>
                
                <!-- Description -->
                <p class="text-gray-600 text-sm mb-4 leading-relaxed">
                  Deep conversations with top HR leaders and executives sharing strategies for building successful teams and organizations.
                </p>
                
                <!-- Stats -->
                <div class="flex items-center space-x-6 mb-4">
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'calendar-alt']" class="mr-2" />
                    Bi-weekly
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'headphones']" class="mr-2" />
                    18 Episodes
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'users']" class="mr-2" />
                    2.8K Subscribers
                  </div>
                </div>
                
                <!-- Category Tags -->
                <div class="flex flex-wrap gap-2 mb-4">
                  <span class="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-semibold rounded-full">Leadership</span>
                  <span class="px-3 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded-full">Management</span>
                </div>
                
                <!-- Action Buttons -->
                <div class="flex items-center space-x-4">
                  <button class="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors font-medium">
                    <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-2" />
                    Play Latest
                  </button>
                  <button class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                    <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Show 3: HR Tech Talk -->
        <div class="featured-show-card group cursor-pointer">
          <div class="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
            <div class="flex items-start space-x-6">
              <!-- Show Cover -->
              <div class="relative flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=200&h=200&fit=crop"
                  alt="HR Tech Talk"
                  class="w-24 h-24 rounded-2xl object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <!-- Play Overlay -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-2xl">
                  <button class="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 ml-0.5" />
                  </button>
                </div>
              </div>
              
              <!-- Show Info -->
              <div class="flex-1 min-w-0">
                <!-- Show Title -->
                <h3 class="text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  HR Tech Talk
                </h3>
                
                <!-- Host -->
                <p class="text-purple-600 font-medium mb-3">
                  Hosted by Technology Experts
                </p>
                
                <!-- Description -->
                <p class="text-gray-600 text-sm mb-4 leading-relaxed">
                  Exploring the latest HR technology trends, digital transformation strategies, and innovative workforce solutions.
                </p>
                
                <!-- Stats -->
                <div class="flex items-center space-x-6 mb-4">
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'calendar-alt']" class="mr-2" />
                    Monthly
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'headphones']" class="mr-2" />
                    12 Episodes
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'users']" class="mr-2" />
                    1.9K Subscribers
                  </div>
                </div>
                
                <!-- Category Tags -->
                <div class="flex flex-wrap gap-2 mb-4">
                  <span class="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">HR Technology</span>
                  <span class="px-3 py-1 bg-orange-100 text-orange-600 text-xs font-semibold rounded-full">Innovation</span>
                </div>
                
                <!-- Action Buttons -->
                <div class="flex items-center space-x-4">
                  <button class="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors font-medium">
                    <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-2" />
                    Play Latest
                  </button>
                  <button class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                    <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Show 4: Recruitment Roundtable -->
        <div class="featured-show-card group cursor-pointer">
          <div class="bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2">
            <div class="flex items-start space-x-6">
              <!-- Show Cover -->
              <div class="relative flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=200&h=200&fit=crop"
                  alt="Recruitment Roundtable"
                  class="w-24 h-24 rounded-2xl object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <!-- Play Overlay -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-2xl">
                  <button class="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 ml-0.5" />
                  </button>
                </div>
              </div>
              
              <!-- Show Info -->
              <div class="flex-1 min-w-0">
                <!-- Show Title -->
                <h3 class="text-2xl font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                  Recruitment Roundtable
                </h3>
                
                <!-- Host -->
                <p class="text-purple-600 font-medium mb-3">
                  Hosted by Recruitment Specialists
                </p>
                
                <!-- Description -->
                <p class="text-gray-600 text-sm mb-4 leading-relaxed">
                  Expert discussions on talent acquisition strategies, hiring best practices, and building strong recruitment processes.
                </p>
                
                <!-- Stats -->
                <div class="flex items-center space-x-6 mb-4">
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'calendar-alt']" class="mr-2" />
                    Bi-weekly
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'headphones']" class="mr-2" />
                    20 Episodes
                  </div>
                  <div class="flex items-center text-sm text-gray-500">
                    <font-awesome-icon :icon="['fas', 'users']" class="mr-2" />
                    2.1K Subscribers
                  </div>
                </div>
                
                <!-- Category Tags -->
                <div class="flex flex-wrap gap-2 mb-4">
                  <span class="px-3 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded-full">Recruitment</span>
                  <span class="px-3 py-1 bg-yellow-100 text-yellow-600 text-xs font-semibold rounded-full">Talent</span>
                </div>
                
                <!-- Action Buttons -->
                <div class="flex items-center space-x-4">
                  <button class="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors font-medium">
                    <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-2" />
                    Play Latest
                  </button>
                  <button class="px-4 py-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200 transition-colors font-medium">
                    <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
                    Subscribe
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- View All Shows -->
      <div class="text-center">
        <button
          class="inline-flex items-center px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
          style="background: linear-gradient(90deg, #3b82f6 0%, #1d4ed8 100%) !important; color: white !important;"
        >
          <font-awesome-icon :icon="['fas', 'podcast']" class="mr-2" />
          View All Shows
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
        </button>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PodcastsFeaturedShows'
})
</script>

<style lang="postcss" scoped>
.featured-show-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.featured-show-card:hover {
  transform: translateY(-8px);
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .featured-show-card:hover {
    transform: translateY(-4px);
  }
  
  .featured-show-card .flex {
    flex-direction: column;
  }
  
  .featured-show-card .w-24 {
    width: 100%;
    height: 200px;
    margin-bottom: 1rem;
  }
}
</style>