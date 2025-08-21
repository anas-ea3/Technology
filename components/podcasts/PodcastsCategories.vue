<template>
  <section id="podcasts-content" class="py-20 bg-gray-50">
    <div class="container mx-auto px-4 xl:px-6">
      <!-- Section Header -->
      <div class="text-center mb-16">
        <div class="inline-flex items-center justify-center p-2 bg-purple-100 rounded-full mb-4">
          <font-awesome-icon :icon="['fas', 'list']" class="text-purple-600 text-lg" />
        </div>
        <h2 class="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
          Podcast Categories
        </h2>
        <p class="text-xl text-gray-600 max-w-3xl mx-auto">
          Explore our diverse range of HR podcast topics, from compliance and regulations to leadership and innovation strategies.
        </p>
      </div>

      <!-- Categories Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Category 1: UAE Labor Law -->
        <div class="category-card group cursor-pointer transform transition-all duration-300 hover:scale-105">
          <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
            <!-- Category Icon -->
            <div class="flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-300" 
                 style="background: linear-gradient(135deg, #ef4444, #dc2626) !important;">
              <font-awesome-icon 
                :icon="['fas', 'gavel']" 
                class="text-white text-2xl"
              />
            </div>

            <!-- Category Info -->
            <div class="mb-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                UAE Labor Law
              </h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Stay updated with the latest UAE labor regulations, compliance requirements, and legal changes affecting your workforce.
              </p>
              
              <!-- Stats -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>24 episodes</span>
                <span>18 hours</span>
              </div>
            </div>

            <!-- Popular Topics -->
            <div class="space-y-2 mb-6">
              <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Popular Topics</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Visa Regulations
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  End of Service
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Work Permits
                </span>
              </div>
            </div>

            <!-- Browse Button -->
            <div class="flex items-center justify-between mt-auto">
              <button class="inline-flex items-center text-sm font-medium text-purple-600 group-hover:text-purple-700 transition-colors">
                Browse Episodes
                <font-awesome-icon 
                  :icon="['fas', 'arrow-right']" 
                  class="ml-2 text-xs group-hover:translate-x-1 transition-transform"
                />
              </button>
              <div class="flex items-center text-xs text-gray-400">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                45min avg
              </div>
            </div>
          </div>
        </div>

        <!-- Category 2: Leadership & Management -->
        <div class="category-card group cursor-pointer transform transition-all duration-300 hover:scale-105">
          <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
            <!-- Category Icon -->
            <div class="flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-300" 
                 style="background: linear-gradient(135deg, #3b82f6, #1d4ed8) !important;">
              <font-awesome-icon 
                :icon="['fas', 'users-gear']" 
                class="text-white text-2xl"
              />
            </div>

            <!-- Category Info -->
            <div class="mb-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                Leadership & Management
              </h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Expert insights on leading teams, building culture, and driving organizational success in the modern workplace.
              </p>
              
              <!-- Stats -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>31 episodes</span>
                <span>22 hours</span>
              </div>
            </div>

            <!-- Popular Topics -->
            <div class="space-y-2 mb-6">
              <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Popular Topics</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Team Building
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Performance Management
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Remote Leadership
                </span>
              </div>
            </div>

            <!-- Browse Button -->
            <div class="flex items-center justify-between mt-auto">
              <button class="inline-flex items-center text-sm font-medium text-purple-600 group-hover:text-purple-700 transition-colors">
                Browse Episodes
                <font-awesome-icon 
                  :icon="['fas', 'arrow-right']" 
                  class="ml-2 text-xs group-hover:translate-x-1 transition-transform"
                />
              </button>
              <div class="flex items-center text-xs text-gray-400">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                42min avg
              </div>
            </div>
          </div>
        </div>

        <!-- Category 3: Recruitment & Talent -->
        <div class="category-card group cursor-pointer transform transition-all duration-300 hover:scale-105">
          <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
            <!-- Category Icon -->
            <div class="flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-300" 
                 style="background: linear-gradient(135deg, #10b981, #059669) !important;">
              <font-awesome-icon 
                :icon="['fas', 'user-plus']" 
                class="text-white text-2xl"
              />
            </div>

            <!-- Category Info -->
            <div class="mb-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                Recruitment & Talent
              </h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Strategies for attracting top talent, optimizing hiring processes, and building successful recruitment pipelines.
              </p>
              
              <!-- Stats -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>28 episodes</span>
                <span>20 hours</span>
              </div>
            </div>

            <!-- Popular Topics -->
            <div class="space-y-2 mb-6">
              <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Popular Topics</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Talent Acquisition
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Interview Techniques
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Employer Branding
                </span>
              </div>
            </div>

            <!-- Browse Button -->
            <div class="flex items-center justify-between mt-auto">
              <button class="inline-flex items-center text-sm font-medium text-purple-600 group-hover:text-purple-700 transition-colors">
                Browse Episodes
                <font-awesome-icon 
                  :icon="['fas', 'arrow-right']" 
                  class="ml-2 text-xs group-hover:translate-x-1 transition-transform"
                />
              </button>
              <div class="flex items-center text-xs text-gray-400">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                43min avg
              </div>
            </div>
          </div>
        </div>

        <!-- Category 4: Employee Engagement -->
        <div class="category-card group cursor-pointer transform transition-all duration-300 hover:scale-105">
          <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
            <!-- Category Icon -->
            <div class="flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-300" 
                 style="background: linear-gradient(135deg, #ec4899, #be185d) !important;">
              <font-awesome-icon 
                :icon="['fas', 'heart']" 
                class="text-white text-2xl"
              />
            </div>

            <!-- Category Info -->
            <div class="mb-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                Employee Engagement
              </h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Discover proven methods to boost employee satisfaction, retention, and create a thriving workplace culture.
              </p>
              
              <!-- Stats -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>19 episodes</span>
                <span>14 hours</span>
              </div>
            </div>

            <!-- Popular Topics -->
            <div class="space-y-2 mb-6">
              <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Popular Topics</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Work-Life Balance
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Recognition Programs
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-800">
                  Career Development
                </span>
              </div>
            </div>

            <!-- Browse Button -->
            <div class="flex items-center justify-between mt-auto">
              <button class="inline-flex items-center text-sm font-medium text-purple-600 group-hover:text-purple-700 transition-colors">
                Browse Episodes
                <font-awesome-icon 
                  :icon="['fas', 'arrow-right']" 
                  class="ml-2 text-xs group-hover:translate-x-1 transition-transform"
                />
              </button>
              <div class="flex items-center text-xs text-gray-400">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                44min avg
              </div>
            </div>
          </div>
        </div>

        <!-- Category 5: HR Technology -->
        <div class="category-card group cursor-pointer transform transition-all duration-300 hover:scale-105">
          <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
            <!-- Category Icon -->
            <div class="flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-300" 
                 style="background: linear-gradient(135deg, #8b5cf6, #7c3aed) !important;">
              <font-awesome-icon 
                :icon="['fas', 'laptop-code']" 
                class="text-white text-2xl"
              />
            </div>

            <!-- Category Info -->
            <div class="mb-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                HR Technology
              </h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Explore the latest HR tech trends, digital transformation strategies, and innovative workforce solutions.
              </p>
              
              <!-- Stats -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>22 episodes</span>
                <span>16 hours</span>
              </div>
            </div>

            <!-- Popular Topics -->
            <div class="space-y-2 mb-6">
              <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Popular Topics</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  HRMS Implementation
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  AI in HR
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Digital Workflows
                </span>
              </div>
            </div>

            <!-- Browse Button -->
            <div class="flex items-center justify-between mt-auto">
              <button class="inline-flex items-center text-sm font-medium text-purple-600 group-hover:text-purple-700 transition-colors">
                Browse Episodes
                <font-awesome-icon 
                  :icon="['fas', 'arrow-right']" 
                  class="ml-2 text-xs group-hover:translate-x-1 transition-transform"
                />
              </button>
              <div class="flex items-center text-xs text-gray-400">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                38min avg
              </div>
            </div>
          </div>
        </div>

        <!-- Category 6: Payroll & Benefits -->
        <div class="category-card group cursor-pointer transform transition-all duration-300 hover:scale-105">
          <div class="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">
            <!-- Category Icon -->
            <div class="flex items-center justify-center w-16 h-16 rounded-2xl mb-6 transition-all duration-300" 
                 style="background: linear-gradient(135deg, #f59e0b, #d97706) !important;">
              <font-awesome-icon 
                :icon="['fas', 'money-check-dollar']" 
                class="text-white text-2xl"
              />
            </div>

            <!-- Category Info -->
            <div class="mb-6">
              <h3 class="text-xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">
                Payroll & Benefits
              </h3>
              <p class="text-gray-600 text-sm leading-relaxed mb-4">
                Master payroll processing, benefits administration, and compensation strategies for competitive advantage.
              </p>
              
              <!-- Stats -->
              <div class="flex items-center justify-between text-sm text-gray-500">
                <span>16 episodes</span>
                <span>12 hours</span>
              </div>
            </div>

            <!-- Popular Topics -->
            <div class="space-y-2 mb-6">
              <p class="text-xs font-semibold text-gray-400 uppercase tracking-wide">Popular Topics</p>
              <div class="flex flex-wrap gap-2">
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Salary Structures
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Benefits Design
                </span>
                <span class="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                  Tax Compliance
                </span>
              </div>
            </div>

            <!-- Browse Button -->
            <div class="flex items-center justify-between mt-auto">
              <button class="inline-flex items-center text-sm font-medium text-purple-600 group-hover:text-purple-700 transition-colors">
                Browse Episodes
                <font-awesome-icon 
                  :icon="['fas', 'arrow-right']" 
                  class="ml-2 text-xs group-hover:translate-x-1 transition-transform"
                />
              </button>
              <div class="flex items-center text-xs text-gray-400">
                <font-awesome-icon :icon="['fas', 'clock']" class="mr-1" />
                46min avg
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- View All Categories -->
      <div class="text-center mt-12">
        <button
          class="inline-flex items-center px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
          style="background: linear-gradient(90deg, #9333ea 0%, #ec4899 100%) !important; color: white !important;"
        >
          <font-awesome-icon :icon="['fas', 'th-large']" class="mr-2" />
          Explore All Categories
          <font-awesome-icon :icon="['fas', 'arrow-right']" class="ml-2" />
        </button>
      </div>
    </div>
  </section>
</template>

<script lang="ts">
import Vue from 'vue'

export default Vue.extend({
  name: 'PodcastsCategories'
})
</script>

<style lang="postcss" scoped>
.category-card {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.category-card:hover {
  transform: translateY(-8px);
}

.category-card:hover .bg-white {
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.15);
}

/* Mobile Responsiveness */
@media (max-width: 768px) {
  .category-card {
    transform: none;
  }
  
  .category-card:hover {
    transform: translateY(-4px);
  }
}
</style>