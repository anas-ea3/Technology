<template>
  <section class="py-20 bg-white">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center justify-center p-2 bg-purple-100 rounded-full mb-4">
          <font-awesome-icon :icon="['fas', 'book']" class="text-purple-600 text-lg" />
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Podcast Library
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Access our complete collection of HR podcasts, organized by topic and expertise level.
        </p>
      </div>

      <!-- Search and Filter Bar -->
      <div class="bg-gray-50 rounded-2xl p-6 mb-12">
        <div class="flex flex-col lg:flex-row gap-4 items-center">
          <!-- Search -->
          <div class="flex-1 w-full lg:w-auto">
            <div class="relative">
              <font-awesome-icon :icon="['fas', 'searchengin']" class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search episodes, hosts, or topics..."
                class="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
          </div>
          
          <!-- Filters -->
          <div class="flex items-center space-x-4">
            <select class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
              <option value="">All Categories</option>
              <option value="uae-labor-law">UAE Labor Law</option>
              <option value="leadership">Leadership</option>
              <option value="recruitment">Recruitment</option>
              <option value="employee-engagement">Employee Engagement</option>
              <option value="hr-technology">HR Technology</option>
              <option value="payroll-benefits">Payroll & Benefits</option>
            </select>
            
            <select class="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent">
              <option value="">Any Duration</option>
              <option value="short">Short (< 30 min)</option>
              <option value="medium">Medium (30-60 min)</option>
              <option value="long">Long (> 60 min)</option>
            </select>
            
            <button class="px-4 py-3 bg-purple-100 text-purple-600 rounded-lg hover:bg-purple-200 transition-colors">
              <font-awesome-icon :icon="['fas', 'times']" />
            </button>
          </div>
        </div>
      </div>

      <!-- Results Summary -->
      <div class="flex items-center justify-between mb-8">
        <p class="text-gray-600">
          Showing 15 of 75 episodes
        </p>
        
        <div class="flex items-center space-x-4">
          <span class="text-sm text-gray-500">Sort by:</span>
          <select class="px-3 py-2 border border-gray-300 rounded focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm">
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="popular">Most Popular</option>
            <option value="duration-asc">Shortest First</option>
            <option value="duration-desc">Longest First</option>
          </select>
        </div>
      </div>

      <!-- Episodes Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
        <!-- Sample Episodes - Static Implementation -->
        <div class="episode-library-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
          <div class="relative">
            <img 
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=300&h=200&fit=crop" 
              alt="Employee Wellbeing"
              class="w-full h-48 object-cover"
            />
            <div class="absolute top-4 right-4">
              <span class="px-2 py-1 bg-black/70 text-white text-xs rounded">35:47</span>
            </div>
          </div>
          
          <div class="p-6 flex-1 flex flex-col">
            <div class="flex items-center mb-3">
              <span class="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                Employee Engagement
              </span>
            </div>
            
            <h3 class="text-lg font-bold text-gray-900 mb-2 hover:text-purple-600 transition-colors line-clamp-2">
              Employee Wellbeing in the Post-Pandemic Era
            </h3>
            
            <p class="text-gray-600 text-sm mb-4 line-clamp-3">
              Strategies for supporting mental health and creating supportive work environments in the new normal.
            </p>
            
            <div class="flex items-center justify-between text-sm text-gray-500 mt-auto">
              <span>Dr. Amina Khalil</span>
              <span>Jan 8, 2024</span>
            </div>
          </div>
        </div>

        <div class="episode-library-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
          <div class="relative">
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop" 
              alt="HRMS Implementation"
              class="w-full h-48 object-cover"
            />
            <div class="absolute top-4 right-4">
              <span class="px-2 py-1 bg-black/70 text-white text-xs rounded">51:23</span>
            </div>
          </div>
          
          <div class="p-6 flex-1 flex flex-col">
            <div class="flex items-center mb-3">
              <span class="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                HR Technology
              </span>
            </div>
            
            <h3 class="text-lg font-bold text-gray-900 mb-2 hover:text-purple-600 transition-colors line-clamp-2">
              Implementing HRMS: A Step-by-Step Guide
            </h3>
            
            <p class="text-gray-600 text-sm mb-4 line-clamp-3">
              Best practices for selecting, implementing, and optimizing HR management systems for maximum ROI.
            </p>
            
            <div class="flex items-center justify-between text-sm text-gray-500 mt-auto">
              <span>Omar Al-Rashid</span>
              <span>Jan 5, 2024</span>
            </div>
          </div>
        </div>

        <div class="episode-library-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 flex flex-col">
          <div class="relative">
            <img 
              src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=300&h=200&fit=crop" 
              alt="Payroll Compliance"
              class="w-full h-48 object-cover"
            />
            <div class="absolute top-4 right-4">
              <span class="px-2 py-1 bg-black/70 text-white text-xs rounded">44:12</span>
            </div>
          </div>
          
          <div class="p-6 flex-1 flex flex-col">
            <div class="flex items-center mb-3">
              <span class="px-3 py-1 bg-purple-100 text-purple-600 text-xs font-semibold rounded-full">
                Payroll & Benefits
              </span>
            </div>
            
            <h3 class="text-lg font-bold text-gray-900 mb-2 hover:text-purple-600 transition-colors line-clamp-2">
              Payroll Compliance in the UAE: Avoiding Common Pitfalls
            </h3>
            
            <p class="text-gray-600 text-sm mb-4 line-clamp-3">
              Essential insights into UAE payroll regulations, tax implications, and compliance best practices.
            </p>
            
            <div class="flex items-center justify-between text-sm text-gray-500 mt-auto">
              <span>Rania Hassan</span>
              <span>Jan 3, 2024</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Load More -->
      <div class="text-center">
        <button
          class="inline-flex items-center px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
          style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important; color: white !important;"
        >
          <font-awesome-icon :icon="['fas', 'plus']" class="mr-2" />
          Load More Episodes
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
        </button>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PodcastsLibrary'
})
</script>

<style lang="postcss" scoped>
.episode-library-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.episode-library-card:hover {
  transform: translateY(-8px);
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

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .episode-library-card:hover {
    transform: translateY(-4px);
  }
}
</style>