<template>
  <section class="video-categories py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-6 py-3 rounded-full bg-white border border-gray-200 mb-6"
        >
          <font-awesome-icon
            :icon="['fas', 'filter']"
            class="text-blue-600 mr-2"
          />
          <span class="text-gray-700 font-medium">Video Categories</span>
        </div>

        <h2 class="text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
          Find Your Perfect
          <span class="block gradient-text-categories">
            Learning Path
          </span>
        </h2>

        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Explore our comprehensive video library organized by topics and skill
          levels
        </p>
      </div>

      <!-- Search Bar -->
      <div class="max-w-2xl mx-auto mb-12">
        <div class="relative">
          <input
            type="text"
            placeholder="Search videos by topic, title, or keyword..."
            class="w-full pl-12 pr-6 py-4 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 text-lg"
          />
          <font-awesome-icon
            :icon="['fas', 'search']"
            class="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg"
          />
        </div>
      </div>

      <!-- Category Tabs -->
      <div class="flex flex-wrap justify-center gap-4 mb-16">
        <button
          v-for="category in categories"
          :key="category.id"
          :class="[
            'px-6 py-3 rounded-full font-medium text-lg transition-all duration-300',
            category.active
              ? 'text-white shadow-lg transform scale-105'
              : 'text-gray-600 bg-white hover:bg-gray-100 border border-gray-200',
          ]"
          :style="
            category.active
              ? 'background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%) !important;'
              : ''
          "
        >
          <font-awesome-icon :icon="category.icon" class="mr-2" />
          {{ category.name }}
          <span class="ml-2 text-sm opacity-80">({{ category.count }})</span>
        </button>
      </div>

      <!-- Category Stats -->
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
        <div
          v-for="stat in categoryStats"
          :key="stat.title"
          class="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 text-center group"
        >
          <div
            class="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300"
            :style="'background: ' + stat.gradient + ' !important;'"
          >
            <font-awesome-icon :icon="stat.icon" class="text-white text-2xl" />
          </div>
          <h3 class="text-2xl font-bold text-gray-800 mb-2">
            {{ stat.value }}
          </h3>
          <p class="text-gray-600">{{ stat.title }}</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'VideoCategories',
  data() {
    return {
      categories: [
        {
          id: 1,
          name: 'All Videos',
          icon: ['fas', 'play-circle'],
          count: 120,
          active: true,
        },
        {
          id: 2,
          name: 'HR Tutorials',
          icon: ['fas', 'graduation-cap'],
          count: 35,
          active: false,
        },
        {
          id: 3,
          name: 'Compliance Training',
          icon: ['fas', 'shield-alt'],
          count: 28,
          active: false,
        },
        {
          id: 4,
          name: 'Software Demos',
          icon: ['fas', 'desktop'],
          count: 22,
          active: false,
        },
        {
          id: 5,
          name: 'Webinars',
          icon: ['fas', 'microphone'],
          count: 18,
          active: false,
        },
        {
          id: 6,
          name: 'Employee Training',
          icon: ['fas', 'users'],
          count: 15,
          active: false,
        },
        {
          id: 7,
          name: 'Policy Explanations',
          icon: ['fas', 'file-alt'],
          count: 12,
          active: false,
        },
      ],
      categoryStats: [
        {
          title: 'Tutorial Videos',
          value: '85+',
          icon: ['fas', 'play'],
          gradient: 'linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)',
        },
        {
          title: 'Learning Hours',
          value: '150+',
          icon: ['fas', 'clock'],
          gradient: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        },
        {
          title: 'Expert Trainers',
          value: '25+',
          icon: ['fas', 'user-tie'],
          gradient: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
        },
        {
          title: 'Completion Rate',
          value: '92%',
          icon: ['fas', 'chart-line'],
          gradient: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
/* Gradient text for categories */
.gradient-text-categories {
  background: linear-gradient(135deg, #3b82f6 0%, #9333ea 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Responsive adjustments */
@media (max-width: 768px) {
  .video-categories .container {
    @apply px-4;
  }

  .video-categories h2 {
    @apply text-3xl;
  }

  .video-categories .grid {
    @apply grid-cols-2 gap-4;
  }

  .category-tabs {
    @apply flex-col space-y-2;
  }
}

/* Search input focus effects */
input:focus {
  transform: translateY(-1px);
  box-shadow: 0 10px 20px rgba(0, 0, 0, 0.1);
}

/* Category button hover effects */
button:not(.active):hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}
</style>
