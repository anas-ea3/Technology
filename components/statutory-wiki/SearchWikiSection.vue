<template>
  <section class="search-section py-20 lg:py-32">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div
          class="inline-flex items-center px-4 py-2 rounded-full bg-purple-100 text-purple-600 text-sm font-medium mb-6"
        >
          <font-awesome-icon :icon="['fas', 'searchengin']" class="mr-2" />
          Advanced Search
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
          Find the
          <span
            class="relative inline-block"
            style="
              background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
            "
          >
            Right Information
          </span>
          Fast
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Use our intelligent search system to quickly locate specific legal
          information, statutory requirements, and compliance guidelines
          relevant to your needs.
        </p>
      </div>

      <!-- Advanced Search Interface -->
      <div class="max-w-4xl mx-auto">
        <!-- Main Search Bar -->
        <div class="search-main-container mb-8">
          <div class="relative">
            <input
              v-model="searchQuery"
              type="text"
              placeholder="Search laws, regulations, forms, policies..."
              class="search-main-input w-full px-6 py-6 pr-32 rounded-2xl bg-white border-2 border-gray-200 text-gray-900 placeholder-gray-500 focus:outline-none focus:border-purple-500 focus:ring-4 focus:ring-purple-500/20 transition-all duration-300 text-lg"
            />
            <div
              class="absolute right-3 top-1/2 transform -translate-y-1/2 flex items-center space-x-2"
            >
              <button class="search-voice-btn" title="Voice Search">
                <font-awesome-icon :icon="['fas', 'microphone']" />
              </button>
              <button class="search-main-btn">
                <font-awesome-icon :icon="['fas', 'searchengin']" class="mr-2" />
                Search
              </button>
            </div>
          </div>
        </div>

        <!-- Search Filters -->
        <div class="search-filters-container mb-12">
          <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <!-- Category Filter -->
            <div class="filter-group">
              <label class="filter-label">Category</label>
              <div class="relative">
                <select v-model="selectedCategory" class="filter-select">
                  <option value="">All Categories</option>
                  <option value="labor-laws">Labor Laws</option>
                  <option value="tax-regulations">Tax Regulations</option>
                  <option value="employment-acts">Employment Acts</option>
                  <option value="compliance">Compliance</option>
                  <option value="hr-policies">HR Policies</option>
                  <option value="statutory-forms">Statutory Forms</option>
                  <option value="legal-updates">Legal Updates</option>
                  <option value="industry-specific">Industry Specific</option>
                </select>
                <font-awesome-icon
                  :icon="['fas', 'chevron-down']"
                  class="filter-icon"
                />
              </div>
            </div>

            <!-- Date Filter -->
            <div class="filter-group">
              <label class="filter-label">Date Range</label>
              <div class="relative">
                <select v-model="selectedDateRange" class="filter-select">
                  <option value="">Any Time</option>
                  <option value="today">Today</option>
                  <option value="week">Past Week</option>
                  <option value="month">Past Month</option>
                  <option value="quarter">Past Quarter</option>
                  <option value="year">Past Year</option>
                </select>
                <font-awesome-icon
                  :icon="['fas', 'chevron-down']"
                  class="filter-icon"
                />
              </div>
            </div>

            <!-- Content Type Filter -->
            <div class="filter-group">
              <label class="filter-label">Content Type</label>
              <div class="relative">
                <select v-model="selectedContentType" class="filter-select">
                  <option value="">All Types</option>
                  <option value="articles">Articles</option>
                  <option value="guides">Guides</option>
                  <option value="forms">Forms</option>
                  <option value="templates">Templates</option>
                  <option value="checklists">Checklists</option>
                  <option value="updates">Updates</option>
                </select>
                <font-awesome-icon
                  :icon="['fas', 'chevron-down']"
                  class="filter-icon"
                />
              </div>
            </div>
          </div>

          <!-- Advanced Filters Toggle -->
          <div class="mt-6 text-center">
            <button
              @click="showAdvancedFilters = !showAdvancedFilters"
              class="advanced-filters-toggle"
            >
              <font-awesome-icon
                :icon="[
                  'fas',
                  showAdvancedFilters ? 'chevron-up' : 'chevron-down',
                ]"
                class="mr-2"
              />
              {{ showAdvancedFilters ? 'Hide' : 'Show' }} Advanced Filters
            </button>
          </div>

          <!-- Advanced Filters Panel -->
          <div v-show="showAdvancedFilters" class="advanced-filters-panel mt-6">
            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <!-- Jurisdiction -->
              <div class="filter-group">
                <label class="filter-label">Jurisdiction</label>
                <div class="relative">
                  <select v-model="selectedJurisdiction" class="filter-select">
                    <option value="">All Jurisdictions</option>
                    <option value="uae-federal">UAE Federal</option>
                    <option value="dubai">Dubai</option>
                    <option value="abu-dhabi">Abu Dhabi</option>
                    <option value="sharjah">Sharjah</option>
                    <option value="other-emirates">Other Emirates</option>
                  </select>
                  <font-awesome-icon
                    :icon="['fas', 'chevron-down']"
                    class="filter-icon"
                  />
                </div>
              </div>

              <!-- Industry -->
              <div class="filter-group">
                <label class="filter-label">Industry</label>
                <div class="relative">
                  <select v-model="selectedIndustry" class="filter-select">
                    <option value="">All Industries</option>
                    <option value="banking">Banking & Finance</option>
                    <option value="healthcare">Healthcare</option>
                    <option value="construction">Construction</option>
                    <option value="retail">Retail</option>
                    <option value="manufacturing">Manufacturing</option>
                    <option value="technology">Technology</option>
                  </select>
                  <font-awesome-icon
                    :icon="['fas', 'chevron-down']"
                    class="filter-icon"
                  />
                </div>
              </div>

              <!-- Company Size -->
              <div class="filter-group">
                <label class="filter-label">Company Size</label>
                <div class="relative">
                  <select v-model="selectedCompanySize" class="filter-select">
                    <option value="">Any Size</option>
                    <option value="startup">Startup (1-10)</option>
                    <option value="small">Small (11-50)</option>
                    <option value="medium">Medium (51-200)</option>
                    <option value="large">Large (201-1000)</option>
                    <option value="enterprise">Enterprise (1000+)</option>
                  </select>
                  <font-awesome-icon
                    :icon="['fas', 'chevron-down']"
                    class="filter-icon"
                  />
                </div>
              </div>

              <!-- Language -->
              <div class="filter-group">
                <label class="filter-label">Language</label>
                <div class="relative">
                  <select v-model="selectedLanguage" class="filter-select">
                    <option value="">All Languages</option>
                    <option value="english">English</option>
                    <option value="arabic">Arabic</option>
                    <option value="hindi">Hindi</option>
                    <option value="urdu">Urdu</option>
                  </select>
                  <font-awesome-icon
                    :icon="['fas', 'chevron-down']"
                    class="filter-icon"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Search Suggestions -->
        <div class="search-suggestions mb-12">
          <h3 class="text-lg font-semibold text-gray-900 mb-4">
            Popular Searches
          </h3>
          <div class="flex flex-wrap gap-3">
            <button
              v-for="suggestion in popularSearches"
              :key="suggestion"
              @click="searchQuery = suggestion"
              class="suggestion-tag"
            >
              {{ suggestion }}
            </button>
          </div>
        </div>

        <!-- Recent Searches -->
        <div class="recent-searches mb-12">
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <!-- Recent Searches -->
            <div>
              <h3
                class="text-lg font-semibold text-gray-900 mb-4 flex items-center"
              >
                <font-awesome-icon
                  :icon="['fas', 'history']"
                  class="mr-2 text-gray-500"
                />
                Recent Searches
              </h3>
              <div class="space-y-3">
                <div
                  v-for="search in recentSearches"
                  :key="search.id"
                  class="recent-search-item"
                >
                  <div class="flex items-center justify-between">
                    <button
                      @click="searchQuery = search.query"
                      class="flex-1 text-left text-gray-700 hover:text-purple-600 transition-colors duration-200"
                    >
                      {{ search.query }}
                    </button>
                    <span class="text-xs text-gray-500">{{ search.time }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Trending Topics -->
            <div>
              <h3
                class="text-lg font-semibold text-gray-900 mb-4 flex items-center"
              >
                <font-awesome-icon
                  :icon="['fas', 'trending-up']"
                  class="mr-2 text-gray-500"
                />
                Trending Topics
              </h3>
              <div class="space-y-3">
                <div
                  v-for="topic in trendingTopics"
                  :key="topic.id"
                  class="trending-topic-item"
                >
                  <div class="flex items-center justify-between">
                    <button
                      @click="searchQuery = topic.topic"
                      class="flex-1 text-left text-gray-700 hover:text-purple-600 transition-colors duration-200"
                    >
                      {{ topic.topic }}
                    </button>
                    <div class="flex items-center">
                      <span class="text-xs text-green-600 font-medium">{{
                        topic.trend
                      }}</span>
                      <font-awesome-icon
                        :icon="['fas', 'arrow-up']"
                        class="ml-1 text-xs text-green-600"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Search Tips -->
        <div class="search-tips">
          <div
            class="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
            style="
              background: linear-gradient(
                135deg,
                #f8fafc 0%,
                #ffffff 100%
              ) !important;
            "
          >
            <h3 class="text-xl font-bold text-gray-900 mb-6 flex items-center">
              <font-awesome-icon
                :icon="['fas', 'lightbulb']"
                class="mr-3 text-yellow-500"
              />
              Search Tips & Tricks
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="search-tip">
                <h4 class="font-semibold text-gray-900 mb-2">
                  Use Quotes for Exact Phrases
                </h4>
                <p class="text-gray-600 text-sm mb-2">
                  Search for "minimum wage UAE" to find exact matches.
                </p>
                <code class="text-xs bg-gray-100 px-2 py-1 rounded"
                  >"minimum wage UAE"</code
                >
              </div>
              <div class="search-tip">
                <h4 class="font-semibold text-gray-900 mb-2">
                  Use AND/OR Operators
                </h4>
                <p class="text-gray-600 text-sm mb-2">
                  Combine terms with AND or OR for broader results.
                </p>
                <code class="text-xs bg-gray-100 px-2 py-1 rounded"
                  >gratuity AND calculation</code
                >
              </div>
              <div class="search-tip">
                <h4 class="font-semibold text-gray-900 mb-2">
                  Exclude Terms with Minus
                </h4>
                <p class="text-gray-600 text-sm mb-2">
                  Use minus sign to exclude unwanted terms.
                </p>
                <code class="text-xs bg-gray-100 px-2 py-1 rounded"
                  >labor law -construction</code
                >
              </div>
              <div class="search-tip">
                <h4 class="font-semibold text-gray-900 mb-2">Use Wildcards</h4>
                <p class="text-gray-600 text-sm mb-2">
                  Use * for unknown or variable words.
                </p>
                <code class="text-xs bg-gray-100 px-2 py-1 rounded"
                  >employ* rights</code
                >
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

interface SearchData {
  searchQuery: string
  selectedCategory: string
  selectedDateRange: string
  selectedContentType: string
  selectedJurisdiction: string
  selectedIndustry: string
  selectedCompanySize: string
  selectedLanguage: string
  showAdvancedFilters: boolean
  popularSearches: string[]
  recentSearches: Array<{ id: number; query: string; time: string }>
  trendingTopics: Array<{ id: number; topic: string; trend: string }>
}

export default Vue.extend({
  name: 'SearchWikiSection',
  data(): SearchData {
    return {
      searchQuery: '',
      selectedCategory: '',
      selectedDateRange: '',
      selectedContentType: '',
      selectedJurisdiction: '',
      selectedIndustry: '',
      selectedCompanySize: '',
      selectedLanguage: '',
      showAdvancedFilters: false,
      popularSearches: [
        'UAE Labor Law',
        'Minimum Wage Calculation',
        'Gratuity Formula',
        'VAT Registration',
        'Employment Visa',
        'Maternity Leave',
        'End of Service Benefits',
        'WPS Compliance',
      ],
      recentSearches: [
        {
          id: 1,
          query: 'UAE employment contract requirements',
          time: '2 hours ago',
        },
        { id: 2, query: 'Overtime calculation formula', time: '1 day ago' },
        { id: 3, query: 'VAT return filing deadline', time: '2 days ago' },
        { id: 4, query: 'Professional tax rates Dubai', time: '3 days ago' },
        { id: 5, query: 'Annual leave entitlement', time: '1 week ago' },
      ],
      trendingTopics: [
        { id: 1, topic: 'New VAT Amendments 2024', trend: '+25%' },
        { id: 2, topic: 'Remote Work Policies', trend: '+18%' },
        { id: 3, topic: 'Golden Visa Requirements', trend: '+15%' },
        { id: 4, topic: 'Corporate Tax Implementation', trend: '+12%' },
        { id: 5, topic: 'Emiratization Requirements', trend: '+10%' },
      ],
    }
  },
})
</script>

<style lang="postcss" scoped>
.search-section {
  position: relative;
  background: linear-gradient(
    135deg,
    #f8fafc 0%,
    #ffffff 50%,
    #f1f5f9 100%
  ) !important;
}

/* Main Search Input */
.search-main-input {
  font-size: 1.125rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
}

.search-main-input:focus {
  box-shadow: 0 8px 30px rgba(139, 92, 246, 0.2);
}

.search-voice-btn {
  @apply w-10 h-10 rounded-full flex items-center justify-center text-gray-500 hover:text-purple-600 hover:bg-purple-50 transition-all duration-200;
}

.search-main-btn {
  @apply px-6 py-3 rounded-xl font-semibold text-white transition-all duration-300 hover:scale-105;
  background: linear-gradient(135deg, #8b5cf6, #ec4899) !important;
}

.search-main-btn:hover {
  background: linear-gradient(135deg, #7c3aed, #db2777) !important;
  box-shadow: 0 8px 25px rgba(139, 92, 246, 0.4);
}

/* Filter Styles */
.filter-group {
  @apply flex flex-col;
}

.filter-label {
  @apply text-sm font-medium text-gray-700 mb-2;
}

.filter-select {
  @apply w-full px-4 py-3 rounded-xl bg-white border border-gray-200 text-gray-900 focus:outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 transition-all duration-300 appearance-none;
  background-position: right 1rem center;
  background-repeat: no-repeat;
}

.filter-icon {
  @apply absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none;
}

.advanced-filters-toggle {
  @apply px-4 py-2 text-purple-600 hover:text-purple-700 font-medium transition-colors duration-200 flex items-center;
}

.advanced-filters-panel {
  @apply bg-white rounded-xl p-6 border border-gray-200 shadow-sm;
}

/* Search Suggestions */
.suggestion-tag {
  @apply px-4 py-2 rounded-full text-sm font-medium transition-all duration-300;
  background: linear-gradient(135deg, #e0e7ff, #f3e8ff) !important;
  color: #6366f1 !important;
}

.suggestion-tag:hover {
  background: linear-gradient(135deg, #c7d2fe, #e9d5ff) !important;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
}

/* Recent Searches & Trending */
.recent-search-item,
.trending-topic-item {
  @apply p-3 rounded-lg bg-white border border-gray-100 hover:border-purple-200 transition-all duration-200;
}

.recent-search-item:hover,
.trending-topic-item:hover {
  background: rgba(245, 239, 255, 0.5) !important;
}

/* Search Tips */
.search-tip {
  @apply p-4 rounded-lg;
  background: linear-gradient(135deg, #fafafa, #ffffff) !important;
  border: 1px solid rgba(229, 231, 235, 0.5);
}

/* Animation */
.filter-group,
.search-tip {
  opacity: 0;
  transform: translateY(20px);
  animation: fadeInUp 0.6s ease-out forwards;
}

.filter-group:nth-child(1) {
  animation-delay: 0.1s;
}
.filter-group:nth-child(2) {
  animation-delay: 0.2s;
}
.filter-group:nth-child(3) {
  animation-delay: 0.3s;
}
.filter-group:nth-child(4) {
  animation-delay: 0.4s;
}

.search-tip:nth-child(1) {
  animation-delay: 0.1s;
}
.search-tip:nth-child(2) {
  animation-delay: 0.2s;
}
.search-tip:nth-child(3) {
  animation-delay: 0.3s;
}
.search-tip:nth-child(4) {
  animation-delay: 0.4s;
}

@keyframes fadeInUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive Design */
@media screen and (max-width: 768px) {
  .search-main-input {
    @apply px-4 py-4 pr-20 text-base;
  }

  .search-main-btn {
    @apply px-4 py-2 text-sm;
  }

  .filter-select {
    @apply px-3 py-2 text-sm;
  }

  .suggestion-tag {
    @apply px-3 py-1 text-xs;
  }
}
</style>
