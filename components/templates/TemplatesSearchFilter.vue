<template>
  <div class="search-filter-section py-12 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <div class="max-w-4xl mx-auto">
        <div class="search-filter-container">
          <div class="search-input-wrapper">
            <font-awesome-icon :icon="['fas', 'searchengin']" class="search-icon" />
            <input
              type="text"
              placeholder="Search templates by name, category, or keyword..."
              class="search-input"
              v-model="searchQuery"
              @input="handleSearch"
            />
          </div>
          
          <div class="filter-controls">
            <div class="filter-group">
              <select class="filter-select" v-model="selectedCategory" @change="handleFilter">
                <option value="">All Categories</option>
                <option value="recruitment">Recruitment & Hiring</option>
                <option value="management">Employee Management</option>
                <option value="payroll">Payroll & Benefits</option>
                <option value="compliance">Compliance & Legal</option>
              </select>
            </div>
            
            <div class="filter-group">
              <select class="filter-select" v-model="selectedFormat" @change="handleFilter">
                <option value="">All Formats</option>
                <option value="pdf">PDF</option>
                <option value="doc">DOC</option>
                <option value="xls">XLS</option>
              </select>
            </div>
            
            <div class="filter-group">
              <select class="filter-select" v-model="sortBy" @change="handleSort">
                <option value="popular">Most Popular</option>
                <option value="recent">Recently Added</option>
                <option value="alphabetical">A-Z</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'TemplatesSearchFilter',
  data() {
    return {
      searchQuery: '',
      selectedCategory: '',
      selectedFormat: '',
      sortBy: 'popular'
    }
  },
  methods: {
    handleSearch() {
      this.$emit('searchengin', this.searchQuery)
    },
    
    handleFilter() {
      this.$emit('filter', {
        category: this.selectedCategory,
        format: this.selectedFormat
      })
    },
    
    handleSort() {
      this.$emit('sort', this.sortBy)
    }
  }
})
</script>

<style lang="postcss" scoped>
/* Search Filter Section */
.search-filter-section {
  border-bottom: 1px solid rgba(139, 92, 246, 0.1);
}

.search-filter-container {
  @apply bg-white rounded-2xl shadow-lg border border-gray-200 p-6;
  @apply flex flex-col lg:flex-row items-center gap-6;
}

.search-input-wrapper {
  @apply relative flex-1 w-full lg:w-auto;
}

.search-icon {
  @apply absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400;
}

.search-input {
  @apply w-full pl-12 pr-4 py-3 border border-gray-300 rounded-xl;
  @apply focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent;
  @apply text-gray-700 placeholder-gray-500;
}

.filter-controls {
  @apply flex items-center gap-4 w-full lg:w-auto;
}

.filter-group {
  @apply flex-1 lg:flex-none;
}

.filter-select {
  @apply px-4 py-3 border border-gray-300 rounded-xl;
  @apply focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent;
  @apply text-gray-700 bg-white;
  min-width: 10rem;
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .search-filter-container {
    @apply flex-col;
  }
  
  .filter-controls {
    @apply w-full;
  }
  
  .filter-select {
    @apply w-full;
  }
}
</style>