<template>
  <section class="course-categories py-20 bg-white">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="text-center mb-16">
        <h2 class="text-4xl font-bold text-gray-900 mb-4">Explore Our Course Categories</h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Comprehensive training programs designed to enhance your HR expertise across all key areas
        </p>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <!-- Category 1: HR Fundamentals -->
        <div class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col" style="background: linear-gradient(135deg, rgba(59, 130, 246, 0.05), rgba(147, 197, 253, 0.05)) !important;">
          <div class="category-header flex items-center mb-6">
            <div class="w-16 h-16 rounded-full flex items-center justify-center text-white mr-4" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
              <font-awesome-icon :icon="['fas', 'book-open']" class="text-2xl" />
            </div>
            <div>
              <h3 class="text-2xl font-bold text-gray-900">HR Fundamentals</h3>
              <p class="text-blue-600 text-sm font-semibold">12 Courses • Beginner to Intermediate</p>
            </div>
          </div>
          <p class="text-gray-600 leading-relaxed mb-6">
            Master the core principles of human resources management, from basic concepts to advanced strategic planning.
          </p>
          <div class="course-topics mb-6">
            <h4 class="text-sm font-semibold text-gray-900 mb-3">Topics Include:</h4>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">HR Strategy</span>
              <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">Policy Development</span>
              <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">Employee Relations</span>
              <span class="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs">HRIS Systems</span>
            </div>
          </div>
          <button class="btn-category w-full text-center py-3 px-6 rounded-lg font-semibold transition-all mt-auto" style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important; color: white;">
            Explore Fundamentals
          </button>
        </div>

        <!-- Category 2: Compliance & Legal -->
        <div class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col" style="background: linear-gradient(135deg, rgba(16, 185, 129, 0.05), rgba(6, 182, 212, 0.05)) !important;">
          <div class="category-header flex items-center mb-6">
            <div class="w-16 h-16 rounded-full flex items-center justify-center text-white mr-4" style="background: linear-gradient(135deg, #10b981, #059669) !important;">
              <font-awesome-icon :icon="['fas', 'scale-balanced']" class="text-2xl" />
            </div>
            <div>
              <h3 class="text-2xl font-bold text-gray-900">Compliance & Legal</h3>
              <p class="text-green-600 text-sm font-semibold">8 Courses • Intermediate to Advanced</p>
            </div>
          </div>
          <p class="text-gray-600 leading-relaxed mb-6">
            Navigate complex legal requirements and ensure your organization stays compliant with UAE labor laws and international standards.
          </p>
          <div class="course-topics mb-6">
            <h4 class="text-sm font-semibold text-gray-900 mb-3">Topics Include:</h4>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">UAE Labor Law</span>
              <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">Employment Contracts</span>
              <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">Visa Processing</span>
              <span class="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs">WPS Compliance</span>
            </div>
          </div>
          <button class="btn-category w-full text-center py-3 px-6 rounded-lg font-semibold transition-all mt-auto" style="background: linear-gradient(135deg, #10b981, #059669) !important; color: white;">
            Explore Compliance
          </button>
        </div>

        <!-- Category 3: Employee Management -->
        <div class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col" style="background: linear-gradient(135deg, rgba(139, 92, 246, 0.05), rgba(124, 58, 237, 0.05)) !important;">
          <div class="category-header flex items-center mb-6">
            <div class="w-16 h-16 rounded-full flex items-center justify-center text-white mr-4" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
              <font-awesome-icon :icon="['fas', 'users-gear']" class="text-2xl" />
            </div>
            <div>
              <h3 class="text-2xl font-bold text-gray-900">Employee Management</h3>
              <p class="text-purple-600 text-sm font-semibold">15 Courses • All Levels</p>
            </div>
          </div>
          <p class="text-gray-600 leading-relaxed mb-6">
            Develop comprehensive skills in managing employee lifecycle, from recruitment to retirement, with focus on engagement and performance.
          </p>
          <div class="course-topics mb-6">
            <h4 class="text-sm font-semibold text-gray-900 mb-3">Topics Include:</h4>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">Recruitment</span>
              <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">Performance Management</span>
              <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">Employee Engagement</span>
              <span class="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs">Talent Development</span>
            </div>
          </div>
          <button class="btn-category w-full text-center py-3 px-6 rounded-lg font-semibold transition-all mt-auto" style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important; color: white;">
            Explore Management
          </button>
        </div>

        <!-- Category 4: Analytics & Reporting -->
        <div class="category-card group bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col" style="background: linear-gradient(135deg, rgba(245, 158, 11, 0.05), rgba(217, 119, 6, 0.05)) !important;">
          <div class="category-header flex items-center mb-6">
            <div class="w-16 h-16 rounded-full flex items-center justify-center text-white mr-4" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
              <font-awesome-icon :icon="['fas', 'chart-bar']" class="text-2xl" />
            </div>
            <div>
              <h3 class="text-2xl font-bold text-gray-900">Analytics & Reporting</h3>
              <p class="text-orange-600 text-sm font-semibold">10 Courses • Intermediate to Advanced</p>
            </div>
          </div>
          <p class="text-gray-600 leading-relaxed mb-6">
            Transform HR data into actionable insights with advanced analytics, reporting techniques, and data-driven decision making.
          </p>
          <div class="course-topics mb-6">
            <h4 class="text-sm font-semibold text-gray-900 mb-3">Topics Include:</h4>
            <div class="flex flex-wrap gap-2">
              <span class="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">HR Metrics</span>
              <span class="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">Data Visualization</span>
              <span class="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">Predictive Analytics</span>
              <span class="px-3 py-1 bg-orange-100 text-orange-700 rounded-full text-xs">Dashboard Creation</span>
            </div>
          </div>
          <button class="btn-category w-full text-center py-3 px-6 rounded-lg font-semibold transition-all mt-auto" style="background: linear-gradient(135deg, #f59e0b, #d97706) !important; color: white;">
            Explore Analytics
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'AcademyCategories'
})
</script>

<style lang="postcss" scoped>
/* Category Cards */
.category-card:hover {
  transform: translateY(-5px);
}

.btn-category:hover {
  transform: scale(1.02);
}

/* Mobile Responsiveness */
@media screen and (max-width: 768px) {
  .category-header {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .category-header .w-16 {
    margin-right: 0;
    margin-bottom: 1rem;
  }

  .category-card:hover {
    transform: translateY(-2px);
  }
}
</style>