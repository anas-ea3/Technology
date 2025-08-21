<template>
  <div class="filter-section">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="text-center mb-8">
        <h2 class="text-lg font-medium text-purple-600 mb-2">Filter & Explore</h2>
        <h1 class="text-4xl font-medium text-gray-800 mb-4">
          Find Success Stories That Match Your Business
        </h1>
        <p class="text-gray-600 max-w-2xl mx-auto">
          Browse case studies by company size, industry, or view all to see how RadixHR has helped businesses like yours achieve remarkable results.
        </p>
      </div>

      <!-- Filter Tabs -->
      <div class="filter-tabs-container">
        <div class="filter-tabs">
          <button
            v-for="filter in filters"
            :key="filter.id"
            :class="'filter-tab ' + (activeFilter === filter.id ? 'active' : '')"
            @click="setActiveFilter(filter.id)"
          >
            <font-awesome-icon :icon="filter.icon" class="mr-2" />
            {{ filter.label }}
            <span class="filter-count">{{ filter.count }}</span>
          </button>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="search-container">
        <div class="search-bar">
          <font-awesome-icon :icon="['fas', 'searchengin']" class="search-icon" />
          <input
            type="text"
            placeholder="Search case studies by company name, industry, or challenge..."
            class="search-input"
            v-model="searchQuery"
          />
          <button class="search-button">
            <font-awesome-icon :icon="['fas', 'filter']" />
          </button>
        </div>
      </div>

      <!-- Active Filters Display -->
      <div class="active-filters" v-if="activeFilter !== 'all'">
        <span class="active-filter-label">Active Filter:</span>
        <div class="active-filter-tag">
          <font-awesome-icon :icon="getActiveFilterIcon()" class="mr-2" />
          {{ getActiveFilterLabel() }}
          <button @click="clearFilter()" class="clear-filter">
            <font-awesome-icon :icon="['fas', 'times']" />
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'CaseStudiesFilter',
  data() {
    return {
      activeFilter: 'all',
      searchQuery: '',
      filters: [
        // {
        //   id: 'all',
        //   label: 'All Studies',
        //   icon: ['fas', 'th-large'],
        //   count: '50+',
        // },
        {
          id: 'small',
          label: 'Small Business',
          icon: ['fas', 'store'],
          count: '18',
        },
        {
          id: 'medium',
          label: 'Mid-Market',
          icon: ['fas', 'building'],
          count: '20',
        },
        {
          id: 'enterprise',
          label: 'Enterprise',
          icon: ['fas', 'city'],
          count: '12',
        },
        {
          id: 'it',
          label: 'IT & Technology',
          icon: ['fas', 'laptop-code'],
          count: '15',
        },
        {
          id: 'manufacturing',
          label: 'Manufacturing',
          icon: ['fas', 'industry'],
          count: '12',
        },
        {
          id: 'healthcare',
          label: 'Healthcare',
          icon: ['fas', 'hospital'],
          count: '8',
        },
        {
          id: 'retail',
          label: 'Retail',
          icon: ['fas', 'shopping-cart'],
          count: '15',
        },
      ],
    }
  },
  methods: {
    setActiveFilter(filterId: string) {
      this.activeFilter = filterId
    },
    clearFilter() {
      this.activeFilter = 'all'
    },
    getActiveFilterIcon() {
      const filter = this.filters.find((f) => f.id === this.activeFilter)
      return filter ? filter.icon : ['fas', 'th-large']
    },
    getActiveFilterLabel() {
      const filter = this.filters.find((f) => f.id === this.activeFilter)
      return filter ? filter.label : 'All Studies'
    },
  },
})
</script>

<style lang="postcss" scoped>
.filter-section {
  background: #f8fafc;
  padding: 80px 0;
}

.filter-section h2 {
  color: #703a95;
  font-weight: 500;
}

.filter-section h1 {
  font-weight: 500;
  max-width: 600px;
  margin: 0 auto;
}

/* Filter Tabs Container */
.filter-tabs-container {
  @apply flex justify-center mb-8;
  overflow-x: auto;
  padding: 0 1rem;
}

.filter-tabs {
  @apply flex flex-wrap gap-3;
  justify-content: center;
  min-width: max-content;
}

.filter-tab {
  @apply px-6 py-3 rounded-full font-medium text-sm transition-all duration-300 flex items-center whitespace-nowrap;
  background: white;
  border: 2px solid #e5e7eb;
  color: #6b7280;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.filter-tab:hover {
  border-color: #703a95;
  color: #703a95;
  transform: translateY(-2px);
  background: rgba(112, 58, 149, 0.05);
}

.filter-tab.active {
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
  border-color: #703a95;
  color: white;
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(112, 58, 149, 0.3);
}

.filter-count {
  @apply ml-2 px-2 py-1 rounded-full text-xs font-bold;
  background: rgba(255, 255, 255, 0.2);
  color: inherit;
}

.filter-tab:not(.active) .filter-count {
  background: #f3f4f6 !important;
  color: #374151 !important;
}

.filter-tab.active .filter-count {
  background: rgba(255, 255, 255, 0.3) !important;
  color: white !important;
}

/* Search Container */
.search-container {
  @apply flex justify-center mb-6;
}

.search-bar {
  @apply relative flex items-center max-w-2xl w-full;
}

.search-icon {
  @apply absolute left-4 text-gray-400 z-10;
}

.search-input {
  @apply w-full pl-12 pr-16 py-4 rounded-full border-2 border-gray-200 text-gray-700 placeholder-gray-400;
  background: white;
  font-size: 1rem;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
  transition: all 0.3s ease;
}

.search-input:focus {
  outline: none;
  border-color: #703a95;
  box-shadow: 0 0 0 3px rgba(112, 58, 149, 0.1);
}

.search-button {
  @apply absolute right-2 p-3 rounded-full text-white transition-all duration-300;
  background: linear-gradient(to right, #703a95, #5b2d75) !important;
}

.search-button:hover {
  background: rgba(112, 58, 149, 0.8) !important;
  transform: scale(1.05);
}

/* Active Filters */
.active-filters {
  @apply flex items-center justify-center gap-3 flex-wrap;
}

.active-filter-label {
  @apply text-sm font-medium text-gray-600;
}

.active-filter-tag {
  @apply flex items-center px-4 py-2 rounded-full bg-white border-2 border-purple-200 text-purple-700 font-medium text-sm;
  box-shadow: 0 2px 4px rgba(112, 58, 149, 0.1);
}

.clear-filter {
  @apply ml-2 p-1 rounded-full text-purple-500 hover:bg-purple-50 transition-all duration-200;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .filter-section {
    padding: 60px 0;
  }

  .filter-section h1 {
    font-size: 2rem;
  }

  .filter-tabs-container {
    padding: 0 0.5rem;
  }

  .filter-tabs {
    @apply gap-2;
  }

  .filter-tab {
    @apply px-4 py-2 text-xs;
  }

  .search-input {
    @apply py-3 text-sm;
  }

  .active-filters {
    @apply flex-col gap-2;
  }
}

@media screen and (max-width: 640px) {
  .filter-tabs {
    @apply flex-col w-full;
  }

  .filter-tab {
    @apply justify-center;
  }

  .search-bar {
    @apply mx-4;
  }
}
</style>