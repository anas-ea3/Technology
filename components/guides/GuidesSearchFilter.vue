<template>
  <div class="py-16 bg-gray-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-12">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">
          Find Exactly What You Need
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Use our advanced search and filters to quickly locate the perfect
          guide for your situation
        </p>
      </div>

      <!-- Search and Filter Bar -->
      <div
        class="search-filter-container bg-white rounded-2xl p-8 shadow-lg mb-12"
      >
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <!-- Search Input -->
          <div class="lg:col-span-2">
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Search Guides
            </label>
            <div class="relative">
              <input
                v-model="searchQuery"
                type="text"
                placeholder="Search by title, topic, or keyword..."
                class="search-input w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                @input="performSearch"
              />
              <div
                class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"
              >
                <font-awesome-icon
                  :icon="['fas', 'search']"
                  class="text-gray-400"
                />
              </div>
              <div
                v-if="searchQuery"
                class="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <button
                  @click="clearSearch"
                  class="text-gray-400 hover:text-gray-600"
                >
                  <font-awesome-icon :icon="['fas', 'times']" />
                </button>
              </div>
            </div>
          </div>

          <!-- Category Filter -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <div class="relative">
              <select
                v-model="selectedCategory"
                class="filter-select w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                @change="applyFilters"
              >
                <option value="">All Categories</option>
                <option value="recruitment">Recruitment</option>
                <option value="employee-management">Employee Management</option>
                <option value="payroll">Payroll</option>
                <option value="performance">Performance</option>
                <option value="compliance">Compliance</option>
              </select>
              <div
                class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
              >
                <font-awesome-icon
                  :icon="['fas', 'chevron-down']"
                  class="text-gray-400"
                />
              </div>
            </div>
          </div>

          <!-- Difficulty Filter -->
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">
              Difficulty
            </label>
            <div class="relative">
              <select
                v-model="selectedDifficulty"
                class="filter-select w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300"
                @change="applyFilters"
              >
                <option value="">All Levels</option>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
              </select>
              <div
                class="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none"
              >
                <font-awesome-icon
                  :icon="['fas', 'chevron-down']"
                  class="text-gray-400"
                />
              </div>
            </div>
          </div>
        </div>

        <!-- Advanced Filters Toggle -->
        <div class="mt-6 pt-6 border-t border-gray-200">
          <button
            @click="showAdvancedFilters = !showAdvancedFilters"
            class="flex items-center text-blue-600 hover:text-blue-700 font-medium transition-colors duration-300"
          >
            <font-awesome-icon :icon="['fas', 'sliders-h']" class="mr-2" />
            Advanced Filters
            <font-awesome-icon
              :icon="['fas', 'chevron-down']"
              :class="[
                'ml-2 transition-transform duration-300',
                showAdvancedFilters ? 'rotate-180' : '',
              ]"
            />
          </button>

          <!-- Advanced Filters Panel -->
          <div
            v-if="showAdvancedFilters"
            class="advanced-filters mt-6 grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <!-- Reading Time Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Reading Time
              </label>
              <div class="space-y-2">
                <label class="flex items-center">
                  <input
                    v-model="readingTimeFilters"
                    type="checkbox"
                    value="quick"
                    class="filter-checkbox"
                    @change="applyFilters"
                  />
                  <span class="ml-2 text-sm text-gray-600"
                    >Quick Read (< 10 min)</span
                  >
                </label>
                <label class="flex items-center">
                  <input
                    v-model="readingTimeFilters"
                    type="checkbox"
                    value="medium"
                    class="filter-checkbox"
                    @change="applyFilters"
                  />
                  <span class="ml-2 text-sm text-gray-600"
                    >Medium (10-20 min)</span
                  >
                </label>
                <label class="flex items-center">
                  <input
                    v-model="readingTimeFilters"
                    type="checkbox"
                    value="long"
                    class="filter-checkbox"
                    @change="applyFilters"
                  />
                  <span class="ml-2 text-sm text-gray-600"
                    >In-depth (> 20 min)</span
                  >
                </label>
              </div>
            </div>

            <!-- Rating Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Minimum Rating
              </label>
              <div class="rating-filter flex items-center space-x-2">
                <button
                  v-for="star in 5"
                  :key="star"
                  @click="setMinimumRating(star)"
                  :class="[
                    'star-button text-2xl transition-colors duration-200',
                    star <= minimumRating ? 'text-yellow-400' : 'text-gray-300',
                  ]"
                >
                  <font-awesome-icon :icon="['fas', 'star']" />
                </button>
                <span class="text-sm text-gray-600 ml-2"
                  >{{ minimumRating }} stars & up</span
                >
              </div>
            </div>

            <!-- Recently Updated Filter -->
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-2">
                Recently Updated
              </label>
              <label class="flex items-center">
                <input
                  v-model="showRecentOnly"
                  type="checkbox"
                  class="filter-checkbox"
                  @change="applyFilters"
                />
                <span class="ml-2 text-sm text-gray-600"
                  >Show only guides updated in the last 7 days</span
                >
              </label>
            </div>
          </div>
        </div>

        <!-- Active Filters Display -->
        <div
          v-if="hasActiveFilters"
          class="active-filters mt-6 pt-6 border-t border-gray-200"
        >
          <div class="flex items-center justify-between">
            <div class="flex items-center flex-wrap gap-2">
              <span class="text-sm font-medium text-gray-700 mr-2"
                >Active Filters:</span
              >
              <span v-if="selectedCategory" class="filter-tag">
                Category: {{ getCategoryName(selectedCategory) }}
                <button
                  @click="
                    selectedCategory = ''
                    applyFilters()
                  "
                  class="ml-1 text-red-500"
                >
                  <font-awesome-icon :icon="['fas', 'times']" />
                </button>
              </span>
              <span v-if="selectedDifficulty" class="filter-tag">
                Difficulty: {{ selectedDifficulty }}
                <button
                  @click="
                    selectedDifficulty = ''
                    applyFilters()
                  "
                  class="ml-1 text-red-500"
                >
                  <font-awesome-icon :icon="['fas', 'times']" />
                </button>
              </span>
              <span v-if="minimumRating > 1" class="filter-tag">
                {{ minimumRating }}+ Stars
                <button
                  @click="
                    minimumRating = 1
                    applyFilters()
                  "
                  class="ml-1 text-red-500"
                >
                  <font-awesome-icon :icon="['fas', 'times']" />
                </button>
              </span>
            </div>
            <button
              @click="clearAllFilters"
              class="text-sm text-red-600 hover:text-red-700 font-medium transition-colors duration-300"
            >
              Clear All Filters
            </button>
          </div>
        </div>
      </div>

      <!-- Search Results -->
      <div class="search-results">
        <div class="flex items-center justify-between mb-8">
          <div class="results-info">
            <h3 class="text-xl font-bold text-gray-900">
              {{ filteredResults.length }} guides found
            </h3>
            <p class="text-gray-600">
              {{
                searchQuery
                  ? `Results for "${searchQuery}"`
                  : 'Showing all guides'
              }}
            </p>
          </div>
          <div class="sort-options">
            <select
              v-model="sortBy"
              class="sort-select px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              @change="sortResults"
            >
              <option value="relevance">Sort by Relevance</option>
              <option value="newest">Newest First</option>
              <option value="rating">Highest Rated</option>
              <option value="popular">Most Popular</option>
            </select>
          </div>
        </div>

        <!-- Results Grid -->
        <div
          v-if="filteredResults.length > 0"
          class="results-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <div
            v-for="guide in paginatedResults"
            :key="guide.id"
            class="result-card group bg-white rounded-xl p-6 border border-gray-200 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex flex-col"
          >
            <div class="result-header mb-4">
              <div class="flex items-center justify-between mb-2">
                <span
                  class="category-badge"
                  :style="`background: ${getCategoryGradient(
                    guide.category
                  )} !important;`"
                >
                  {{ getCategoryName(guide.category) }}
                </span>
                <span class="reading-time text-sm text-gray-500">
                  <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                  {{ guide.readTime }}
                </span>
              </div>
              <h4
                class="result-title text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors"
              >
                {{ guide.title }}
              </h4>
              <p class="result-description text-gray-600 text-sm">
                {{ guide.description }}
              </p>
            </div>

            <div class="result-footer mt-auto">
              <div class="result-meta flex items-center justify-between mb-4">
                <div class="rating flex items-center">
                  <div class="flex text-yellow-400 mr-2">
                    <font-awesome-icon
                      v-for="star in 5"
                      :key="star"
                      :icon="['fas', 'star']"
                      :class="
                        star <= guide.rating
                          ? 'text-yellow-400'
                          : 'text-gray-300'
                      "
                      class="text-xs"
                    />
                  </div>
                  <span class="text-sm text-gray-600"
                    >({{ guide.reviews }})</span
                  >
                </div>
                <span
                  class="difficulty-badge"
                  :class="getDifficultyClass(guide.difficulty)"
                >
                  {{ guide.difficulty }}
                </span>
              </div>
              <button
                class="result-button w-full py-2 px-4 rounded-lg font-medium transition-all duration-300"
                style="
                  background: linear-gradient(
                    135deg,
                    #667eea 0%,
                    #764ba2 100%
                  ) !important;
                  color: white;
                "
              >
                Read Guide
                <font-awesome-icon
                  :icon="['fas', 'arrow-right']"
                  class="ml-2"
                />
              </button>
            </div>
          </div>
        </div>

        <!-- No Results -->
        <div v-else class="no-results text-center py-12">
          <div class="no-results-icon mb-4">
            <font-awesome-icon
              :icon="['fas', 'search']"
              class="text-6xl text-gray-300"
            />
          </div>
          <h3 class="text-xl font-bold text-gray-900 mb-2">No guides found</h3>
          <p class="text-gray-600 mb-6">
            Try adjusting your search terms or filters to find what you're
            looking for.
          </p>
          <button
            @click="clearAllFilters"
            class="clear-button px-6 py-3 rounded-lg font-semibold transition-all duration-300"
            style="
              background: linear-gradient(
                135deg,
                #667eea 0%,
                #764ba2 100%
              ) !important;
              color: white;
            "
          >
            Clear All Filters
          </button>
        </div>

        <!-- Pagination -->
        <div
          v-if="filteredResults.length > resultsPerPage"
          class="pagination mt-12 flex justify-center"
        >
          <div class="pagination-controls flex items-center space-x-2">
            <button
              @click="currentPage = Math.max(1, currentPage - 1)"
              :disabled="currentPage === 1"
              class="pagination-btn"
              :class="currentPage === 1 ? 'disabled' : ''"
            >
              <font-awesome-icon :icon="['fas', 'chevron-left']" />
            </button>

            <button
              v-for="page in visiblePages"
              :key="page"
              @click="currentPage = page"
              :class="['pagination-btn', currentPage === page ? 'active' : '']"
            >
              {{ page }}
            </button>

            <button
              @click="currentPage = Math.min(totalPages, currentPage + 1)"
              :disabled="currentPage === totalPages"
              class="pagination-btn"
              :class="currentPage === totalPages ? 'disabled' : ''"
            >
              <font-awesome-icon :icon="['fas', 'chevron-right']" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

interface Guide {
  id: number
  title: string
  description: string
  category: string
  difficulty: string
  readTime: string
  rating: number
  reviews: number
  updated: string
}

export default Vue.extend({
  name: 'GuidesSearchFilter',
  data() {
    return {
      searchQuery: '' as string,
      selectedCategory: '' as string,
      selectedDifficulty: '' as string,
      showAdvancedFilters: false as boolean,
      readingTimeFilters: [] as string[],
      minimumRating: 1 as number,
      showRecentOnly: false as boolean,
      sortBy: 'relevance' as string,
      currentPage: 1 as number,
      resultsPerPage: 9 as number,

      // Sample data - in real app this would come from API
      allGuides: [
        {
          id: 1,
          title: 'Complete Employee Onboarding Guide',
          description:
            'Learn how to create a seamless onboarding experience that gets new employees productive quickly',
          category: 'employee-management',
          difficulty: 'Beginner',
          readTime: '15 min',
          rating: 5,
          reviews: 234,
          updated: '2024-01-15',
        },
        {
          id: 2,
          title: 'Performance Management Mastery',
          description:
            'Master the art of performance management with proven strategies for setting goals and conducting reviews',
          category: 'performance',
          difficulty: 'Intermediate',
          readTime: '12 min',
          rating: 4,
          reviews: 189,
          updated: '2024-01-10',
        },
        {
          id: 3,
          title: 'HR Compliance Made Simple',
          description:
            'Navigate complex HR compliance requirements with confidence and practical guidance',
          category: 'compliance',
          difficulty: 'Advanced',
          readTime: '20 min',
          rating: 5,
          reviews: 156,
          updated: '2024-01-12',
        },
      ] as Guide[],
    }
  },
  computed: {
    filteredResults(): Guide[] {
      let results = [...this.allGuides]

      // Apply search filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase()
        results = results.filter(
          (guide) =>
            guide.title.toLowerCase().includes(query) ||
            guide.description.toLowerCase().includes(query)
        )
      }

      // Apply category filter
      if (this.selectedCategory) {
        results = results.filter(
          (guide) => guide.category === this.selectedCategory
        )
      }

      // Apply difficulty filter
      if (this.selectedDifficulty) {
        results = results.filter(
          (guide) => guide.difficulty === this.selectedDifficulty
        )
      }

      // Apply rating filter
      if (this.minimumRating > 1) {
        results = results.filter((guide) => guide.rating >= this.minimumRating)
      }

      return results
    },
    paginatedResults(): Guide[] {
      const start = (this.currentPage - 1) * this.resultsPerPage
      const end = start + this.resultsPerPage
      return this.filteredResults.slice(start, end)
    },
    totalPages(): number {
      return Math.ceil(this.filteredResults.length / this.resultsPerPage)
    },
    visiblePages(): number[] {
      const pages: number[] = []
      const start = Math.max(1, this.currentPage - 2)
      const end = Math.min(this.totalPages, this.currentPage + 2)

      for (let i = start; i <= end; i++) {
        pages.push(i)
      }

      return pages
    },
    hasActiveFilters(): boolean {
      return !!(
        this.selectedCategory ||
        this.selectedDifficulty ||
        this.minimumRating > 1 ||
        this.readingTimeFilters.length > 0 ||
        this.showRecentOnly
      )
    },
  },
  methods: {
    performSearch() {
      this.currentPage = 1
      // In real app, this would trigger API call
    },
    applyFilters() {
      this.currentPage = 1
      // In real app, this would trigger API call
    },
    clearSearch() {
      this.searchQuery = ''
      this.performSearch()
    },
    clearAllFilters() {
      this.searchQuery = ''
      this.selectedCategory = ''
      this.selectedDifficulty = ''
      this.readingTimeFilters = []
      this.minimumRating = 1
      this.showRecentOnly = false
      this.currentPage = 1
    },
    setMinimumRating(rating: number) {
      this.minimumRating = rating
      this.applyFilters()
    },
    sortResults() {
      // In real app, this would trigger API call with sort parameter
    },
    getCategoryName(categoryId: string) {
      const categories: { [key: string]: string } = {
        recruitment: 'Recruitment',
        'employee-management': 'Employee Management',
        payroll: 'Payroll',
        performance: 'Performance',
        compliance: 'Compliance',
      }
      return categories[categoryId] || categoryId
    },
    getCategoryGradient(categoryId: string) {
      const gradients: { [key: string]: string } = {
        recruitment: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'employee-management':
          'linear-gradient(135deg, #10b981 0%, #059669 100%)',
        payroll: 'linear-gradient(135deg, #f59e0b 0%, #d97706 100%)',
        performance: 'linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)',
        compliance: 'linear-gradient(135deg, #ef4444 0%, #dc2626 100%)',
      }
      return (
        gradients[categoryId] ||
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      )
    },
    getDifficultyClass(difficulty: string) {
      switch (difficulty) {
        case 'Beginner':
          return 'difficulty-beginner'
        case 'Intermediate':
          return 'difficulty-intermediate'
        case 'Advanced':
          return 'difficulty-advanced'
        default:
          return 'difficulty-beginner'
      }
    },
  },
})
</script>

<style lang="postcss" scoped>
/* Search Filter Container */
.search-filter-container {
  @apply transition-all duration-300;
}

.search-input {
  @apply transition-all duration-300;
}

.search-input:focus {
  @apply ring-2 ring-blue-500 border-transparent;
}

.filter-select {
  @apply appearance-none transition-all duration-300;
}

.filter-select:focus {
  @apply ring-2 ring-blue-500 border-transparent;
}

.filter-checkbox {
  @apply rounded text-blue-600 focus:ring-blue-500;
}

/* Rating Filter */
.star-button {
  @apply cursor-pointer hover:scale-110 transition-transform;
}

/* Filter Tags */
.filter-tag {
  @apply inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full;
}

/* Category Badge */
.category-badge {
  @apply inline-block px-2 py-1 text-xs font-semibold text-white rounded-full;
}

/* Difficulty Badge */
.difficulty-beginner {
  @apply bg-green-100 text-green-800 px-2 py-1 text-xs rounded-full;
}

.difficulty-intermediate {
  @apply bg-yellow-100 text-yellow-800 px-2 py-1 text-xs rounded-full;
}

.difficulty-advanced {
  @apply bg-red-100 text-red-800 px-2 py-1 text-xs rounded-full;
}

/* Result Cards */
.result-card {
  @apply transition-all duration-300;
}

.result-card:hover {
  transform: translateY(-4px);
}

.result-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
}

/* Pagination */
.pagination-btn {
  @apply px-4 py-2 border border-gray-300 text-gray-700 bg-white hover:bg-gray-50 transition-all duration-300 rounded-lg;
}

.pagination-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
  color: white !important;
  border-color: transparent;
}

.pagination-btn.disabled {
  @apply opacity-50 cursor-not-allowed;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .search-filter-container .grid {
    @apply grid-cols-1 gap-4;
  }

  .results-info {
    @apply mb-4;
  }

  .sort-options {
    @apply w-full;
  }

  .sort-select {
    @apply w-full;
  }

  .pagination-controls {
    @apply flex-wrap justify-center;
  }
}
</style>
