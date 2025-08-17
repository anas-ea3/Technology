<template>
  <section class="py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-16">
        <div class="mb-8 lg:mb-0">
          <div class="inline-flex items-center justify-center p-2 bg-green-100 rounded-full mb-4">
            <font-awesome-icon :icon="['fas', 'headphones']" class="text-green-600 text-lg" />
          </div>
          <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Latest Episodes
          </h2>
          <p class="text-xl text-gray-600 max-w-2xl">
            Catch up on our newest podcast episodes featuring expert insights and industry discussions.
          </p>
        </div>
        
        <!-- Filter Controls -->
        <div class="flex items-center space-x-4">
          <select 
            v-model="selectedFilter"
            @change="filterEpisodes"
            class="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            <option value="all">All Episodes</option>
            <option value="new">New This Week</option>
            <option value="popular">Most Popular</option>
            <option value="recent">Recently Added</option>
          </select>
          
          <button
            class="px-4 py-2 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors"
            @click="toggleViewMode"
          >
            <font-awesome-icon :icon="viewMode === 'grid' ? ['fas', 'list'] : ['fas', 'th-large']" />
          </button>
        </div>
      </div>

      <!-- Episodes Grid/List -->
      <div :class="viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'">
        <!-- Episode 1 -->
        <div class="episode-card group cursor-pointer" :class="viewMode === 'grid' ? 'grid-card' : 'list-card'">
          <!-- Grid View -->
          <div v-if="viewMode === 'grid'" class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <!-- Episode Image -->
            <div class="relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=300&h=300&fit=crop" 
                alt="UAE Labor Law Updates for 2024"
                class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <!-- Play Overlay -->
              <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button class="w-16 h-16 bg-white rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 text-xl ml-1" />
                </button>
              </div>
              <!-- New Badge -->
              <div class="absolute top-4 left-4">
                <span class="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">NEW</span>
              </div>
              <!-- Duration -->
              <div class="absolute top-4 right-4">
                <span class="px-2 py-1 bg-black/70 text-white text-xs rounded">45:32</span>
              </div>
            </div>
            
            <!-- Episode Content -->
            <div class="p-6">
              <!-- Category -->
              <div class="flex items-center mb-3">
                <span class="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                  UAE Labor Law
                </span>
              </div>
              
              <!-- Title -->
              <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
                UAE Labor Law Updates for 2024: What HR Teams Need to Know
              </h3>
              
              <!-- Description -->
              <p class="text-gray-600 text-sm mb-4 line-clamp-3">
                A comprehensive discussion about the latest changes in UAE labor regulations and their impact on modern workplaces.
              </p>
              
              <!-- Host & Guest -->
              <div class="flex items-center mb-4">
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-900">Sarah Al-Mahmoud</p>
                  <p class="text-xs text-gray-500">with Dr. Ahmed Hassan</p>
                </div>
              </div>
              
              <!-- Footer -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>Jan 15, 2024</span>
                <div class="flex items-center space-x-4">
                  <span class="flex items-center">
                    <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-1" />
                    2,847
                  </span>
                  <button class="text-gray-400 hover:text-red-500 transition-colors">
                    <font-awesome-icon :icon="['far', 'heart']" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- List View -->
          <div v-else class="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <div class="flex items-start space-x-4">
              <!-- Episode Thumbnail -->
              <div class="relative flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=300&h=300&fit=crop"
                  alt="UAE Labor Law Updates for 2024"
                  class="w-20 h-20 rounded-lg object-cover"
                />
                <!-- Play Button -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-lg">
                  <button class="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 text-sm ml-0.5" />
                  </button>
                </div>
              </div>
              
              <!-- Episode Info -->
              <div class="flex-1 min-w-0">
                <!-- Category & Duration -->
                <div class="flex items-center justify-between mb-2">
                  <span class="px-2 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded">
                    UAE Labor Law
                  </span>
                  <span class="text-xs text-gray-500">45:32</span>
                </div>
                
                <!-- Title -->
                <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors truncate">
                  UAE Labor Law Updates for 2024: What HR Teams Need to Know
                </h3>
                
                <!-- Host & Guest -->
                <p class="text-sm text-gray-600 mb-2">
                  Hosted by Sarah Al-Mahmoud • Guest: Dr. Ahmed Hassan
                </p>
                
                <!-- Description -->
                <p class="text-sm text-gray-600 mb-3 line-clamp-2">
                  A comprehensive discussion about the latest changes in UAE labor regulations and their impact on modern workplaces.
                </p>
                
                <!-- Footer -->
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gray-500">Jan 15, 2024</span>
                  <div class="flex items-center space-x-3">
                    <span class="flex items-center text-xs text-gray-500">
                      <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-1" />
                      2,847
                    </span>
                    <button class="text-gray-400 hover:text-red-500 transition-colors">
                      <font-awesome-icon :icon="['far', 'heart']" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Episode 2 -->
        <div class="episode-card group cursor-pointer" :class="viewMode === 'grid' ? 'grid-card' : 'list-card'">
          <!-- Grid View -->
          <div v-if="viewMode === 'grid'" class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <!-- Episode Image -->
            <div class="relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=300&h=300&fit=crop" 
                alt="Building Remote-First Culture"
                class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <!-- Play Overlay -->
              <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button class="w-16 h-16 bg-white rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 text-xl ml-1" />
                </button>
              </div>
              <!-- New Badge -->
              <div class="absolute top-4 left-4">
                <span class="px-3 py-1 bg-green-500 text-white text-xs font-bold rounded-full">NEW</span>
              </div>
              <!-- Duration -->
              <div class="absolute top-4 right-4">
                <span class="px-2 py-1 bg-black/70 text-white text-xs rounded">38:15</span>
              </div>
            </div>
            
            <!-- Episode Content -->
            <div class="p-6">
              <!-- Category -->
              <div class="flex items-center mb-3">
                <span class="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                  Leadership
                </span>
              </div>
              
              <!-- Title -->
              <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
                Building Remote-First Culture: Lessons from Top UAE Companies
              </h3>
              
              <!-- Description -->
              <p class="text-gray-600 text-sm mb-4 line-clamp-3">
                Exploring strategies for creating effective remote work policies and maintaining team cohesion in distributed teams.
              </p>
              
              <!-- Host & Guest -->
              <div class="flex items-center mb-4">
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-900">Mohammed Rashid</p>
                  <p class="text-xs text-gray-500">with Lisa Thompson</p>
                </div>
              </div>
              
              <!-- Footer -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>Jan 12, 2024</span>
                <div class="flex items-center space-x-4">
                  <span class="flex items-center">
                    <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-1" />
                    1,923
                  </span>
                  <button class="text-red-500 hover:text-red-600 transition-colors">
                    <font-awesome-icon :icon="['fas', 'heart']" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- List View -->
          <div v-else class="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <div class="flex items-start space-x-4">
              <!-- Episode Thumbnail -->
              <div class="relative flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=300&h=300&fit=crop"
                  alt="Building Remote-First Culture"
                  class="w-20 h-20 rounded-lg object-cover"
                />
                <!-- Play Button -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-lg">
                  <button class="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 text-sm ml-0.5" />
                  </button>
                </div>
              </div>
              
              <!-- Episode Info -->
              <div class="flex-1 min-w-0">
                <!-- Category & Duration -->
                <div class="flex items-center justify-between mb-2">
                  <span class="px-2 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded">
                    Leadership
                  </span>
                  <span class="text-xs text-gray-500">38:15</span>
                </div>
                
                <!-- Title -->
                <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors truncate">
                  Building Remote-First Culture: Lessons from Top UAE Companies
                </h3>
                
                <!-- Host & Guest -->
                <p class="text-sm text-gray-600 mb-2">
                  Hosted by Mohammed Rashid • Guest: Lisa Thompson
                </p>
                
                <!-- Description -->
                <p class="text-sm text-gray-600 mb-3 line-clamp-2">
                  Exploring strategies for creating effective remote work policies and maintaining team cohesion.
                </p>
                
                <!-- Footer -->
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gray-500">Jan 12, 2024</span>
                  <div class="flex items-center space-x-3">
                    <span class="flex items-center text-xs text-gray-500">
                      <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-1" />
                      1,923
                    </span>
                    <button class="text-red-500 hover:text-red-600 transition-colors">
                      <font-awesome-icon :icon="['fas', 'heart']" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Episode 3 -->
        <div class="episode-card group cursor-pointer" :class="viewMode === 'grid' ? 'grid-card' : 'list-card'">
          <!-- Grid View -->
          <div v-if="viewMode === 'grid'" class="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
            <!-- Episode Image -->
            <div class="relative overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=300&fit=crop" 
                alt="The Future of Recruitment"
                class="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <!-- Play Overlay -->
              <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button class="w-16 h-16 bg-white rounded-full flex items-center justify-center transform scale-0 group-hover:scale-100 transition-transform duration-300">
                  <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 text-xl ml-1" />
                </button>
              </div>
              <!-- Duration -->
              <div class="absolute top-4 right-4">
                <span class="px-2 py-1 bg-black/70 text-white text-xs rounded">42:18</span>
              </div>
            </div>
            
            <!-- Episode Content -->
            <div class="p-6">
              <!-- Category -->
              <div class="flex items-center mb-3">
                <span class="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                  Recruitment
                </span>
              </div>
              
              <!-- Title -->
              <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors line-clamp-2">
                The Future of Recruitment: AI and Human Connection
              </h3>
              
              <!-- Description -->
              <p class="text-gray-600 text-sm mb-4 line-clamp-3">
                How artificial intelligence is transforming talent acquisition while preserving the human element in hiring.
              </p>
              
              <!-- Host & Guest -->
              <div class="flex items-center mb-4">
                <div class="flex-1">
                  <p class="text-sm font-medium text-gray-900">Fatima Al-Zahra</p>
                  <p class="text-xs text-gray-500">with James Miller</p>
                </div>
              </div>
              
              <!-- Footer -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>Jan 10, 2024</span>
                <div class="flex items-center space-x-4">
                  <span class="flex items-center">
                    <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-1" />
                    3,156
                  </span>
                  <button class="text-gray-400 hover:text-red-500 transition-colors">
                    <font-awesome-icon :icon="['far', 'heart']" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- List View -->
          <div v-else class="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-gray-100">
            <div class="flex items-start space-x-4">
              <!-- Episode Thumbnail -->
              <div class="relative flex-shrink-0">
                <img 
                  src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=300&h=300&fit=crop"
                  alt="The Future of Recruitment"
                  class="w-20 h-20 rounded-lg object-cover"
                />
                <!-- Play Button -->
                <div class="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-lg">
                  <button class="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <font-awesome-icon :icon="['fas', 'play']" class="text-purple-600 text-sm ml-0.5" />
                  </button>
                </div>
              </div>
              
              <!-- Episode Info -->
              <div class="flex-1 min-w-0">
                <!-- Category & Duration -->
                <div class="flex items-center justify-between mb-2">
                  <span class="px-2 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded">
                    Recruitment
                  </span>
                  <span class="text-xs text-gray-500">42:18</span>
                </div>
                
                <!-- Title -->
                <h3 class="text-lg font-bold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors truncate">
                  The Future of Recruitment: AI and Human Connection
                </h3>
                
                <!-- Host & Guest -->
                <p class="text-sm text-gray-600 mb-2">
                  Hosted by Fatima Al-Zahra • Guest: James Miller
                </p>
                
                <!-- Description -->
                <p class="text-sm text-gray-600 mb-3 line-clamp-2">
                  How AI is transforming talent acquisition while preserving the human element.
                </p>
                
                <!-- Footer -->
                <div class="flex items-center justify-between">
                  <span class="text-xs text-gray-500">Jan 10, 2024</span>
                  <div class="flex items-center space-x-3">
                    <span class="flex items-center text-xs text-gray-500">
                      <font-awesome-icon :icon="['fas', 'play-circle']" class="mr-1" />
                      3,156
                    </span>
                    <button class="text-gray-400 hover:text-red-500 transition-colors">
                      <font-awesome-icon :icon="['far', 'heart']" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Load More -->
      <div class="text-center mt-12">
        <button
          class="inline-flex items-center px-8 py-4 bg-gray-100 text-gray-700 rounded-full font-semibold hover:bg-gray-200 transition-colors"
        >
          <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
          Load More Episodes
        </button>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PodcastsLatestEpisodes',
  data() {
    return {
      selectedFilter: 'all',
      viewMode: 'grid' as 'grid' | 'list'
    }
  },
  methods: {
    filterEpisodes() {
      // Handle filter change - static implementation
    },
    
    toggleViewMode() {
      this.viewMode = this.viewMode === 'grid' ? 'list' : 'grid'
    }
  }
})
</script>

<style lang="postcss" scoped>
.episode-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.grid-card:hover {
  transform: translateY(-8px);
}

.list-card:hover {
  transform: translateX(4px);
}

/* Line clamp utilities */
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.line-clamp-3 {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* Custom animations */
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

.episode-card {
  animation: fadeInUp 0.6s ease-out forwards;
}

.episode-card:nth-child(1) { animation-delay: 0.1s; }
.episode-card:nth-child(2) { animation-delay: 0.2s; }
.episode-card:nth-child(3) { animation-delay: 0.3s; }

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .grid-card:hover {
    transform: translateY(-4px);
  }
  
  .list-card:hover {
    transform: none;
  }
}
</style>